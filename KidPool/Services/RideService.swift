import Foundation
import Supabase

@Observable
final class RideService {
    var todayRides: [Ride] = []
    var activeRide: Ride?
    var isLoading = false
    var error: String?

    private let supabase = SupabaseService.shared.client

    func fetchTodayRides(podId: UUID) async {
        isLoading = true
        let today = ISO8601DateFormatter().string(from: Date()).prefix(10)
        do {
            let rides: [Ride] = try await supabase
                .from("rides")
                .select()
                .eq("pod_id", value: podId.uuidString)
                .eq("date", value: String(today))
                .execute()
                .value
            todayRides = rides
            activeRide = rides.first(where: { $0.status == .active || $0.status == .scheduled })
            isLoading = false
        } catch let err {
            error = err.localizedDescription
            isLoading = false
        }
    }

    func startRide(_ rideId: UUID) async {
        do {
            let updated: Ride = try await supabase
                .from("rides")
                .update(["status": "active"])
                .eq("id", value: rideId.uuidString)
                .select()
                .single()
                .execute()
                .value
            activeRide = updated
        } catch let err {
            error = err.localizedDescription
        }
    }

    func completeRide(_ rideId: UUID, driverId: UUID) async {
        do {
            let updated: Ride = try await supabase
                .from("rides")
                .update(["status": "completed"])
                .eq("id", value: rideId.uuidString)
                .select()
                .single()
                .execute()
                .value

            // Award reliability point to driver
            try await supabase.rpc("apply_reliability_impact", params: [
                "p_user_id": driverId.uuidString,
                "p_impact": "1"
            ]).execute()

            activeRide = nil
            if let idx = todayRides.firstIndex(where: { $0.id == rideId }) {
                todayRides[idx] = updated
            }
        } catch let err {
            error = err.localizedDescription
        }
    }

    func cancelRide(_ rideId: UUID, userId: UUID, reason: CancellationReason, note: String?) async {
        let ride = todayRides.first(where: { $0.id == rideId })
        guard let ride else { return }

        let now = Date()
        let rideDate = ride.date
        let hoursNotice = rideDate.timeIntervalSince(now) / 3600
        let impact = CancellationReason.scoreImpact(hoursNotice: hoursNotice)

        do {
            // Update ride status
            try await supabase
                .from("rides")
                .update(["status": "cancelled"])
                .eq("id", value: rideId.uuidString)
                .execute()

            // Create cancellation record
            var cancellation: [String: String] = [
                "ride_id": rideId.uuidString,
                "user_id": userId.uuidString,
                "reason": reason.rawValue,
                "hours_notice": String(hoursNotice),
                "score_impact": String(impact)
            ]
            if let note { cancellation["reason_note"] = note }

            try await supabase
                .from("cancellations")
                .insert(cancellation)
                .execute()

            // Apply reliability impact
            if impact != 0 {
                try await supabase.rpc("apply_reliability_impact", params: [
                    "p_user_id": userId.uuidString,
                    "p_impact": String(impact)
                ]).execute()
            }

            activeRide = nil
        } catch let err {
            error = err.localizedDescription
        }
    }
}

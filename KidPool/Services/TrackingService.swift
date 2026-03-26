import Foundation
import CoreLocation
import Supabase

@Observable
final class TrackingService {
    var driverLocation: CLLocationCoordinate2D?
    var trackingPoints: [RideTracking] = []
    var isSubscribed = false

    private let supabase = SupabaseService.shared.client
    private var channel: RealtimeChannelV2?

    func publishLocation(rideId: UUID, coordinate: CLLocationCoordinate2D) async {
        let point: [String: String] = [
            "ride_id": rideId.uuidString,
            "lat": String(coordinate.latitude),
            "lng": String(coordinate.longitude)
        ]
        do {
            try await supabase
                .from("ride_tracking")
                .insert(point)
                .execute()
        } catch {
            print("Failed to publish location: \(error)")
        }
    }

    func subscribeToRide(rideId: UUID) async {
        let channel = supabase.realtimeV2.channel("ride_tracking_\(rideId.uuidString)")

        let insertions = channel.postgresChange(
            InsertAction.self,
            schema: "public",
            table: "ride_tracking",
            filter: "ride_id=eq.\(rideId.uuidString)"
        )

        await channel.subscribe()
        self.channel = channel
        isSubscribed = true

        for await insertion in insertions {
            do {
                let point = try insertion.decodeRecord(as: RideTracking.self, decoder: JSONDecoder())
                trackingPoints.append(point)
                driverLocation = point.coordinate
            } catch {
                print("Failed to decode tracking point: \(error)")
            }
        }
    }

    func unsubscribe() async {
        if let channel {
            await supabase.realtimeV2.removeChannel(channel)
        }
        channel = nil
        isSubscribed = false
        trackingPoints = []
        driverLocation = nil
    }
}

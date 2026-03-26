import Foundation

struct Cancellation: Codable, Identifiable {
    let id: UUID
    let rideId: UUID
    let userId: UUID
    var reason: CancellationReason
    var reasonNote: String?
    var hoursNotice: Double
    var scoreImpact: Int
    let createdAt: Date

    enum CodingKeys: String, CodingKey {
        case id, reason
        case rideId = "ride_id"
        case userId = "user_id"
        case reasonNote = "reason_note"
        case hoursNotice = "hours_notice"
        case scoreImpact = "score_impact"
        case createdAt = "created_at"
    }
}

enum CancellationReason: String, Codable, CaseIterable {
    case sickChild = "sick_child"
    case carTrouble = "car_trouble"
    case emergency
    case other

    var displayName: String {
        switch self {
        case .sickChild: return "Sick Child"
        case .carTrouble: return "Car Trouble"
        case .emergency: return "Emergency"
        case .other: return "Other"
        }
    }

    var icon: String {
        switch self {
        case .sickChild: return "thermometer"
        case .carTrouble: return "car.fill"
        case .emergency: return "exclamationmark.triangle.fill"
        case .other: return "ellipsis.circle.fill"
        }
    }

    static func scoreImpact(hoursNotice: Double) -> Int {
        if hoursNotice >= 12 { return 0 }
        if hoursNotice >= 2 { return -3 }
        return -7
    }
}

import Foundation

struct Ride: Codable, Identifiable {
    let id: UUID
    let podId: UUID
    let driverId: UUID
    var date: Date
    var direction: RideDirection
    var status: RideStatus
    let createdAt: Date
    var updatedAt: Date

    enum CodingKeys: String, CodingKey {
        case id, date, direction, status
        case podId = "pod_id"
        case driverId = "driver_id"
        case createdAt = "created_at"
        case updatedAt = "updated_at"
    }
}

enum RideDirection: String, Codable {
    case toSchool = "to_school"
    case fromSchool = "from_school"

    var displayName: String {
        switch self {
        case .toSchool: return "To School"
        case .fromSchool: return "From School"
        }
    }
}

enum RideStatus: String, Codable {
    case scheduled
    case active
    case completed
    case cancelled

    var displayName: String {
        rawValue.capitalized
    }
}

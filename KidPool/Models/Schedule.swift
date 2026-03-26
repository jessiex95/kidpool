import Foundation

struct Schedule: Codable, Identifiable {
    let id: UUID
    let userId: UUID
    var podId: UUID?
    var dayOfWeek: Int // 1=Mon, 5=Fri
    var morning: Bool
    var afternoon: Bool
    var capacity: Int
    let createdAt: Date
    var updatedAt: Date

    enum CodingKeys: String, CodingKey {
        case id, morning, afternoon, capacity
        case userId = "user_id"
        case podId = "pod_id"
        case dayOfWeek = "day_of_week"
        case createdAt = "created_at"
        case updatedAt = "updated_at"
    }

    var dayName: String {
        switch dayOfWeek {
        case 1: return "Monday"
        case 2: return "Tuesday"
        case 3: return "Wednesday"
        case 4: return "Thursday"
        case 5: return "Friday"
        default: return "Unknown"
        }
    }

    var shortDayName: String {
        String(dayName.prefix(3))
    }
}

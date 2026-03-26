import Foundation

struct Pod: Codable, Identifiable {
    let id: UUID
    let schoolId: UUID
    var name: String?
    let createdAt: Date

    enum CodingKeys: String, CodingKey {
        case id, name
        case schoolId = "school_id"
        case createdAt = "created_at"
    }
}

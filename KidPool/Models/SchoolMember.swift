import Foundation

struct SchoolMember: Codable, Identifiable {
    let id: UUID
    let userId: UUID
    let schoolId: UUID
    let joinedAt: Date

    enum CodingKeys: String, CodingKey {
        case id
        case userId = "user_id"
        case schoolId = "school_id"
        case joinedAt = "joined_at"
    }
}

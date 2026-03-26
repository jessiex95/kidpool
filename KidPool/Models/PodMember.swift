import Foundation

struct PodMember: Codable, Identifiable {
    let id: UUID
    let podId: UUID
    let userId: UUID
    var role: UserRole
    let joinedAt: Date

    enum CodingKeys: String, CodingKey {
        case id, role
        case podId = "pod_id"
        case userId = "user_id"
        case joinedAt = "joined_at"
    }
}

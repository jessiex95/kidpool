import Foundation

struct School: Codable, Identifiable {
    let id: UUID
    var name: String
    var inviteCode: String
    var address: String?
    var latitude: Double?
    var longitude: Double?
    let createdAt: Date

    enum CodingKeys: String, CodingKey {
        case id, name, address, latitude, longitude
        case inviteCode = "invite_code"
        case createdAt = "created_at"
    }
}

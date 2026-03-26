import Foundation

struct Child: Codable, Identifiable {
    let id: UUID
    let parentId: UUID
    var name: String
    var age: Int
    var carSeatRequired: Bool
    let createdAt: Date

    enum CodingKeys: String, CodingKey {
        case id, name, age
        case parentId = "parent_id"
        case carSeatRequired = "car_seat_required"
        case createdAt = "created_at"
    }
}

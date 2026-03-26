import Foundation

struct Car: Codable, Identifiable {
    let id: UUID
    let parentId: UUID
    var make: String
    var model: String
    var color: String
    var plate: String
    var capacity: Int
    let createdAt: Date

    enum CodingKeys: String, CodingKey {
        case id, make, model, color, plate, capacity
        case parentId = "parent_id"
        case createdAt = "created_at"
    }

    var displayName: String {
        "\(color) \(make) \(model)"
    }
}

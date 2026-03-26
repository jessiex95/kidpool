import Foundation

struct AppUser: Codable, Identifiable {
    let id: UUID
    var phone: String
    var name: String
    var photoURL: String?
    var address: String?
    var latitude: Double?
    var longitude: Double?
    var role: UserRole
    var reliabilityScore: Int
    var onboardingComplete: Bool
    let createdAt: Date
    var updatedAt: Date

    enum CodingKeys: String, CodingKey {
        case id, phone, name, address, latitude, longitude, role
        case photoURL = "photo_url"
        case reliabilityScore = "reliability_score"
        case onboardingComplete = "onboarding_complete"
        case createdAt = "created_at"
        case updatedAt = "updated_at"
    }

    var reliabilityColor: String {
        if reliabilityScore >= 80 { return "green" }
        if reliabilityScore >= 70 { return "yellow" }
        if reliabilityScore >= 50 { return "orange" }
        return "red"
    }

    var isFlagged: Bool { reliabilityScore < 50 }
    var hasWarning: Bool { reliabilityScore < 70 }
}

enum UserRole: String, Codable, CaseIterable {
    case driver
    case rider
    case both

    var displayName: String {
        switch self {
        case .driver: return "Driver"
        case .rider: return "Rider"
        case .both: return "Both"
        }
    }
}

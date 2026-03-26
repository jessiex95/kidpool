import Foundation
import CoreLocation

struct RideTracking: Codable, Identifiable {
    let id: UUID
    let rideId: UUID
    var lat: Double
    var lng: Double
    let timestamp: Date

    enum CodingKeys: String, CodingKey {
        case id, lat, lng, timestamp
        case rideId = "ride_id"
    }

    var coordinate: CLLocationCoordinate2D {
        CLLocationCoordinate2D(latitude: lat, longitude: lng)
    }
}

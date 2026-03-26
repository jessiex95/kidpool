import SwiftUI

@Observable
final class AppRouter {
    var path = NavigationPath()

    enum Destination: Hashable {
        case rideDetail(rideId: UUID)
        case liveTracking(rideId: UUID)
        case cancelRide(rideId: UUID)
        case podMembers
        case schedule
    }

    func navigate(to destination: Destination) {
        path.append(destination)
    }

    func popToRoot() {
        path = NavigationPath()
    }
}

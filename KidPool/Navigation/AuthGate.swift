import SwiftUI

struct AuthGate: View {
    @State private var authService = AuthService()

    var body: some View {
        Group {
            if authService.isAuthenticated {
                if authService.currentUser?.onboardingComplete == true {
                    TabRoot()
                } else {
                    OnboardingCoordinatorView(authService: authService)
                }
            } else {
                OnboardingCoordinatorView(authService: authService)
            }
        }
        .environment(authService)
    }
}

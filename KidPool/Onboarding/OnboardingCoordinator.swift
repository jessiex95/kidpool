import SwiftUI

enum OnboardingStep: Int, CaseIterable {
    case phone = 0
    case profile = 1
    case children = 2
    case car = 3
    case inviteCode = 4
    case role = 5
}

@Observable
final class OnboardingCoordinator {
    var currentStep: OnboardingStep = .phone
    var phoneNumber: String = ""

    func advance() {
        let allSteps = OnboardingStep.allCases
        guard let currentIndex = allSteps.firstIndex(of: currentStep),
              currentIndex + 1 < allSteps.count else { return }
        currentStep = allSteps[currentIndex + 1]
    }

    func goBack() {
        let allSteps = OnboardingStep.allCases
        guard let currentIndex = allSteps.firstIndex(of: currentStep),
              currentIndex > 0 else { return }
        currentStep = allSteps[currentIndex - 1]
    }

    var progress: Double {
        Double(currentStep.rawValue + 1) / Double(OnboardingStep.allCases.count)
    }
}

struct OnboardingCoordinatorView: View {
    var authService: AuthService
    @State private var coordinator = OnboardingCoordinator()
    @State private var childService = ChildService()
    @State private var carService = CarService()
    @State private var schoolService = SchoolService()

    var body: some View {
        VStack(spacing: 0) {
            // Progress bar
            ProgressView(value: coordinator.progress)
                .tint(.kpPrimary)
                .padding(.horizontal, Spacing.lg)
                .padding(.top, Spacing.sm)

            // Step indicator
            Text("Step \(coordinator.currentStep.rawValue + 1) of \(OnboardingStep.allCases.count)")
                .font(.kpCaption)
                .foregroundColor(.kpTextTertiary)
                .padding(.top, Spacing.xs)

            // Current step view
            Group {
                switch coordinator.currentStep {
                case .phone:
                    PhoneVerificationView(
                        coordinator: coordinator,
                        authService: authService
                    )
                case .profile:
                    ParentProfileView(
                        coordinator: coordinator,
                        authService: authService
                    )
                case .children:
                    AddChildView(
                        coordinator: coordinator,
                        childService: childService,
                        parentId: authService.currentUser?.id
                    )
                case .car:
                    AddCarView(
                        coordinator: coordinator,
                        carService: carService,
                        parentId: authService.currentUser?.id
                    )
                case .inviteCode:
                    InviteCodeView(
                        coordinator: coordinator,
                        schoolService: schoolService,
                        userId: authService.currentUser?.id
                    )
                case .role:
                    SetRoleView(
                        coordinator: coordinator,
                        authService: authService
                    )
                }
            }
            .transition(.asymmetric(
                insertion: .move(edge: .trailing),
                removal: .move(edge: .leading)
            ))
            .animation(.easeInOut(duration: 0.3), value: coordinator.currentStep)
        }
        .background(Color.kpBackground)
    }
}

import SwiftUI

struct SetRoleView: View {
    var coordinator: OnboardingCoordinator
    var authService: AuthService

    @State private var selectedRole: UserRole = .both

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Spacer()

            Image(systemName: "arrow.triangle.swap")
                .font(.system(size: 48))
                .foregroundColor(.kpPrimary)

            Text("How will you participate?")
                .font(.kpTitle)
                .foregroundColor(.kpTextPrimary)

            Text("You can change this anytime in your profile settings.")
                .font(.kpBody)
                .foregroundColor(.kpTextSecondary)
                .multilineTextAlignment(.center)
                .kpScreenPadding()

            Spacer()

            VStack(spacing: Spacing.md) {
                RoleCard(
                    role: .driver,
                    icon: "car.fill",
                    title: "Driver",
                    description: "I can drive kids to and from school",
                    isSelected: selectedRole == .driver
                ) {
                    selectedRole = .driver
                }

                RoleCard(
                    role: .rider,
                    icon: "figure.and.child.holdinghands",
                    title: "Rider",
                    description: "I need someone to drive my kids",
                    isSelected: selectedRole == .rider
                ) {
                    selectedRole = .rider
                }

                RoleCard(
                    role: .both,
                    icon: "arrow.left.arrow.right",
                    title: "Both",
                    description: "I can drive some days and need rides on others",
                    isSelected: selectedRole == .both
                ) {
                    selectedRole = .both
                }
            }
            .kpScreenPadding()

            Spacer()

            PrimaryButton(
                title: "Complete Setup",
                isLoading: authService.isLoading
            ) {
                Task {
                    await authService.updateProfile(
                        name: authService.currentUser?.name ?? "",
                        photoURL: authService.currentUser?.photoURL,
                        address: authService.currentUser?.address,
                        role: selectedRole
                    )
                    await authService.completeOnboarding()
                }
            }
            .kpScreenPadding()

            Spacer()
        }
        .background(Color.kpBackground)
    }
}

struct RoleCard: View {
    let role: UserRole
    let icon: String
    let title: String
    let description: String
    let isSelected: Bool
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: Spacing.md) {
                Image(systemName: icon)
                    .font(.system(size: 24))
                    .foregroundColor(isSelected ? .white : .kpPrimary)
                    .frame(width: 48, height: 48)
                    .background(isSelected ? Color.kpPrimary : Color.kpPrimaryLight)
                    .clipShape(Circle())

                VStack(alignment: .leading, spacing: Spacing.xs) {
                    Text(title)
                        .font(.kpHeadline)
                        .foregroundColor(.kpTextPrimary)
                    Text(description)
                        .font(.kpCaption)
                        .foregroundColor(.kpTextSecondary)
                }

                Spacer()

                Image(systemName: isSelected ? "checkmark.circle.fill" : "circle")
                    .font(.system(size: 24))
                    .foregroundColor(isSelected ? .kpPrimary : .kpTextTertiary)
            }
            .padding(Spacing.md)
            .background(Color.kpCardBackground)
            .cornerRadius(16)
            .overlay(
                RoundedRectangle(cornerRadius: 16)
                    .stroke(isSelected ? Color.kpPrimary : Color.clear, lineWidth: 2)
            )
            .shadow(color: .black.opacity(0.04), radius: 4, x: 0, y: 2)
        }
    }
}

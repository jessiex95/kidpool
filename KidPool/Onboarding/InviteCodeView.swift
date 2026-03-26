import SwiftUI

struct InviteCodeView: View {
    var coordinator: OnboardingCoordinator
    var schoolService: SchoolService
    var userId: UUID?

    @State private var inviteCode = ""

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Spacer()

            Image(systemName: "building.2.fill")
                .font(.system(size: 48))
                .foregroundColor(.kpPrimary)

            Text("Join your school")
                .font(.kpTitle)
                .foregroundColor(.kpTextPrimary)

            Text("Enter the invite code shared by your school community to connect with other parents.")
                .font(.kpBody)
                .foregroundColor(.kpTextSecondary)
                .multilineTextAlignment(.center)
                .kpScreenPadding()

            Spacer()

            if let school = schoolService.joinedSchool {
                // School confirmed
                VStack(spacing: Spacing.md) {
                    Image(systemName: "checkmark.circle.fill")
                        .font(.system(size: 48))
                        .foregroundColor(.kpSuccess)

                    Text("You've joined")
                        .font(.kpBody)
                        .foregroundColor(.kpTextSecondary)

                    Text(school.name)
                        .font(.kpTitle)
                        .foregroundColor(.kpTextPrimary)
                }
                .kpCard()
                .kpScreenPadding()
            } else {
                // Invite code input
                VStack(spacing: Spacing.md) {
                    Text("Invite Code")
                        .font(.kpCaption)
                        .foregroundColor(.kpTextSecondary)

                    TextField("Enter code", text: $inviteCode)
                        .font(.system(size: 24, weight: .bold, design: .monospaced))
                        .multilineTextAlignment(.center)
                        .textInputAutocapitalization(.characters)
                        .frame(height: 56)
                        .background(Color.kpSurface)
                        .cornerRadius(12)
                }
                .kpScreenPadding()
            }

            if let error = schoolService.error {
                ErrorBanner(message: error) {
                    schoolService.error = nil
                }
            }

            Spacer()

            if schoolService.joinedSchool != nil {
                PrimaryButton(title: "Continue") {
                    coordinator.advance()
                }
                .kpScreenPadding()
            } else {
                PrimaryButton(
                    title: "Join School",
                    isLoading: schoolService.isLoading,
                    isDisabled: inviteCode.trimmingCharacters(in: .whitespaces).isEmpty
                ) {
                    guard let userId else { return }
                    Task {
                        _ = await schoolService.joinSchool(
                            inviteCode: inviteCode,
                            userId: userId
                        )
                    }
                }
                .kpScreenPadding()
            }

            Spacer()
        }
        .background(Color.kpBackground)
    }
}

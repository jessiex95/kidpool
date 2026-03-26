import SwiftUI

struct ParentProfileView: View {
    var coordinator: OnboardingCoordinator
    var authService: AuthService

    @State private var name = ""
    @State private var address = ""
    @State private var showingImagePicker = false

    var isValid: Bool {
        !name.trimmingCharacters(in: .whitespaces).isEmpty
    }

    var body: some View {
        ScrollView {
            VStack(spacing: Spacing.lg) {
                Spacer().frame(height: Spacing.xl)

                Text("Tell us about yourself")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("This helps other parents in your carpool know who you are.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
                    .kpScreenPadding()

                // Photo placeholder
                Button(action: { showingImagePicker = true }) {
                    VStack(spacing: Spacing.sm) {
                        ZStack {
                            Circle()
                                .fill(Color.kpPrimaryLight)
                                .frame(width: 100, height: 100)
                            Image(systemName: "camera.fill")
                                .font(.system(size: 32))
                                .foregroundColor(.kpPrimary)
                        }
                        Text("Add Photo")
                            .font(.kpSubheadline)
                            .foregroundColor(.kpPrimary)
                    }
                }
                .padding(.vertical, Spacing.md)

                KPTextField(
                    label: "Full Name",
                    text: $name,
                    placeholder: "Your full name",
                    icon: "person.fill"
                )
                .kpScreenPadding()

                KPTextField(
                    label: "Home Address (Private)",
                    text: $address,
                    placeholder: "Used for route matching only",
                    icon: "house.fill"
                )
                .kpScreenPadding()

                Text("Your address is never shared. It's only used to match you with nearby families.")
                    .font(.kpCaption)
                    .foregroundColor(.kpTextTertiary)
                    .kpScreenPadding()

                Spacer().frame(height: Spacing.md)

                PrimaryButton(
                    title: "Continue",
                    isLoading: authService.isLoading,
                    isDisabled: !isValid
                ) {
                    Task {
                        await authService.updateProfile(
                            name: name,
                            photoURL: nil,
                            address: address.isEmpty ? nil : address,
                            role: .rider
                        )
                        coordinator.advance()
                    }
                }
                .kpScreenPadding()

                Spacer()
            }
        }
        .background(Color.kpBackground)
    }
}

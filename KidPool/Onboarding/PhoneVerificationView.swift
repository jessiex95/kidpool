import SwiftUI

struct PhoneVerificationView: View {
    var coordinator: OnboardingCoordinator
    var authService: AuthService

    @State private var phoneNumber = ""
    @State private var otpCode = ""
    @State private var codeSent = false

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Spacer()

            // Header
            VStack(spacing: Spacing.sm) {
                Image(systemName: "car.2.fill")
                    .font(.system(size: 56))
                    .foregroundColor(.kpPrimary)

                Text("Welcome to KidPool")
                    .font(.kpLargeTitle)
                    .foregroundColor(.kpTextPrimary)

                Text(codeSent
                     ? "Enter the code we sent to\n\(phoneNumber)"
                     : "Enter your phone number to get started")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
            }

            Spacer()

            if !codeSent {
                // Phone input
                KPTextField(
                    label: "Phone Number",
                    text: $phoneNumber,
                    placeholder: "+1 (555) 000-0000",
                    keyboardType: .phonePad,
                    icon: "phone.fill"
                )
                .kpScreenPadding()

                PrimaryButton(
                    title: "Send Code",
                    isLoading: authService.isLoading,
                    isDisabled: phoneNumber.count < 10
                ) {
                    Task {
                        await authService.sendOTP(phone: phoneNumber)
                        if authService.error == nil {
                            codeSent = true
                            coordinator.phoneNumber = phoneNumber
                        }
                    }
                }
                .kpScreenPadding()
            } else {
                // OTP input
                OTPField(code: $otpCode, length: 6)
                    .kpScreenPadding()

                PrimaryButton(
                    title: "Verify",
                    isLoading: authService.isLoading,
                    isDisabled: otpCode.count < 6
                ) {
                    Task {
                        let success = await authService.verifyOTP(
                            phone: phoneNumber,
                            code: otpCode
                        )
                        if success {
                            coordinator.advance()
                        }
                    }
                }
                .kpScreenPadding()

                Button("Resend code") {
                    otpCode = ""
                    Task { await authService.sendOTP(phone: phoneNumber) }
                }
                .font(.kpSubheadline)
                .foregroundColor(.kpPrimary)

                Button("Change number") {
                    codeSent = false
                    otpCode = ""
                }
                .font(.kpSubheadline)
                .foregroundColor(.kpTextSecondary)
            }

            if let error = authService.error {
                ErrorBanner(message: error) {
                    authService.error = nil
                }
            }

            Spacer()
        }
    }
}

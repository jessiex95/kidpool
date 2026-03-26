import SwiftUI

struct DropOffConfirmationView: View {
    let rideId: UUID
    @Environment(AuthService.self) private var authService
    @Environment(\.dismiss) private var dismiss
    @State private var rideService = RideService()
    @State private var confirmed = false

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Spacer()

            if confirmed {
                VStack(spacing: Spacing.md) {
                    Image(systemName: "checkmark.seal.fill")
                        .font(.system(size: 72))
                        .foregroundColor(.kpSuccess)

                    Text("Drop-off Confirmed!")
                        .font(.kpTitle)
                        .foregroundColor(.kpTextPrimary)

                    Text("All parents in your pod have been notified.")
                        .font(.kpBody)
                        .foregroundColor(.kpTextSecondary)
                        .multilineTextAlignment(.center)

                    Text(Date().timeString)
                        .font(.kpTitle2)
                        .foregroundColor(.kpPrimary)
                }
            } else {
                Image(systemName: "figure.and.child.holdinghands")
                    .font(.system(size: 64))
                    .foregroundColor(.kpPrimary)

                Text("Confirm Drop-off")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("Tap below to confirm all children have been safely dropped off at school.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
                    .kpScreenPadding()

                // Safety checklist
                VStack(alignment: .leading, spacing: Spacing.sm) {
                    SafetyCheckItem(text: "All children accounted for")
                    SafetyCheckItem(text: "Dropped off at designated location")
                    SafetyCheckItem(text: "Children safely inside school grounds")
                }
                .padding(Spacing.md)
                .kpCard()
                .kpScreenPadding()
            }

            Spacer()

            if confirmed {
                PrimaryButton(title: "Done") {
                    dismiss()
                }
                .kpScreenPadding()
            } else {
                PrimaryButton(title: "Confirm Safe Drop-off") {
                    Task {
                        guard let driverId = authService.currentUser?.id else { return }
                        await rideService.completeRide(rideId, driverId: driverId)
                        confirmed = true
                    }
                }
                .kpScreenPadding()

                Button("Cancel") {
                    dismiss()
                }
                .font(.kpSubheadline)
                .foregroundColor(.kpTextSecondary)
            }
        }
        .padding(.vertical, Spacing.lg)
    }
}

struct SafetyCheckItem: View {
    let text: String
    @State private var isChecked = false

    var body: some View {
        Button {
            isChecked.toggle()
        } label: {
            HStack(spacing: Spacing.sm) {
                Image(systemName: isChecked ? "checkmark.circle.fill" : "circle")
                    .foregroundColor(isChecked ? .kpSuccess : .kpTextTertiary)
                    .font(.system(size: 22))
                Text(text)
                    .font(.kpBody)
                    .foregroundColor(.kpTextPrimary)
            }
        }
    }
}

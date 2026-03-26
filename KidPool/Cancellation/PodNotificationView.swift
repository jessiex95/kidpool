import SwiftUI

struct PodNotificationView: View {
    let reason: CancellationReason
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Spacer()

            Image(systemName: "bell.badge.fill")
                .font(.system(size: 56))
                .foregroundColor(.kpPrimary)

            Text("Pod Notified")
                .font(.kpTitle)
                .foregroundColor(.kpTextPrimary)

            Text("All parents in your pod have been instantly notified about this cancellation.")
                .font(.kpBody)
                .foregroundColor(.kpTextSecondary)
                .multilineTextAlignment(.center)
                .kpScreenPadding()

            // Notification preview
            VStack(spacing: Spacing.md) {
                HStack(spacing: Spacing.sm) {
                    Image(systemName: reason.icon)
                        .foregroundColor(.kpAccent)
                    Text("Reason: \(reason.displayName)")
                        .font(.kpSubheadline)
                        .foregroundColor(.kpTextPrimary)
                }

                Divider()

                HStack(spacing: Spacing.sm) {
                    Image(systemName: "paperplane.fill")
                        .foregroundColor(.kpSuccess)
                    Text("Push notifications sent")
                        .font(.kpSubheadline)
                        .foregroundColor(.kpTextPrimary)
                    Spacer()
                    Image(systemName: "checkmark")
                        .foregroundColor(.kpSuccess)
                }

                HStack(spacing: Spacing.sm) {
                    Image(systemName: "person.3.fill")
                        .foregroundColor(.kpInfo)
                    Text("Pod feed updated")
                        .font(.kpSubheadline)
                        .foregroundColor(.kpTextPrimary)
                    Spacer()
                    Image(systemName: "checkmark")
                        .foregroundColor(.kpSuccess)
                }
            }
            .padding(Spacing.md)
            .kpCard()
            .kpScreenPadding()

            Spacer()

            PrimaryButton(title: "Back to Home") {
                dismiss()
            }
            .kpScreenPadding()
        }
        .padding(.vertical, Spacing.lg)
        .background(Color.kpBackground)
        .navigationTitle("Notification Sent")
        .navigationBarTitleDisplayMode(.inline)
        .navigationBarBackButtonHidden()
    }
}

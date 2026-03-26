import SwiftUI

struct CancelWarningGateView: View {
    let ride: Ride
    let reason: CancellationReason
    let note: String?
    let hoursNotice: Double

    @Environment(AuthService.self) private var authService
    @Environment(\.dismiss) private var dismiss
    @State private var rideService = RideService()
    @State private var showNotification = false
    @State private var isCancelling = false

    var scoreImpact: Int {
        CancellationReason.scoreImpact(hoursNotice: hoursNotice)
    }

    var isLowFriction: Bool {
        hoursNotice >= 12
    }

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Spacer()

            if isLowFriction {
                // 12+ hours - low friction
                Image(systemName: "checkmark.shield.fill")
                    .font(.system(size: 56))
                    .foregroundColor(.kpSuccess)

                Text("No Problem!")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("You're cancelling with plenty of notice. Your reliability score won't be affected.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
                    .kpScreenPadding()
            } else {
                // Under 12 hours - warning
                Image(systemName: "exclamationmark.triangle.fill")
                    .font(.system(size: 56))
                    .foregroundColor(.kpWarning)

                Text("Late Cancellation")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("You're cancelling with less than \(Int(hoursNotice)) hours notice. This affects families counting on you.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
                    .kpScreenPadding()

                // Score impact card
                VStack(spacing: Spacing.sm) {
                    HStack {
                        Text("Reliability Impact")
                            .font(.kpSubheadline)
                            .foregroundColor(.kpTextSecondary)
                        Spacer()
                        Text("\(scoreImpact) points")
                            .font(.kpHeadline)
                            .foregroundColor(.kpError)
                    }

                    if let currentScore = authService.currentUser?.reliabilityScore {
                        HStack {
                            Text("Current Score")
                                .font(.kpCaption)
                                .foregroundColor(.kpTextTertiary)
                            Spacer()
                            Text("\(currentScore) → \(currentScore + scoreImpact)")
                                .font(.kpSubheadline)
                                .foregroundColor(.kpTextPrimary)
                        }
                    }
                }
                .padding(Spacing.md)
                .background(Color.kpError.opacity(0.08))
                .cornerRadius(12)
                .kpScreenPadding()
            }

            Spacer()

            PrimaryButton(
                title: "Confirm Cancellation",
                isLoading: isCancelling
            ) {
                Task { await cancelRide() }
            }
            .kpScreenPadding()

            Button("Keep My Ride") {
                dismiss()
            }
            .font(.kpHeadline)
            .foregroundColor(.kpPrimary)
        }
        .padding(.vertical, Spacing.lg)
        .background(Color.kpBackground)
        .navigationTitle("Confirm")
        .navigationBarTitleDisplayMode(.inline)
        .navigationDestination(isPresented: $showNotification) {
            PodNotificationView(reason: reason)
        }
    }

    private func cancelRide() async {
        guard let userId = authService.currentUser?.id else { return }
        isCancelling = true
        await rideService.cancelRide(
            ride.id,
            userId: userId,
            reason: reason,
            note: note
        )
        isCancelling = false
        showNotification = true
    }
}

import SwiftUI

struct CancelRideView: View {
    let ride: Ride
    @Environment(AuthService.self) private var authService
    @Environment(\.dismiss) private var dismiss

    @State private var selectedReason: CancellationReason?
    @State private var note = ""
    @State private var showWarning = false

    var hoursNotice: Double {
        ride.date.timeIntervalSince(Date()) / 3600
    }

    var body: some View {
        NavigationStack {
            VStack(spacing: Spacing.lg) {
                Text("Cancel Ride")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("Please select a reason for cancelling.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)

                // Reason cards
                VStack(spacing: Spacing.sm) {
                    ForEach(CancellationReason.allCases, id: \.rawValue) { reason in
                        Button {
                            selectedReason = reason
                        } label: {
                            HStack(spacing: Spacing.md) {
                                Image(systemName: reason.icon)
                                    .font(.system(size: 20))
                                    .foregroundColor(selectedReason == reason ? .white : .kpPrimary)
                                    .frame(width: 40, height: 40)
                                    .background(selectedReason == reason ? Color.kpPrimary : Color.kpPrimaryLight)
                                    .clipShape(Circle())

                                Text(reason.displayName)
                                    .font(.kpHeadline)
                                    .foregroundColor(.kpTextPrimary)

                                Spacer()

                                if selectedReason == reason {
                                    Image(systemName: "checkmark.circle.fill")
                                        .foregroundColor(.kpPrimary)
                                }
                            }
                            .padding(Spacing.md)
                            .background(Color.kpCardBackground)
                            .cornerRadius(12)
                            .overlay(
                                RoundedRectangle(cornerRadius: 12)
                                    .stroke(
                                        selectedReason == reason ? Color.kpPrimary : Color.kpSurface,
                                        lineWidth: 1.5
                                    )
                            )
                        }
                    }
                }
                .kpScreenPadding()

                if selectedReason == .other {
                    KPTextField(
                        label: "Additional Details",
                        text: $note,
                        placeholder: "Tell your pod what happened...",
                        icon: "text.alignleft"
                    )
                    .kpScreenPadding()
                }

                Spacer()

                PrimaryButton(
                    title: "Continue",
                    isDisabled: selectedReason == nil
                ) {
                    showWarning = true
                }
                .kpScreenPadding()

                Button("Go Back") {
                    dismiss()
                }
                .font(.kpSubheadline)
                .foregroundColor(.kpTextSecondary)
            }
            .padding(.top, Spacing.lg)
            .background(Color.kpBackground)
            .navigationDestination(isPresented: $showWarning) {
                if let reason = selectedReason {
                    CancelWarningGateView(
                        ride: ride,
                        reason: reason,
                        note: note.isEmpty ? nil : note,
                        hoursNotice: hoursNotice
                    )
                }
            }
        }
    }
}

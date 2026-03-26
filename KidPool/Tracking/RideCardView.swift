import SwiftUI

struct RideCardView: View {
    let isActive: Bool
    let lastUpdate: Date?

    var body: some View {
        HStack(spacing: Spacing.md) {
            // Status indicator
            VStack {
                Circle()
                    .fill(isActive ? Color.kpSuccess : Color.kpWarning)
                    .frame(width: 12, height: 12)
            }

            VStack(alignment: .leading, spacing: Spacing.xs) {
                Text(isActive ? "En Route" : "Waiting for driver")
                    .font(.kpHeadline)
                    .foregroundColor(.kpTextPrimary)

                if let lastUpdate {
                    Text("Last updated \(lastUpdate.timeString)")
                        .font(.kpCaption)
                        .foregroundColor(.kpTextSecondary)
                }
            }

            Spacer()

            if isActive {
                Image(systemName: "location.fill")
                    .foregroundColor(.kpSuccess)
                    .font(.system(size: 20))
            }
        }
    }
}

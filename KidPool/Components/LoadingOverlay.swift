import SwiftUI

struct LoadingOverlay: View {
    var message: String = "Loading..."

    var body: some View {
        ZStack {
            Color.black.opacity(0.3)
                .ignoresSafeArea()

            VStack(spacing: Spacing.md) {
                ProgressView()
                    .scaleEffect(1.2)
                    .tint(.kpPrimary)
                Text(message)
                    .font(.kpSubheadline)
                    .foregroundColor(.kpTextSecondary)
            }
            .padding(Spacing.xl)
            .background(Color.kpCardBackground)
            .cornerRadius(20)
            .shadow(color: .black.opacity(0.1), radius: 20)
        }
    }
}

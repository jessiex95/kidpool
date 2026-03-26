import SwiftUI

struct ErrorBanner: View {
    let message: String
    var onDismiss: (() -> Void)? = nil

    var body: some View {
        HStack(spacing: Spacing.sm) {
            Image(systemName: "exclamationmark.triangle.fill")
                .foregroundColor(.kpError)

            Text(message)
                .font(.kpSubheadline)
                .foregroundColor(.kpTextPrimary)
                .lineLimit(2)

            Spacer()

            if let onDismiss {
                Button(action: onDismiss) {
                    Image(systemName: "xmark")
                        .font(.kpCaption)
                        .foregroundColor(.kpTextSecondary)
                }
            }
        }
        .padding(Spacing.md)
        .background(Color.kpError.opacity(0.1))
        .cornerRadius(12)
        .padding(.horizontal, Spacing.md)
    }
}

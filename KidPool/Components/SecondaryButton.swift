import SwiftUI

struct SecondaryButton: View {
    let title: String
    var icon: String? = nil
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: Spacing.sm) {
                if let icon {
                    Image(systemName: icon)
                }
                Text(title)
                    .font(.kpHeadline)
            }
            .frame(maxWidth: .infinity)
            .frame(height: 56)
            .background(Color.kpPrimaryLight)
            .foregroundColor(.kpPrimaryDark)
            .cornerRadius(16)
        }
    }
}

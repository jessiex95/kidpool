import SwiftUI

struct KPTextField: View {
    let label: String
    @Binding var text: String
    var placeholder: String = ""
    var keyboardType: UIKeyboardType = .default
    var icon: String? = nil

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.xs) {
            Text(label)
                .font(.kpCaption)
                .foregroundColor(.kpTextSecondary)

            HStack(spacing: Spacing.sm) {
                if let icon {
                    Image(systemName: icon)
                        .foregroundColor(.kpTextTertiary)
                        .frame(width: 20)
                }
                TextField(placeholder, text: $text)
                    .font(.kpBody)
                    .keyboardType(keyboardType)
            }
            .padding(.horizontal, Spacing.md)
            .frame(height: 52)
            .background(Color.kpSurface)
            .cornerRadius(12)
        }
    }
}

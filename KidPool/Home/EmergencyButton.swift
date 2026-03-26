import SwiftUI

struct EmergencyButton: View {
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: Spacing.sm) {
                Image(systemName: "exclamationmark.bubble.fill")
                    .font(.system(size: 18))
                Text("I need help today")
                    .font(.kpHeadline)
            }
            .frame(maxWidth: .infinity)
            .frame(height: 52)
            .background(Color.kpAccent)
            .foregroundColor(.white)
            .cornerRadius(16)
            .shadow(color: Color.kpAccent.opacity(0.3), radius: 8, x: 0, y: 4)
        }
    }
}

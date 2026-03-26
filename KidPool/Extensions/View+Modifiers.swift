import SwiftUI

extension View {
    func kpCard() -> some View {
        self
            .padding(Spacing.md)
            .background(Color.kpCardBackground)
            .cornerRadius(16)
            .shadow(color: .black.opacity(0.06), radius: 8, x: 0, y: 2)
    }

    func kpScreenPadding() -> some View {
        self.padding(.horizontal, Spacing.lg)
    }
}

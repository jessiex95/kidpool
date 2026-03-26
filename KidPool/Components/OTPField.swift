import SwiftUI

struct OTPField: View {
    @Binding var code: String
    let length: Int

    @FocusState private var isFocused: Bool

    var body: some View {
        ZStack {
            // Hidden text field
            TextField("", text: $code)
                .keyboardType(.numberPad)
                .textContentType(.oneTimeCode)
                .frame(width: 1, height: 1)
                .opacity(0.01)
                .focused($isFocused)
                .onChange(of: code) { _, newValue in
                    if newValue.count > length {
                        code = String(newValue.prefix(length))
                    }
                }

            // Visible boxes
            HStack(spacing: Spacing.sm) {
                ForEach(0..<length, id: \.self) { index in
                    let char = index < code.count
                        ? String(code[code.index(code.startIndex, offsetBy: index)])
                        : ""

                    Text(char)
                        .font(.kpTitle)
                        .frame(width: 48, height: 56)
                        .background(Color.kpSurface)
                        .cornerRadius(12)
                        .overlay(
                            RoundedRectangle(cornerRadius: 12)
                                .stroke(
                                    index == code.count ? Color.kpPrimary : Color.clear,
                                    lineWidth: 2
                                )
                        )
                }
            }
            .onTapGesture {
                isFocused = true
            }
        }
        .onAppear {
            isFocused = true
        }
    }
}

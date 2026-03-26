import SwiftUI

struct CalendarGridView: View {
    @Environment(AuthService.self) private var authService
    @State private var selections: [DaySlot: Bool] = [:]
    @State private var showCapacity = false

    let days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
    let periods = ["AM", "PM"]

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Text("Set Your Weekly Schedule")
                .font(.kpTitle)
                .foregroundColor(.kpTextPrimary)

            Text("Tap the slots when you're available to drive.")
                .font(.kpBody)
                .foregroundColor(.kpTextSecondary)
                .multilineTextAlignment(.center)

            // Calendar grid
            VStack(spacing: 2) {
                // Header row
                HStack(spacing: 2) {
                    Text("")
                        .frame(width: 44)
                    ForEach(days, id: \.self) { day in
                        Text(day)
                            .font(.kpSubheadline)
                            .foregroundColor(.kpTextSecondary)
                            .frame(maxWidth: .infinity)
                    }
                }

                // AM/PM rows
                ForEach(periods, id: \.self) { period in
                    HStack(spacing: 2) {
                        Text(period)
                            .font(.kpCaption2)
                            .foregroundColor(.kpTextTertiary)
                            .frame(width: 44)

                        ForEach(0..<5, id: \.self) { dayIndex in
                            let slot = DaySlot(day: dayIndex + 1, period: period)
                            let isSelected = selections[slot] ?? false

                            Button {
                                selections[slot] = !isSelected
                            } label: {
                                RoundedRectangle(cornerRadius: 12)
                                    .fill(isSelected ? Color.kpPrimary : Color.kpSurface)
                                    .frame(height: 56)
                                    .overlay(
                                        Image(systemName: isSelected ? "checkmark" : "plus")
                                            .font(.kpSubheadline)
                                            .foregroundColor(isSelected ? .white : .kpTextTertiary)
                                    )
                            }
                        }
                    }
                }
            }
            .padding(Spacing.md)
            .background(Color.kpCardBackground)
            .cornerRadius(16)
            .shadow(color: .black.opacity(0.06), radius: 8, x: 0, y: 2)
            .kpScreenPadding()

            // Selected count
            let selectedCount = selections.values.filter { $0 }.count
            if selectedCount > 0 {
                Text("\(selectedCount) slot\(selectedCount == 1 ? "" : "s") selected")
                    .font(.kpSubheadline)
                    .foregroundColor(.kpPrimary)
            }

            Spacer()

            PrimaryButton(
                title: "Set Capacity",
                isDisabled: selectedCount == 0
            ) {
                showCapacity = true
            }
            .kpScreenPadding()
        }
        .padding(.top, Spacing.lg)
        .background(Color.kpBackground)
        .navigationTitle("Schedule")
        .navigationBarTitleDisplayMode(.inline)
        .navigationDestination(isPresented: $showCapacity) {
            CapacityView(selections: selections)
        }
    }
}

struct DaySlot: Hashable {
    let day: Int // 1-5
    let period: String // "AM" or "PM"
}

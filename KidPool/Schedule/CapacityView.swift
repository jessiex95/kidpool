import SwiftUI

struct CapacityView: View {
    let selections: [DaySlot: Bool]
    @State private var capacity = 3
    @State private var showConfirmation = false

    let days = ["Mon", "Tue", "Wed", "Thu", "Fri"]

    var body: some View {
        VStack(spacing: Spacing.lg) {
            Text("How many kids\ncan you take?")
                .font(.kpTitle)
                .foregroundColor(.kpTextPrimary)
                .multilineTextAlignment(.center)

            Text("Set the number of children (besides your own) that can ride with you.")
                .font(.kpBody)
                .foregroundColor(.kpTextSecondary)
                .multilineTextAlignment(.center)
                .kpScreenPadding()

            // Capacity selector
            VStack(spacing: Spacing.md) {
                HStack {
                    Button {
                        if capacity > 1 { capacity -= 1 }
                    } label: {
                        Image(systemName: "minus.circle.fill")
                            .font(.system(size: 44))
                            .foregroundColor(.kpPrimary)
                    }

                    Spacer()

                    VStack(spacing: Spacing.xs) {
                        Text("\(capacity)")
                            .font(.system(size: 64, weight: .bold, design: .rounded))
                            .foregroundColor(.kpPrimary)
                        Text("kids")
                            .font(.kpBody)
                            .foregroundColor(.kpTextSecondary)
                    }

                    Spacer()

                    Button {
                        if capacity < 8 { capacity += 1 }
                    } label: {
                        Image(systemName: "plus.circle.fill")
                            .font(.system(size: 44))
                            .foregroundColor(.kpPrimary)
                    }
                }
                .padding(.horizontal, Spacing.xl)
            }
            .padding(.vertical, Spacing.xl)
            .kpCard()
            .kpScreenPadding()

            // Summary
            VStack(alignment: .leading, spacing: Spacing.sm) {
                Text("Your selected slots:")
                    .font(.kpSubheadline)
                    .foregroundColor(.kpTextSecondary)

                let activeSlots = selections.filter { $0.value }
                ForEach(Array(activeSlots.keys).sorted(by: { $0.day < $1.day }), id: \.self) { slot in
                    HStack(spacing: Spacing.sm) {
                        Image(systemName: "checkmark.circle.fill")
                            .foregroundColor(.kpSuccess)
                            .font(.kpCaption)
                        Text("\(days[slot.day - 1]) \(slot.period)")
                            .font(.kpBody)
                            .foregroundColor(.kpTextPrimary)
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .kpScreenPadding()

            Spacer()

            PrimaryButton(title: "Review Schedule") {
                showConfirmation = true
            }
            .kpScreenPadding()
        }
        .padding(.top, Spacing.lg)
        .background(Color.kpBackground)
        .navigationTitle("Capacity")
        .navigationBarTitleDisplayMode(.inline)
        .navigationDestination(isPresented: $showConfirmation) {
            ScheduleConfirmationView(selections: selections, capacity: capacity)
        }
    }
}

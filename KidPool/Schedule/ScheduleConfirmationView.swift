import SwiftUI

struct ScheduleConfirmationView: View {
    let selections: [DaySlot: Bool]
    let capacity: Int

    @Environment(AuthService.self) private var authService
    @Environment(\.dismiss) private var dismiss
    @State private var isSaving = false
    @State private var saved = false

    let days = ["Mon", "Tue", "Wed", "Thu", "Fri"]

    var body: some View {
        VStack(spacing: Spacing.lg) {
            if saved {
                // Success state
                VStack(spacing: Spacing.md) {
                    Image(systemName: "checkmark.circle.fill")
                        .font(.system(size: 64))
                        .foregroundColor(.kpSuccess)

                    Text("Schedule Saved!")
                        .font(.kpTitle)
                        .foregroundColor(.kpTextPrimary)

                    Text("You'll be matched with other parents in your school community.")
                        .font(.kpBody)
                        .foregroundColor(.kpTextSecondary)
                        .multilineTextAlignment(.center)
                }
                .padding(.top, Spacing.xxl)
            } else {
                Text("Your Weekly Commitment")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("Please review your driving schedule. Other parents will count on you for these slots.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
                    .kpScreenPadding()

                // Schedule summary
                VStack(spacing: Spacing.md) {
                    ForEach(1...5, id: \.self) { day in
                        let amSlot = DaySlot(day: day, period: "AM")
                        let pmSlot = DaySlot(day: day, period: "PM")
                        let amActive = selections[amSlot] ?? false
                        let pmActive = selections[pmSlot] ?? false

                        if amActive || pmActive {
                            HStack {
                                Text(days[day - 1])
                                    .font(.kpHeadline)
                                    .foregroundColor(.kpTextPrimary)
                                    .frame(width: 50, alignment: .leading)

                                Spacer()

                                if amActive {
                                    SlotBadge(text: "Morning", icon: "sunrise.fill")
                                }
                                if pmActive {
                                    SlotBadge(text: "Afternoon", icon: "sunset.fill")
                                }
                            }
                            .padding(.vertical, Spacing.sm)

                            if day < 5 { Divider() }
                        }
                    }

                    Divider()

                    HStack {
                        Text("Capacity")
                            .font(.kpHeadline)
                            .foregroundColor(.kpTextPrimary)
                        Spacer()
                        Text("\(capacity) kids per ride")
                            .font(.kpBody)
                            .foregroundColor(.kpPrimary)
                    }
                }
                .padding(Spacing.md)
                .kpCard()
                .kpScreenPadding()

                // Reliability note
                HStack(spacing: Spacing.sm) {
                    Image(systemName: "info.circle.fill")
                        .foregroundColor(.kpInfo)
                    Text("Cancelling with less than 12 hours notice affects your reliability score.")
                        .font(.kpCaption)
                        .foregroundColor(.kpTextSecondary)
                }
                .padding(Spacing.md)
                .background(Color.kpInfo.opacity(0.08))
                .cornerRadius(12)
                .kpScreenPadding()
            }

            Spacer()

            if saved {
                PrimaryButton(title: "Done") {
                    dismiss()
                }
                .kpScreenPadding()
            } else {
                PrimaryButton(
                    title: "Confirm Schedule",
                    isLoading: isSaving
                ) {
                    Task { await saveSchedule() }
                }
                .kpScreenPadding()

                Button("Go Back") {
                    dismiss()
                }
                .font(.kpSubheadline)
                .foregroundColor(.kpTextSecondary)
            }
        }
        .padding(.top, Spacing.lg)
        .background(Color.kpBackground)
        .navigationTitle("Confirm")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func saveSchedule() async {
        guard let userId = authService.currentUser?.id else { return }
        isSaving = true

        let supabase = SupabaseService.shared.client
        let activeSlots = selections.filter { $0.value }

        for slot in activeSlots.keys {
            let data: [String: String] = [
                "user_id": userId.uuidString,
                "day_of_week": String(slot.day),
                "morning": slot.period == "AM" ? "true" : "false",
                "afternoon": slot.period == "PM" ? "true" : "false",
                "capacity": String(capacity)
            ]
            do {
                try await supabase.from("schedules").insert(data).execute()
            } catch {
                print("Failed to save schedule slot: \(error)")
            }
        }

        isSaving = false
        saved = true
    }
}

struct SlotBadge: View {
    let text: String
    let icon: String

    var body: some View {
        HStack(spacing: Spacing.xs) {
            Image(systemName: icon)
                .font(.kpCaption2)
            Text(text)
                .font(.kpCaption2)
        }
        .foregroundColor(.kpPrimary)
        .padding(.horizontal, Spacing.sm)
        .padding(.vertical, Spacing.xs)
        .background(Color.kpPrimaryLight)
        .cornerRadius(8)
    }
}

import SwiftUI

struct HomeView: View {
    @Environment(AuthService.self) private var authService
    @State private var rideService = RideService()
    @State private var showEmergencyAlert = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: Spacing.lg) {
                    // Greeting
                    if let user = authService.currentUser {
                        HStack {
                            VStack(alignment: .leading, spacing: Spacing.xs) {
                                Text("Good \(greeting),")
                                    .font(.kpBody)
                                    .foregroundColor(.kpTextSecondary)
                                Text(user.name.components(separatedBy: " ").first ?? "")
                                    .font(.kpLargeTitle)
                                    .foregroundColor(.kpTextPrimary)
                            }
                            Spacer()
                            AvatarView(name: user.name, photoURL: user.photoURL, size: 48)
                        }
                        .kpScreenPadding()
                    }

                    // Today's ride card
                    if let ride = rideService.activeRide {
                        RideSummaryCard(ride: ride)
                            .kpScreenPadding()
                    } else {
                        // No ride today
                        VStack(spacing: Spacing.md) {
                            Image(systemName: "sun.max.fill")
                                .font(.system(size: 40))
                                .foregroundColor(.kpWarning)
                            Text("No rides scheduled today")
                                .font(.kpHeadline)
                                .foregroundColor(.kpTextPrimary)
                            Text("Check your schedule or wait for your pod to be assigned.")
                                .font(.kpCallout)
                                .foregroundColor(.kpTextSecondary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(Spacing.xl)
                        .kpCard()
                        .kpScreenPadding()
                    }

                    // Quick actions
                    VStack(spacing: Spacing.sm) {
                        Text("Quick Actions")
                            .font(.kpSubheadline)
                            .foregroundColor(.kpTextSecondary)
                            .frame(maxWidth: .infinity, alignment: .leading)

                        HStack(spacing: Spacing.md) {
                            QuickActionButton(
                                icon: "calendar",
                                title: "Schedule",
                                color: .kpPrimary
                            ) {}

                            QuickActionButton(
                                icon: "person.3.fill",
                                title: "Pod",
                                color: .kpInfo
                            ) {}

                            QuickActionButton(
                                icon: "map.fill",
                                title: "Track",
                                color: .kpSuccess
                            ) {}
                        }
                    }
                    .kpScreenPadding()

                    Spacer().frame(height: Spacing.xl)
                }
                .padding(.top, Spacing.md)
            }
            .background(Color.kpBackground)
            .navigationTitle("KidPool")
            .navigationBarTitleDisplayMode(.inline)
            .safeAreaInset(edge: .bottom) {
                // Emergency button
                EmergencyButton {
                    showEmergencyAlert = true
                }
                .kpScreenPadding()
                .padding(.bottom, Spacing.sm)
            }
            .alert("Need Help Today?", isPresented: $showEmergencyAlert) {
                Button("Post to Community") {
                    // Post emergency request to school community feed
                }
                Button("Cancel", role: .cancel) {}
            } message: {
                Text("This will alert your school community that you need a ride for today. Other parents who are available can step in.")
            }
        }
    }

    private var greeting: String {
        let hour = Calendar.current.component(.hour, from: Date())
        if hour < 12 { return "morning" }
        if hour < 17 { return "afternoon" }
        return "evening"
    }
}

// MARK: - Quick Action Button

struct QuickActionButton: View {
    let icon: String
    let title: String
    let color: Color
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            VStack(spacing: Spacing.sm) {
                Image(systemName: icon)
                    .font(.system(size: 22))
                    .foregroundColor(color)
                    .frame(width: 48, height: 48)
                    .background(color.opacity(0.12))
                    .clipShape(Circle())

                Text(title)
                    .font(.kpCaption)
                    .foregroundColor(.kpTextPrimary)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, Spacing.md)
            .background(Color.kpCardBackground)
            .cornerRadius(16)
            .shadow(color: .black.opacity(0.04), radius: 4, x: 0, y: 2)
        }
    }
}

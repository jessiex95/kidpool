import SwiftUI

struct TabRoot: View {
    @State private var selectedTab = 0

    var body: some View {
        TabView(selection: $selectedTab) {
            HomeView()
                .tabItem {
                    Image(systemName: "house.fill")
                    Text("Home")
                }
                .tag(0)

            ScheduleTabView()
                .tabItem {
                    Image(systemName: "calendar")
                    Text("Schedule")
                }
                .tag(1)

            PodView()
                .tabItem {
                    Image(systemName: "person.3.fill")
                    Text("Pod")
                }
                .tag(2)

            ProfileView()
                .tabItem {
                    Image(systemName: "person.circle.fill")
                    Text("Profile")
                }
                .tag(3)
        }
        .tint(.kpPrimary)
    }
}

// MARK: - Schedule Tab Wrapper

struct ScheduleTabView: View {
    var body: some View {
        NavigationStack {
            CalendarGridView()
        }
    }
}

// MARK: - Pod Placeholder

struct PodView: View {
    @Environment(AuthService.self) private var authService

    var body: some View {
        NavigationStack {
            VStack(spacing: Spacing.lg) {
                EmptyStateView(
                    icon: "person.3.fill",
                    title: "Your Carpool Pod",
                    message: "Once you're matched with other parents, your pod details will appear here."
                )
            }
            .navigationTitle("Pod")
        }
    }
}

// MARK: - Profile View

struct ProfileView: View {
    @Environment(AuthService.self) private var authService

    var body: some View {
        NavigationStack {
            List {
                if let user = authService.currentUser {
                    Section {
                        HStack(spacing: Spacing.md) {
                            AvatarView(name: user.name, photoURL: user.photoURL, size: 64)
                            VStack(alignment: .leading, spacing: Spacing.xs) {
                                Text(user.name)
                                    .font(.kpTitle2)
                                Text(user.role.displayName)
                                    .font(.kpSubheadline)
                                    .foregroundColor(.kpTextSecondary)
                            }
                        }
                        .padding(.vertical, Spacing.sm)
                    }

                    Section("Reliability Score") {
                        HStack {
                            Text("\(user.reliabilityScore)")
                                .font(.kpLargeTitle)
                                .foregroundColor(scoreColor(user.reliabilityScore))
                            Text("/ 100")
                                .font(.kpBody)
                                .foregroundColor(.kpTextTertiary)
                            Spacer()
                            if user.hasWarning {
                                Image(systemName: "exclamationmark.triangle.fill")
                                    .foregroundColor(.kpWarning)
                            }
                        }
                    }

                    Section {
                        Button("Sign Out", role: .destructive) {
                            Task { await authService.signOut() }
                        }
                    }
                }
            }
            .navigationTitle("Profile")
        }
    }

    private func scoreColor(_ score: Int) -> Color {
        if score >= 80 { return .kpSuccess }
        if score >= 70 { return .kpWarning }
        return .kpError
    }
}

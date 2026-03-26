import SwiftUI

struct RideSummaryCard: View {
    let ride: Ride

    var body: some View {
        VStack(spacing: Spacing.md) {
            // Status header
            HStack {
                HStack(spacing: Spacing.sm) {
                    Circle()
                        .fill(statusColor)
                        .frame(width: 10, height: 10)
                    Text(ride.status.displayName)
                        .font(.kpSubheadline)
                        .foregroundColor(statusColor)
                }

                Spacer()

                Text(ride.direction.displayName)
                    .font(.kpCaption2)
                    .foregroundColor(.kpTextSecondary)
                    .padding(.horizontal, Spacing.sm)
                    .padding(.vertical, Spacing.xs)
                    .background(Color.kpSurface)
                    .cornerRadius(8)
            }

            Divider()

            // Ride details
            HStack(spacing: Spacing.md) {
                Image(systemName: "car.fill")
                    .font(.system(size: 24))
                    .foregroundColor(.kpPrimary)
                    .frame(width: 48, height: 48)
                    .background(Color.kpPrimaryLight)
                    .clipShape(Circle())

                VStack(alignment: .leading, spacing: Spacing.xs) {
                    Text("Today's Ride")
                        .font(.kpHeadline)
                        .foregroundColor(.kpTextPrimary)
                    Text(ride.date.shortDate)
                        .font(.kpCaption)
                        .foregroundColor(.kpTextSecondary)
                }

                Spacer()

                if ride.status == .active {
                    NavigationLink(destination: LiveMapView(rideId: ride.id)) {
                        HStack(spacing: Spacing.xs) {
                            Image(systemName: "location.fill")
                            Text("Track")
                        }
                        .font(.kpSubheadline)
                        .foregroundColor(.white)
                        .padding(.horizontal, Spacing.md)
                        .padding(.vertical, Spacing.sm)
                        .background(Color.kpPrimary)
                        .cornerRadius(20)
                    }
                }
            }

            // Safety indicator
            HStack(spacing: Spacing.sm) {
                Image(systemName: "shield.checkered")
                    .foregroundColor(.kpSuccess)
                Text("Safety tracking active")
                    .font(.kpCaption)
                    .foregroundColor(.kpTextSecondary)
                Spacer()
            }
            .padding(Spacing.sm)
            .background(Color.kpSuccess.opacity(0.08))
            .cornerRadius(8)
        }
        .kpCard()
    }

    private var statusColor: Color {
        switch ride.status {
        case .scheduled: return .kpInfo
        case .active: return .kpSuccess
        case .completed: return .kpTextTertiary
        case .cancelled: return .kpError
        }
    }
}

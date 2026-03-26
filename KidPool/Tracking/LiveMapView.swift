import SwiftUI
import MapKit

struct LiveMapView: View {
    let rideId: UUID
    @State private var trackingService = TrackingService()
    @State private var cameraPosition: MapCameraPosition = .automatic
    @State private var showDropOff = false

    var body: some View {
        ZStack(alignment: .bottom) {
            Map(position: $cameraPosition) {
                if let location = trackingService.driverLocation {
                    Annotation("Driver", coordinate: location) {
                        ZStack {
                            Circle()
                                .fill(Color.kpPrimary)
                                .frame(width: 36, height: 36)
                            Image(systemName: "car.fill")
                                .font(.system(size: 16))
                                .foregroundColor(.white)
                        }
                        .shadow(radius: 4)
                    }
                }
            }
            .mapStyle(.standard)

            // Bottom card
            VStack(spacing: Spacing.md) {
                RideCardView(
                    isActive: trackingService.driverLocation != nil,
                    lastUpdate: trackingService.trackingPoints.last?.timestamp
                )

                PrimaryButton(title: "Confirm Drop-off") {
                    showDropOff = true
                }
            }
            .padding(Spacing.md)
            .background(Color.kpCardBackground)
            .cornerRadius(20)
            .shadow(color: .black.opacity(0.1), radius: 16, x: 0, y: -4)
            .padding(.horizontal, Spacing.md)
            .padding(.bottom, Spacing.md)
        }
        .navigationTitle("Live Tracking")
        .navigationBarTitleDisplayMode(.inline)
        .task {
            await trackingService.subscribeToRide(rideId: rideId)
        }
        .sheet(isPresented: $showDropOff) {
            DropOffConfirmationView(rideId: rideId)
        }
    }
}

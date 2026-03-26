import SwiftUI

struct AddCarView: View {
    var coordinator: OnboardingCoordinator
    var carService: CarService
    var parentId: UUID?

    @State private var make = ""
    @State private var model = ""
    @State private var color = ""
    @State private var plate = ""
    @State private var capacity = 3

    var isValid: Bool {
        !make.trimmingCharacters(in: .whitespaces).isEmpty &&
        !model.trimmingCharacters(in: .whitespaces).isEmpty &&
        !color.trimmingCharacters(in: .whitespaces).isEmpty &&
        !plate.trimmingCharacters(in: .whitespaces).isEmpty
    }

    var body: some View {
        ScrollView {
            VStack(spacing: Spacing.lg) {
                Spacer().frame(height: Spacing.xl)

                Image(systemName: "car.fill")
                    .font(.system(size: 48))
                    .foregroundColor(.kpPrimary)

                Text("Add your car")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("This helps parents identify your vehicle during pickup.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
                    .kpScreenPadding()

                // Already added cars
                if !carService.cars.isEmpty {
                    VStack(spacing: Spacing.sm) {
                        ForEach(carService.cars) { car in
                            HStack {
                                Image(systemName: "car.fill")
                                    .foregroundColor(.kpPrimary)
                                VStack(alignment: .leading) {
                                    Text(car.displayName)
                                        .font(.kpHeadline)
                                    Text("Plate: \(car.plate) - \(car.capacity) seats")
                                        .font(.kpCaption)
                                        .foregroundColor(.kpTextSecondary)
                                }
                                Spacer()
                            }
                            .kpCard()
                        }
                    }
                    .kpScreenPadding()
                }

                VStack(spacing: Spacing.md) {
                    HStack(spacing: Spacing.md) {
                        KPTextField(label: "Make", text: $make, placeholder: "Toyota")
                        KPTextField(label: "Model", text: $model, placeholder: "Highlander")
                    }

                    HStack(spacing: Spacing.md) {
                        KPTextField(label: "Color", text: $color, placeholder: "Silver")
                        KPTextField(label: "Plate", text: $plate, placeholder: "ABC 1234")
                    }

                    VStack(alignment: .leading, spacing: Spacing.xs) {
                        Text("Passenger Capacity")
                            .font(.kpCaption)
                            .foregroundColor(.kpTextSecondary)

                        Stepper(value: $capacity, in: 1...8) {
                            HStack {
                                Image(systemName: "person.2.fill")
                                    .foregroundColor(.kpPrimary)
                                Text("\(capacity) kids")
                                    .font(.kpBody)
                            }
                        }
                        .padding(.horizontal, Spacing.md)
                        .frame(height: 52)
                        .background(Color.kpSurface)
                        .cornerRadius(12)
                    }
                }
                .kpScreenPadding()

                SecondaryButton(title: "Add Car", icon: "plus") {
                    guard let parentId else { return }
                    Task {
                        _ = await carService.addCar(
                            parentId: parentId,
                            make: make,
                            model: model,
                            color: color,
                            plate: plate,
                            capacity: capacity
                        )
                        make = ""
                        model = ""
                        color = ""
                        plate = ""
                        capacity = 3
                    }
                }
                .disabled(!isValid)
                .kpScreenPadding()

                if let error = carService.error {
                    ErrorBanner(message: error)
                }

                Spacer().frame(height: Spacing.md)

                PrimaryButton(title: "Continue") {
                    coordinator.advance()
                }
                .kpScreenPadding()

                Text("You can skip this step if you're only riding")
                    .font(.kpCaption)
                    .foregroundColor(.kpTextTertiary)

                Spacer()
            }
        }
        .background(Color.kpBackground)
    }
}

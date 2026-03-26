import SwiftUI

struct AddChildView: View {
    var coordinator: OnboardingCoordinator
    var childService: ChildService
    var parentId: UUID?

    @State private var childName = ""
    @State private var childAge = ""
    @State private var carSeatRequired = false

    var isValid: Bool {
        !childName.trimmingCharacters(in: .whitespaces).isEmpty &&
        Int(childAge) != nil
    }

    var body: some View {
        ScrollView {
            VStack(spacing: Spacing.lg) {
                Spacer().frame(height: Spacing.xl)

                Image(systemName: "figure.and.child.holdinghands")
                    .font(.system(size: 48))
                    .foregroundColor(.kpPrimary)

                Text("Add your children")
                    .font(.kpTitle)
                    .foregroundColor(.kpTextPrimary)

                Text("Tell us about the kids who'll be riding in the carpool.")
                    .font(.kpBody)
                    .foregroundColor(.kpTextSecondary)
                    .multilineTextAlignment(.center)
                    .kpScreenPadding()

                // Added children list
                if !childService.children.isEmpty {
                    VStack(spacing: Spacing.sm) {
                        ForEach(childService.children) { child in
                            HStack {
                                Image(systemName: "person.fill")
                                    .foregroundColor(.kpPrimary)
                                VStack(alignment: .leading) {
                                    Text(child.name)
                                        .font(.kpHeadline)
                                    Text("Age \(child.age)\(child.carSeatRequired ? " - Car seat needed" : "")")
                                        .font(.kpCaption)
                                        .foregroundColor(.kpTextSecondary)
                                }
                                Spacer()
                                Button {
                                    Task { await childService.removeChild(child.id) }
                                } label: {
                                    Image(systemName: "xmark.circle.fill")
                                        .foregroundColor(.kpTextTertiary)
                                }
                            }
                            .kpCard()
                        }
                    }
                    .kpScreenPadding()
                }

                // Add child form
                VStack(spacing: Spacing.md) {
                    KPTextField(
                        label: "Child's Name",
                        text: $childName,
                        placeholder: "First name",
                        icon: "person.fill"
                    )

                    KPTextField(
                        label: "Age",
                        text: $childAge,
                        placeholder: "e.g. 7",
                        keyboardType: .numberPad,
                        icon: "number"
                    )

                    Toggle(isOn: $carSeatRequired) {
                        HStack(spacing: Spacing.sm) {
                            Image(systemName: "carseat.left.fill")
                                .foregroundColor(.kpPrimary)
                            Text("Car seat required")
                                .font(.kpBody)
                        }
                    }
                    .tint(.kpPrimary)
                }
                .kpScreenPadding()

                SecondaryButton(title: "Add Child", icon: "plus") {
                    guard let parentId, let age = Int(childAge) else { return }
                    Task {
                        _ = await childService.addChild(
                            parentId: parentId,
                            name: childName,
                            age: age,
                            carSeatRequired: carSeatRequired
                        )
                        childName = ""
                        childAge = ""
                        carSeatRequired = false
                    }
                }
                .disabled(!isValid)
                .kpScreenPadding()

                if let error = childService.error {
                    ErrorBanner(message: error)
                }

                Spacer().frame(height: Spacing.md)

                PrimaryButton(
                    title: "Continue",
                    isDisabled: childService.children.isEmpty
                ) {
                    coordinator.advance()
                }
                .kpScreenPadding()

                if childService.children.isEmpty {
                    Text("Add at least one child to continue")
                        .font(.kpCaption)
                        .foregroundColor(.kpTextTertiary)
                }

                Spacer()
            }
        }
        .background(Color.kpBackground)
    }
}

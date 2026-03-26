import Foundation
import Supabase

@Observable
final class CarService {
    var cars: [Car] = []
    var isLoading = false
    var error: String?

    private let supabase = SupabaseService.shared.client

    func fetchCars(parentId: UUID) async {
        do {
            let results: [Car] = try await supabase
                .from("cars")
                .select()
                .eq("parent_id", value: parentId.uuidString)
                .execute()
                .value
            cars = results
        } catch let err {
            error = err.localizedDescription
        }
    }

    func addCar(parentId: UUID, make: String, model: String, color: String, plate: String, capacity: Int) async -> Car? {
        isLoading = true
        error = nil
        do {
            let data: [String: String] = [
                "parent_id": parentId.uuidString,
                "make": make,
                "model": model,
                "color": color,
                "plate": plate,
                "capacity": String(capacity)
            ]
            let car: Car = try await supabase
                .from("cars")
                .insert(data)
                .select()
                .single()
                .execute()
                .value
            cars.append(car)
            isLoading = false
            return car
        } catch let err {
            error = err.localizedDescription
            isLoading = false
            return nil
        }
    }
}

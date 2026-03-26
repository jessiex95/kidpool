import Foundation
import Supabase

@Observable
final class ChildService {
    var children: [Child] = []
    var isLoading = false
    var error: String?

    private let supabase = SupabaseService.shared.client

    func fetchChildren(parentId: UUID) async {
        do {
            let results: [Child] = try await supabase
                .from("children")
                .select()
                .eq("parent_id", value: parentId.uuidString)
                .execute()
                .value
            children = results
        } catch let err {
            error = err.localizedDescription
        }
    }

    func addChild(parentId: UUID, name: String, age: Int, carSeatRequired: Bool) async -> Child? {
        isLoading = true
        error = nil
        do {
            let data: [String: String] = [
                "parent_id": parentId.uuidString,
                "name": name,
                "age": String(age),
                "car_seat_required": carSeatRequired ? "true" : "false"
            ]
            let child: Child = try await supabase
                .from("children")
                .insert(data)
                .select()
                .single()
                .execute()
                .value
            children.append(child)
            isLoading = false
            return child
        } catch let err {
            error = err.localizedDescription
            isLoading = false
            return nil
        }
    }

    func removeChild(_ childId: UUID) async {
        do {
            try await supabase
                .from("children")
                .delete()
                .eq("id", value: childId.uuidString)
                .execute()
            children.removeAll { $0.id == childId }
        } catch let err {
            error = err.localizedDescription
        }
    }
}

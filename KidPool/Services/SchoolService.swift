import Foundation
import Supabase

@Observable
final class SchoolService {
    var joinedSchool: School?
    var isLoading = false
    var error: String?

    private let supabase = SupabaseService.shared.client

    func joinSchool(inviteCode: String, userId: UUID) async -> School? {
        isLoading = true
        error = nil
        do {
            // Find school by invite code
            let school: School = try await supabase
                .from("schools")
                .select()
                .eq("invite_code", value: inviteCode.uppercased())
                .single()
                .execute()
                .value

            // Join the school
            let membership: [String: String] = [
                "user_id": userId.uuidString,
                "school_id": school.id.uuidString
            ]
            try await supabase
                .from("school_members")
                .insert(membership)
                .execute()

            joinedSchool = school
            isLoading = false
            return school
        } catch let err {
            error = "Invalid invite code. Please check and try again."
            isLoading = false
            print("Join school error: \(err)")
            return nil
        }
    }

    func fetchJoinedSchool(userId: UUID) async {
        do {
            let membership: SchoolMember = try await supabase
                .from("school_members")
                .select()
                .eq("user_id", value: userId.uuidString)
                .single()
                .execute()
                .value

            let school: School = try await supabase
                .from("schools")
                .select()
                .eq("id", value: membership.schoolId.uuidString)
                .single()
                .execute()
                .value

            joinedSchool = school
        } catch {
            joinedSchool = nil
        }
    }
}

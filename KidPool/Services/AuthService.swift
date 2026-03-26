import Foundation
import Supabase

@Observable
final class AuthService {
    var currentUser: AppUser?
    var isAuthenticated = false
    var isLoading = false
    var error: String?

    private let supabase = SupabaseService.shared.client

    init() {
        Task { await checkSession() }
    }

    func checkSession() async {
        do {
            let session = try await supabase.auth.session
            await loadUser(id: session.user.id)
            isAuthenticated = true
        } catch {
            isAuthenticated = false
            currentUser = nil
        }
    }

    func sendOTP(phone: String) async {
        isLoading = true
        error = nil
        do {
            try await supabase.auth.signInWithOTP(phone: phone)
            isLoading = false
        } catch let err {
            error = err.localizedDescription
            isLoading = false
        }
    }

    func verifyOTP(phone: String, code: String) async -> Bool {
        isLoading = true
        error = nil
        do {
            let session = try await supabase.auth.verifyOTP(
                phone: phone,
                token: code,
                type: .sms
            )
            // Create or fetch user profile
            await ensureUserProfile(id: session.user.id, phone: phone)
            isAuthenticated = true
            isLoading = false
            return true
        } catch let err {
            error = err.localizedDescription
            isLoading = false
            return false
        }
    }

    private func ensureUserProfile(id: UUID, phone: String) async {
        // Try to load existing user
        do {
            let existingUser: AppUser = try await supabase
                .from("users")
                .select()
                .eq("id", value: id.uuidString)
                .single()
                .execute()
                .value
            currentUser = existingUser
        } catch {
            // Create new user profile
            do {
                let newUser = [
                    "id": id.uuidString,
                    "phone": phone,
                    "name": "",
                    "role": "rider",
                    "reliability_score": "100",
                    "onboarding_complete": "false"
                ]
                let created: AppUser = try await supabase
                    .from("users")
                    .insert(newUser)
                    .select()
                    .single()
                    .execute()
                    .value
                currentUser = created
            } catch let createErr {
                self.error = createErr.localizedDescription
            }
        }
    }

    private func loadUser(id: UUID) async {
        do {
            let user: AppUser = try await supabase
                .from("users")
                .select()
                .eq("id", value: id.uuidString)
                .single()
                .execute()
                .value
            currentUser = user
        } catch {
            self.error = error.localizedDescription
        }
    }

    func updateProfile(name: String, photoURL: String?, address: String?, role: UserRole) async {
        guard let userId = currentUser?.id else { return }
        isLoading = true
        do {
            var updates: [String: String] = [
                "name": name,
                "role": role.rawValue
            ]
            if let photoURL { updates["photo_url"] = photoURL }
            if let address { updates["address"] = address }

            let updated: AppUser = try await supabase
                .from("users")
                .update(updates)
                .eq("id", value: userId.uuidString)
                .select()
                .single()
                .execute()
                .value
            currentUser = updated
            isLoading = false
        } catch let err {
            error = err.localizedDescription
            isLoading = false
        }
    }

    func completeOnboarding() async {
        guard let userId = currentUser?.id else { return }
        do {
            let updated: AppUser = try await supabase
                .from("users")
                .update(["onboarding_complete": "true"])
                .eq("id", value: userId.uuidString)
                .select()
                .single()
                .execute()
                .value
            currentUser = updated
        } catch let err {
            error = err.localizedDescription
        }
    }

    func signOut() async {
        try? await supabase.auth.signOut()
        currentUser = nil
        isAuthenticated = false
    }
}

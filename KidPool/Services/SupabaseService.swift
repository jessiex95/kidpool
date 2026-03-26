import Foundation
import Supabase

@Observable
final class SupabaseService {
    static let shared = SupabaseService()

    let client: SupabaseClient

    // Replace these with your actual Supabase project values
    private static let supabaseURL = URL(string: "https://your-project.supabase.co")!
    private static let supabaseAnonKey = "your-anon-key"

    private init() {
        client = SupabaseClient(
            supabaseURL: Self.supabaseURL,
            supabaseKey: Self.supabaseAnonKey
        )
    }
}

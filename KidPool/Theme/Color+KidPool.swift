import SwiftUI

extension Color {
    // Primary palette — calm, trustworthy teal-blue
    static let kpPrimary = Color(red: 0.18, green: 0.55, blue: 0.59)       // #2E8D97
    static let kpPrimaryLight = Color(red: 0.82, green: 0.93, blue: 0.94)  // #D1EDEE
    static let kpPrimaryDark = Color(red: 0.12, green: 0.38, blue: 0.42)   // #1F616B

    // Accent — warm coral for CTAs
    static let kpAccent = Color(red: 0.95, green: 0.47, blue: 0.38)        // #F27861

    // Backgrounds
    static let kpBackground = Color(red: 0.97, green: 0.97, blue: 0.96)    // #F8F8F5
    static let kpCardBackground = Color.white
    static let kpSurface = Color(red: 0.95, green: 0.96, blue: 0.95)       // #F2F5F2

    // Text
    static let kpTextPrimary = Color(red: 0.15, green: 0.15, blue: 0.18)   // #26262E
    static let kpTextSecondary = Color(red: 0.45, green: 0.47, blue: 0.50) // #737880
    static let kpTextTertiary = Color(red: 0.65, green: 0.67, blue: 0.70)  // #A6ABB3

    // Semantic
    static let kpSuccess = Color(red: 0.30, green: 0.69, blue: 0.47)       // #4DB078
    static let kpWarning = Color(red: 0.95, green: 0.77, blue: 0.26)       // #F2C442
    static let kpError = Color(red: 0.90, green: 0.30, blue: 0.30)         // #E64D4D
    static let kpInfo = Color(red: 0.35, green: 0.60, blue: 0.85)          // #599AD9

    // Reliability score colors
    static let kpReliabilityGood = Color.kpSuccess
    static let kpReliabilityWarning = Color.kpWarning
    static let kpReliabilityBad = Color.kpError
}

import SwiftUI

/// Central design tokens for Ember. Keeping colors, gradients, spacing and
/// typography in one place keeps every screen visually consistent.
enum Theme {

    // MARK: - Brand color

    /// The signature "ember" amber used across the app.
    static let ember      = Color(red: 0.98, green: 0.58, blue: 0.12)
    static let emberDeep  = Color(red: 0.95, green: 0.35, blue: 0.13)
    static let emberGlow  = Color(red: 1.00, green: 0.78, blue: 0.30)

    /// Primary warm gradient used for hero surfaces and the call-to-action.
    static let brandGradient = LinearGradient(
        colors: [emberGlow, ember, emberDeep],
        startPoint: .topLeading,
        endPoint: .bottomTrailing
    )

    /// A softer diagonal glow for large background surfaces.
    static func heroGradient(for tint: Color) -> LinearGradient {
        LinearGradient(
            colors: [tint.opacity(0.95), tint.opacity(0.55)],
            startPoint: .topLeading,
            endPoint: .bottomTrailing
        )
    }

    // MARK: - Surfaces

    static let cardBackground = Color(.secondarySystemGroupedBackground)
    static let groupedBackground = Color(.systemGroupedBackground)

    // MARK: - Spacing

    enum Spacing {
        static let xs: CGFloat = 4
        static let s:  CGFloat = 8
        static let m:  CGFloat = 12
        static let l:  CGFloat = 16
        static let xl: CGFloat = 24
        static let xxl: CGFloat = 32
    }

    enum Radius {
        static let card: CGFloat = 20
        static let chip: CGFloat = 12
        static let button: CGFloat = 16
    }
}

// MARK: - Reusable view modifiers

extension View {
    /// Applies the standard soft card treatment: rounded corners, subtle fill
    /// and a light shadow that reads well in both light and dark mode.
    func emberCard() -> some View {
        self
            .background(Theme.cardBackground, in: RoundedRectangle(cornerRadius: Theme.Radius.card, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: Theme.Radius.card, style: .continuous)
                    .strokeBorder(Color.primary.opacity(0.05), lineWidth: 1)
            )
            .shadow(color: Color.black.opacity(0.06), radius: 12, x: 0, y: 6)
    }
}

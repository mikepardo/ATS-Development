import SwiftUI

// MARK: - Idea Category

/// The kind of idea being captured. Each category carries its own color and
/// SF Symbol so the UI can present ideas with a consistent visual identity.
enum IdeaCategory: String, CaseIterable, Identifiable, Codable {
    case invention  = "Invention"
    case business   = "Business"
    case product    = "Product"
    case app        = "App"
    case content    = "Content"
    case personal   = "Personal"
    case other      = "Other"

    var id: String { rawValue }

    var symbol: String {
        switch self {
        case .invention: return "lightbulb.max.fill"
        case .business:  return "briefcase.fill"
        case .product:   return "shippingbox.fill"
        case .app:       return "app.badge.fill"
        case .content:   return "pencil.and.scribble"
        case .personal:  return "heart.fill"
        case .other:     return "sparkles"
        }
    }

    var tint: Color {
        switch self {
        case .invention: return Color(red: 0.98, green: 0.62, blue: 0.16) // amber
        case .business:  return Color(red: 0.20, green: 0.65, blue: 0.52) // teal-green
        case .product:   return Color(red: 0.36, green: 0.55, blue: 0.94) // blue
        case .app:       return Color(red: 0.55, green: 0.42, blue: 0.93) // violet
        case .content:   return Color(red: 0.92, green: 0.40, blue: 0.55) // rose
        case .personal:  return Color(red: 0.95, green: 0.49, blue: 0.36) // coral
        case .other:     return Color(red: 0.55, green: 0.58, blue: 0.64) // slate
        }
    }
}

// MARK: - Idea Status

/// Where an idea sits in its lifecycle, from a fresh spark to a shipped
/// product. Ordered so lists and filters read in a natural progression.
enum IdeaStatus: String, CaseIterable, Identifiable, Codable {
    case spark     = "Spark"
    case exploring = "Exploring"
    case building  = "Building"
    case shipped   = "Shipped"
    case archived  = "Archived"

    var id: String { rawValue }

    var symbol: String {
        switch self {
        case .spark:     return "sparkle"
        case .exploring: return "magnifyingglass"
        case .building:  return "hammer.fill"
        case .shipped:   return "paperplane.fill"
        case .archived:  return "archivebox.fill"
        }
    }

    var tint: Color {
        switch self {
        case .spark:     return Color(red: 0.98, green: 0.62, blue: 0.16)
        case .exploring: return Color(red: 0.36, green: 0.55, blue: 0.94)
        case .building:  return Color(red: 0.55, green: 0.42, blue: 0.93)
        case .shipped:   return Color(red: 0.20, green: 0.70, blue: 0.48)
        case .archived:  return Color(red: 0.55, green: 0.58, blue: 0.64)
        }
    }

    /// Sort weight used to keep active ideas ahead of archived ones.
    var order: Int {
        switch self {
        case .spark:     return 0
        case .exploring: return 1
        case .building:  return 2
        case .shipped:   return 3
        case .archived:  return 4
        }
    }
}

// MARK: - Chat Role

enum ChatRole: String, Codable {
    case user
    case assistant
}

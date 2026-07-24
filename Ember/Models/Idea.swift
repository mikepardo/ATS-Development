import Foundation
import SwiftData

/// The core entity: a single creative idea captured by the user.
///
/// Enums are persisted as their raw string values so the store stays stable
/// even if new cases are added later; typed accessors wrap them for the UI.
@Model
final class Idea {
    var id: UUID = UUID()
    var title: String = ""
    var summary: String = ""
    var categoryRaw: String = IdeaCategory.other.rawValue
    var statusRaw: String = IdeaStatus.spark.rawValue
    var isFavorite: Bool = false
    var createdAt: Date = Date.now
    var updatedAt: Date = Date.now

    @Relationship(deleteRule: .cascade, inverse: \Thought.idea)
    var thoughts: [Thought]? = []

    @Relationship(deleteRule: .cascade, inverse: \ChatMessage.idea)
    var messages: [ChatMessage]? = []

    init(
        title: String,
        summary: String = "",
        category: IdeaCategory = .other,
        status: IdeaStatus = .spark
    ) {
        self.id = UUID()
        self.title = title
        self.summary = summary
        self.categoryRaw = category.rawValue
        self.statusRaw = status.rawValue
        self.isFavorite = false
        self.createdAt = .now
        self.updatedAt = .now
        self.thoughts = []
        self.messages = []
    }

    // MARK: - Typed accessors

    var category: IdeaCategory {
        get { IdeaCategory(rawValue: categoryRaw) ?? .other }
        set { categoryRaw = newValue.rawValue }
    }

    var status: IdeaStatus {
        get { IdeaStatus(rawValue: statusRaw) ?? .spark }
        set { statusRaw = newValue.rawValue }
    }

    // MARK: - Convenience

    var sortedThoughts: [Thought] {
        (thoughts ?? []).sorted { $0.createdAt > $1.createdAt }
    }

    var sortedMessages: [ChatMessage] {
        (messages ?? []).sorted { $0.createdAt < $1.createdAt }
    }

    var thoughtCount: Int { thoughts?.count ?? 0 }

    /// Marks the idea as recently touched. Call after any edit so lists that
    /// sort by recency stay accurate.
    func touch() {
        updatedAt = .now
    }
}

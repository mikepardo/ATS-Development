import Foundation
import SwiftData

/// A single note or reflection attached to an idea. Ideas accumulate many
/// thoughts over time as the user refines their thinking.
@Model
final class Thought {
    var id: UUID = UUID()
    var content: String = ""
    var createdAt: Date = Date.now
    var idea: Idea?

    init(content: String) {
        self.id = UUID()
        self.content = content
        self.createdAt = .now
    }
}

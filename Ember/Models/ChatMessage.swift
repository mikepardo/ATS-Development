import Foundation
import SwiftData

/// A persisted turn in a "Build with Claude" conversation. Storing the full
/// transcript per idea means the user can return to the collaboration at any
/// time and Claude retains the thread.
@Model
final class ChatMessage {
    var id: UUID = UUID()
    var roleRaw: String = ChatRole.user.rawValue
    var content: String = ""
    var createdAt: Date = Date.now
    var idea: Idea?

    init(role: ChatRole, content: String) {
        self.id = UUID()
        self.roleRaw = role.rawValue
        self.content = content
        self.createdAt = .now
    }

    var role: ChatRole {
        get { ChatRole(rawValue: roleRaw) ?? .user }
        set { roleRaw = newValue.rawValue }
    }
}

import SwiftUI
import SwiftData

@main
struct EmberApp: App {
    /// Shared SwiftData container holding every idea, thought and message.
    let container: ModelContainer

    /// App-wide settings (model choice, API-key presence).
    @State private var settings = AppSettings()

    init() {
        do {
            container = try ModelContainer(for: Idea.self, Thought.self, ChatMessage.self)
        } catch {
            fatalError("Failed to set up the data store: \(error)")
        }
    }

    var body: some Scene {
        WindowGroup {
            RootView()
                .environment(settings)
                .tint(Theme.ember)
        }
        .modelContainer(container)
    }
}

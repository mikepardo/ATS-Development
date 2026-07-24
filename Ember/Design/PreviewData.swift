import Foundation
import SwiftData

/// In-memory sample data so SwiftUI previews render with realistic content.
@MainActor
enum PreviewData {
    static let container: ModelContainer = {
        let config = ModelConfiguration(isStoredInMemoryOnly: true)
        let container = try! ModelContainer(
            for: Idea.self, Thought.self, ChatMessage.self,
            configurations: config
        )
        let context = container.mainContext

        let solar = Idea(
            title: "Solar-charging backpack",
            summary: "A daypack with a flexible solar panel that tops up your phone on the trail.",
            category: .invention,
            status: .exploring
        )
        solar.isFavorite = true
        context.insert(solar)

        let t1 = Thought(content: "Panel needs to survive rain — look into IP67 flexible cells.")
        t1.idea = solar
        let t2 = Thought(content: "Target market: thru-hikers and festival-goers, not commuters.")
        t2.idea = solar
        context.insert(t1); context.insert(t2)

        let app = Idea(
            title: "Local-first recipe swap",
            summary: "Neighbors share home-cooked meals and recipes within walking distance.",
            category: .app,
            status: .spark
        )
        context.insert(app)

        let biz = Idea(
            title: "Micro-roastery subscription",
            summary: "Single-origin beans roasted the day they ship, tuned to your taste over time.",
            category: .business,
            status: .building
        )
        context.insert(biz)

        return container
    }()

    static var sampleIdea: Idea {
        let context = container.mainContext
        let descriptor = FetchDescriptor<Idea>()
        return (try? context.fetch(descriptor))?.first
            ?? Idea(title: "Sample Idea", summary: "A placeholder.", category: .other, status: .spark)
    }
}

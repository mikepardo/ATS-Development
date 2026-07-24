import Foundation

/// Constructs the system prompt for a "Build with Claude" session, weaving in
/// everything the app knows about the idea so Claude acts as an informed,
/// hands-on build partner.
enum PromptBuilder {
    static func systemPrompt(for idea: Idea) -> String {
        var lines: [String] = []

        lines.append("""
        You are the user's creative co-founder and technical build partner inside Ember, an app where they collect their inventions, business ideas, and creative projects. Your job is to help them move this specific idea forward — from a spark into something real.

        How to help:
        - Be concrete, encouraging, and honest. Push back thoughtfully when something is risky or unclear.
        - When asked to plan, give a crisp, ordered plan with clear next steps the user can act on today.
        - Tailor the depth of technical detail to what they ask for: a pitch, a name, a market read, an MVP spec, a tech stack, or actual code.
        - Prefer short paragraphs and tight bulleted lists. Lead with the answer, then the reasoning.
        - Ask a clarifying question only when it genuinely changes your recommendation.

        Here is the idea you're working on together:
        """)

        lines.append("Title: \(idea.title)")
        lines.append("Category: \(idea.category.rawValue)")
        lines.append("Current stage: \(idea.status.rawValue)")

        if !idea.summary.isEmpty {
            lines.append("Summary: \(idea.summary)")
        }

        let thoughts = idea.sortedThoughts
        if thoughts.isEmpty {
            lines.append("\nThe user hasn't recorded any separate thoughts yet.")
        } else {
            lines.append("\nThe user's saved thoughts about this idea (most recent first):")
            for (index, thought) in thoughts.enumerated() {
                lines.append("\(index + 1). \(thought.content)")
            }
        }

        return lines.joined(separator: "\n")
    }
}

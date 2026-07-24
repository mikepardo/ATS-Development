import SwiftUI
import SwiftData

/// The full view of a single idea: an editable hero, its lifecycle status,
/// the running list of thoughts, and the entry point to build with Claude.
struct IdeaDetailView: View {
    @Bindable var idea: Idea
    @Environment(\.modelContext) private var context

    @State private var newThought = ""
    @State private var showingEdit = false
    @State private var showingBuild = false
    @FocusState private var thoughtFocused: Bool

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: Theme.Spacing.xl) {
                header
                statusSelector
                buildWithClaudeCard
                thoughtsSection
            }
            .padding(Theme.Spacing.l)
            .padding(.bottom, 40)
        }
        .background(Theme.groupedBackground.ignoresSafeArea())
        .navigationTitle(idea.title)
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Menu {
                    Button {
                        withAnimation(.snappy) { idea.isFavorite.toggle(); idea.touch() }
                    } label: {
                        Label(idea.isFavorite ? "Remove Favorite" : "Favorite",
                              systemImage: idea.isFavorite ? "star.slash" : "star")
                    }
                    Button {
                        showingEdit = true
                    } label: {
                        Label("Edit Idea", systemImage: "pencil")
                    }
                } label: {
                    Image(systemName: "ellipsis.circle")
                }
            }
        }
        .sheet(isPresented: $showingEdit) {
            EditIdeaView(idea: idea)
        }
        .navigationDestination(isPresented: $showingBuild) {
            BuildWithClaudeView(idea: idea)
        }
    }

    // MARK: - Header

    private var header: some View {
        VStack(alignment: .leading, spacing: Theme.Spacing.m) {
            ZStack(alignment: .bottomLeading) {
                RoundedRectangle(cornerRadius: Theme.Radius.card, style: .continuous)
                    .fill(Theme.heroGradient(for: idea.category.tint))
                    .frame(height: 120)
                    .overlay(alignment: .topTrailing) {
                        Image(systemName: idea.category.symbol)
                            .font(.system(size: 64))
                            .foregroundStyle(.white.opacity(0.22))
                            .padding()
                    }

                VStack(alignment: .leading, spacing: 4) {
                    Chip(title: idea.category.rawValue, symbol: idea.category.symbol,
                         tint: .white, filled: false)
                        .colorScheme(.dark)
                    Text(idea.title)
                        .font(.title2.bold())
                        .foregroundStyle(.white)
                        .lineLimit(2)
                }
                .padding(Theme.Spacing.l)
            }
            .shadow(color: idea.category.tint.opacity(0.3), radius: 12, x: 0, y: 6)

            if !idea.summary.isEmpty {
                Text(idea.summary)
                    .font(.body)
                    .foregroundStyle(.secondary)
            }

            Text("Captured \(idea.createdAt.formatted(date: .abbreviated, time: .omitted))")
                .font(.caption)
                .foregroundStyle(.tertiary)
        }
    }

    // MARK: - Status selector

    private var statusSelector: some View {
        VStack(alignment: .leading, spacing: Theme.Spacing.s) {
            SectionHeader(title: "Status", symbol: "flag.fill")
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: Theme.Spacing.s) {
                    ForEach(IdeaStatus.allCases) { status in
                        FilterChip(
                            title: status.rawValue,
                            symbol: status.symbol,
                            isSelected: idea.status == status,
                            tint: status.tint
                        ) {
                            withAnimation(.snappy) {
                                idea.status = status
                                idea.touch()
                            }
                        }
                    }
                }
            }
            .scrollClipDisabled()
        }
    }

    // MARK: - Build with Claude

    private var buildWithClaudeCard: some View {
        Button {
            showingBuild = true
        } label: {
            HStack(spacing: Theme.Spacing.m) {
                ZStack {
                    Circle().fill(.white.opacity(0.22)).frame(width: 46, height: 46)
                    Image(systemName: "sparkles")
                        .font(.title3.weight(.bold))
                        .foregroundStyle(.white)
                }
                VStack(alignment: .leading, spacing: 2) {
                    Text("Build with Claude")
                        .font(.headline)
                        .foregroundStyle(.white)
                    Text(idea.sortedMessages.isEmpty
                         ? "Turn this idea into a plan, a spec, or an MVP."
                         : "Continue your collaboration — \(idea.sortedMessages.count) messages.")
                        .font(.caption)
                        .foregroundStyle(.white.opacity(0.9))
                        .lineLimit(2)
                }
                Spacer(minLength: 0)
                Image(systemName: "arrow.right")
                    .font(.headline)
                    .foregroundStyle(.white)
            }
            .padding(Theme.Spacing.l)
            .background(Theme.brandGradient, in: RoundedRectangle(cornerRadius: Theme.Radius.card, style: .continuous))
            .shadow(color: Theme.ember.opacity(0.4), radius: 14, x: 0, y: 8)
        }
        .buttonStyle(.plain)
    }

    // MARK: - Thoughts

    private var thoughtsSection: some View {
        VStack(alignment: .leading, spacing: Theme.Spacing.m) {
            SectionHeader(
                title: "Thoughts",
                symbol: "text.bubble.fill",
                trailing: idea.thoughtCount > 0 ? "\(idea.thoughtCount)" : nil
            )

            // Composer
            HStack(alignment: .bottom, spacing: Theme.Spacing.s) {
                TextField("Add a thought…", text: $newThought, axis: .vertical)
                    .lineLimit(1...5)
                    .focused($thoughtFocused)
                    .padding(Theme.Spacing.m)
                    .background(Theme.cardBackground, in: RoundedRectangle(cornerRadius: Theme.Radius.chip, style: .continuous))

                Button {
                    addThought()
                } label: {
                    Image(systemName: "arrow.up.circle.fill")
                        .font(.system(size: 32))
                        .foregroundStyle(canAddThought ? Theme.ember : Color.secondary.opacity(0.4))
                }
                .disabled(!canAddThought)
            }

            if idea.sortedThoughts.isEmpty {
                Text("No thoughts yet. Capture what you're mulling over — patterns, risks, features, names.")
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                    .padding(.vertical, Theme.Spacing.s)
            } else {
                ForEach(idea.sortedThoughts) { thought in
                    ThoughtRow(thought: thought) {
                        delete(thought)
                    }
                }
            }
        }
    }

    private var canAddThought: Bool {
        !newThought.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    // MARK: - Actions

    private func addThought() {
        let trimmed = newThought.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        let thought = Thought(content: trimmed)
        thought.idea = idea
        context.insert(thought)
        idea.touch()
        newThought = ""
        thoughtFocused = false
    }

    private func delete(_ thought: Thought) {
        withAnimation {
            context.delete(thought)
            idea.touch()
        }
    }
}

// MARK: - Thought row

private struct ThoughtRow: View {
    let thought: Thought
    let onDelete: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(thought.content)
                .font(.body)
                .frame(maxWidth: .infinity, alignment: .leading)
            Text(thought.createdAt.formatted(date: .abbreviated, time: .shortened))
                .font(.caption2)
                .foregroundStyle(.tertiary)
        }
        .padding(Theme.Spacing.m)
        .emberCard()
        .contextMenu {
            Button(role: .destructive, action: onDelete) {
                Label("Delete", systemImage: "trash")
            }
        }
    }
}

#Preview {
    NavigationStack {
        IdeaDetailView(idea: PreviewData.sampleIdea)
    }
    .environment(AppSettings())
    .modelContainer(PreviewData.container)
}

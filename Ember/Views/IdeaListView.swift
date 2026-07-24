import SwiftUI
import SwiftData

/// The home screen: a searchable, filterable list of every captured idea.
struct IdeaListView: View {
    @Environment(\.modelContext) private var context
    @Query private var ideas: [Idea]

    @State private var searchText = ""
    @State private var categoryFilter: IdeaCategory? = nil
    @State private var showFavoritesOnly = false
    @State private var showingAddSheet = false

    // MARK: - Filtering

    private var filteredIdeas: [Idea] {
        ideas.filter { idea in
            let matchesSearch = searchText.isEmpty
                || idea.title.localizedCaseInsensitiveContains(searchText)
                || idea.summary.localizedCaseInsensitiveContains(searchText)
            let matchesCategory = categoryFilter == nil || idea.category == categoryFilter
            let matchesFavorite = !showFavoritesOnly || idea.isFavorite
            return matchesSearch && matchesCategory && matchesFavorite
        }
        .sorted { lhs, rhs in
            if lhs.isFavorite != rhs.isFavorite { return lhs.isFavorite }
            if lhs.status.order != rhs.status.order { return lhs.status.order < rhs.status.order }
            return lhs.updatedAt > rhs.updatedAt
        }
    }

    private var hasAnyIdeas: Bool { !ideas.isEmpty }

    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            Theme.groupedBackground.ignoresSafeArea()

            Group {
                if !hasAnyIdeas {
                    EmptyStateView(
                        symbol: "sparkles",
                        title: "Capture your first spark",
                        message: "Every big thing starts as a fleeting idea. Jot it down before it slips away.",
                        actionTitle: "New Idea",
                        action: { showingAddSheet = true }
                    )
                } else {
                    content
                }
            }

            addButton
                .padding(Theme.Spacing.xl)
        }
        .navigationTitle("Ember")
        .navigationBarTitleDisplayMode(.large)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                NavigationLink {
                    SettingsView()
                } label: {
                    Image(systemName: "gearshape.fill")
                }
            }
        }
        .searchable(text: $searchText, prompt: "Search ideas")
        .sheet(isPresented: $showingAddSheet) {
            AddIdeaView()
        }
    }

    // MARK: - Content

    private var content: some View {
        ScrollView {
            VStack(spacing: Theme.Spacing.l) {
                filterBar

                if filteredIdeas.isEmpty {
                    ContentUnavailableView.search
                        .padding(.top, 60)
                } else {
                    LazyVStack(spacing: Theme.Spacing.m) {
                        ForEach(filteredIdeas) { idea in
                            NavigationLink {
                                IdeaDetailView(idea: idea)
                            } label: {
                                IdeaCard(idea: idea)
                            }
                            .buttonStyle(.plain)
                            .contextMenu {
                                Button {
                                    toggleFavorite(idea)
                                } label: {
                                    Label(
                                        idea.isFavorite ? "Remove Favorite" : "Favorite",
                                        systemImage: idea.isFavorite ? "star.slash" : "star"
                                    )
                                }
                                Button(role: .destructive) {
                                    delete(idea)
                                } label: {
                                    Label("Delete", systemImage: "trash")
                                }
                            }
                        }
                    }
                }
            }
            .padding(.horizontal, Theme.Spacing.l)
            .padding(.bottom, 96) // clears the floating add button
        }
    }

    // MARK: - Filter bar

    private var filterBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: Theme.Spacing.s) {
                FilterChip(
                    title: "Favorites",
                    symbol: "star.fill",
                    isSelected: showFavoritesOnly,
                    tint: Theme.emberDeep
                ) {
                    withAnimation(.snappy) { showFavoritesOnly.toggle() }
                }

                FilterChip(
                    title: "All",
                    symbol: "square.grid.2x2",
                    isSelected: categoryFilter == nil
                ) {
                    withAnimation(.snappy) { categoryFilter = nil }
                }

                ForEach(IdeaCategory.allCases) { category in
                    FilterChip(
                        title: category.rawValue,
                        symbol: category.symbol,
                        isSelected: categoryFilter == category,
                        tint: category.tint
                    ) {
                        withAnimation(.snappy) {
                            categoryFilter = (categoryFilter == category) ? nil : category
                        }
                    }
                }
            }
            .padding(.vertical, 2)
        }
        .scrollClipDisabled()
    }

    // MARK: - Floating add button

    private var addButton: some View {
        Button {
            showingAddSheet = true
        } label: {
            Image(systemName: "plus")
                .font(.title2.weight(.bold))
                .foregroundStyle(.white)
                .frame(width: 60, height: 60)
                .background(Theme.brandGradient, in: Circle())
                .shadow(color: Theme.ember.opacity(0.5), radius: 14, x: 0, y: 8)
        }
        .buttonStyle(.plain)
    }

    // MARK: - Actions

    private func toggleFavorite(_ idea: Idea) {
        withAnimation(.snappy) {
            idea.isFavorite.toggle()
            idea.touch()
        }
    }

    private func delete(_ idea: Idea) {
        withAnimation {
            context.delete(idea)
        }
    }
}

#Preview {
    NavigationStack {
        IdeaListView()
    }
    .environment(AppSettings())
    .modelContainer(PreviewData.container)
}

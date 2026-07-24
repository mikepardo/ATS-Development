import SwiftUI
import SwiftData

/// A conversational workspace where Claude helps develop the idea. The full
/// transcript is persisted per-idea, and Claude is given the idea's title,
/// summary and every thought as context on each turn.
struct BuildWithClaudeView: View {
    @Bindable var idea: Idea
    @Environment(\.modelContext) private var context
    @Environment(AppSettings.self) private var settings

    @State private var input = ""
    @State private var streamingText = ""
    @State private var isStreaming = false
    @State private var errorMessage: String?
    @State private var showingKeyPrompt = false
    @FocusState private var inputFocused: Bool

    private let service = ClaudeService()

    var body: some View {
        VStack(spacing: 0) {
            transcript
            composer
        }
        .background(Theme.groupedBackground.ignoresSafeArea())
        .navigationTitle("Build with Claude")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Menu {
                    Picker("Model", selection: Binding(
                        get: { settings.selectedModel },
                        set: { settings.selectedModel = $0 }
                    )) {
                        ForEach(ClaudeModel.allCases) { model in
                            Text(model.displayName).tag(model)
                        }
                    }
                } label: {
                    Image(systemName: "cpu")
                }
            }
        }
        .alert("Add your API key", isPresented: $showingKeyPrompt) {
            Button("OK", role: .cancel) {}
        } message: {
            Text("To build with Claude, add your Anthropic API key in Settings.")
        }
    }

    // MARK: - Transcript

    private var transcript: some View {
        ScrollViewReader { proxy in
            ScrollView {
                LazyVStack(alignment: .leading, spacing: Theme.Spacing.m) {
                    if idea.sortedMessages.isEmpty && !isStreaming {
                        introCard
                        suggestionChips
                    }

                    ForEach(idea.sortedMessages) { message in
                        MessageBubble(role: message.role, text: message.content)
                            .id(message.id)
                    }

                    if isStreaming {
                        MessageBubble(role: .assistant, text: streamingText, isStreaming: true)
                            .id("streaming")
                    }

                    if let errorMessage {
                        errorBanner(errorMessage)
                    }
                }
                .padding(Theme.Spacing.l)
            }
            .onChange(of: streamingText) { _, _ in
                withAnimation(.easeOut(duration: 0.15)) {
                    proxy.scrollTo("streaming", anchor: .bottom)
                }
            }
            .onChange(of: idea.messages?.count ?? 0) { _, _ in
                if let last = idea.sortedMessages.last {
                    withAnimation { proxy.scrollTo(last.id, anchor: .bottom) }
                }
            }
        }
    }

    private var introCard: some View {
        VStack(alignment: .leading, spacing: Theme.Spacing.m) {
            HStack(spacing: Theme.Spacing.s) {
                Image(systemName: "sparkles")
                    .foregroundStyle(Theme.ember)
                Text("Your build partner")
                    .font(.headline)
            }
            Text("Claude has read “\(idea.title)” and all \(idea.thoughtCount) of your thoughts. Ask for a plan, a name, a pitch, an MVP spec, tech choices, or your next three steps.")
                .font(.subheadline)
                .foregroundStyle(.secondary)
        }
        .padding(Theme.Spacing.l)
        .emberCard()
    }

    private let suggestions = [
        "Draft an MVP plan",
        "Who is this for?",
        "What are the biggest risks?",
        "Suggest a name & tagline",
        "What should I do first?"
    ]

    private var suggestionChips: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: Theme.Spacing.s) {
                ForEach(suggestions, id: \.self) { suggestion in
                    Button {
                        input = suggestion
                        send()
                    } label: {
                        Text(suggestion)
                            .font(.subheadline.weight(.medium))
                            .padding(.horizontal, 14)
                            .padding(.vertical, 9)
                            .background(Theme.cardBackground, in: Capsule())
                            .overlay(Capsule().strokeBorder(Theme.ember.opacity(0.3), lineWidth: 1))
                    }
                    .buttonStyle(.plain)
                    .disabled(isStreaming)
                }
            }
        }
        .scrollClipDisabled()
    }

    private func errorBanner(_ message: String) -> some View {
        HStack(alignment: .top, spacing: Theme.Spacing.s) {
            Image(systemName: "exclamationmark.triangle.fill")
                .foregroundStyle(.orange)
            Text(message)
                .font(.subheadline)
                .foregroundStyle(.secondary)
        }
        .padding(Theme.Spacing.m)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color.orange.opacity(0.12), in: RoundedRectangle(cornerRadius: Theme.Radius.chip, style: .continuous))
    }

    // MARK: - Composer

    private var composer: some View {
        HStack(alignment: .bottom, spacing: Theme.Spacing.s) {
            TextField("Message Claude…", text: $input, axis: .vertical)
                .lineLimit(1...6)
                .focused($inputFocused)
                .padding(.horizontal, Theme.Spacing.m)
                .padding(.vertical, 10)
                .background(Theme.cardBackground, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: 22, style: .continuous).strokeBorder(Color.primary.opacity(0.08), lineWidth: 1))

            Button {
                send()
            } label: {
                Image(systemName: isStreaming ? "stop.circle.fill" : "arrow.up.circle.fill")
                    .font(.system(size: 34))
                    .foregroundStyle(canSend || isStreaming ? Theme.ember : Color.secondary.opacity(0.4))
            }
            .disabled(!canSend && !isStreaming)
        }
        .padding(Theme.Spacing.m)
        .background(.bar)
    }

    private var canSend: Bool {
        !input.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty && !isStreaming
    }

    // MARK: - Sending

    private func send() {
        guard !isStreaming else { return }
        let text = input.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }

        guard settings.hasAPIKey else {
            showingKeyPrompt = true
            return
        }

        // Build the conversation payload from the existing transcript plus the
        // new turn — constructed explicitly so ordering never depends on when
        // SwiftData syncs the inverse relationship.
        let history = idea.sortedMessages.map {
            ClaudeService.Message(role: $0.role, text: $0.content)
        } + [ClaudeService.Message(role: .user, text: text)]

        // Persist the user's message.
        let userMessage = ChatMessage(role: .user, content: text)
        userMessage.idea = idea
        context.insert(userMessage)
        idea.touch()

        input = ""
        inputFocused = false
        errorMessage = nil
        streamingText = ""
        isStreaming = true

        let system = PromptBuilder.systemPrompt(for: idea)
        let model = settings.selectedModel.rawValue

        Task {
            do {
                try await service.stream(
                    system: system,
                    messages: history,
                    model: model,
                    onDelta: { chunk in
                        streamingText += chunk
                    }
                )
                finishStreaming(success: true)
            } catch {
                finishStreaming(success: false, error: error.localizedDescription)
            }
        }
    }

    @MainActor
    private func finishStreaming(success: Bool, error: String? = nil) {
        if success, !streamingText.isEmpty {
            let reply = ChatMessage(role: .assistant, content: streamingText)
            reply.idea = idea
            context.insert(reply)
            idea.touch()
        }
        if let error { errorMessage = error }
        streamingText = ""
        isStreaming = false
    }
}

// MARK: - Message bubble

private struct MessageBubble: View {
    let role: ChatRole
    let text: String
    var isStreaming: Bool = false

    var body: some View {
        HStack {
            if role == .user { Spacer(minLength: 40) }

            VStack(alignment: .leading, spacing: 4) {
                if role == .assistant {
                    HStack(spacing: 5) {
                        Image(systemName: "sparkles")
                            .font(.caption2)
                        Text("Claude")
                            .font(.caption2.weight(.semibold))
                    }
                    .foregroundStyle(Theme.ember)
                }
                Text(text.isEmpty && isStreaming ? "Thinking…" : text)
                    .font(.body)
                    .foregroundStyle(role == .user ? .white : .primary)
                    .textSelection(.enabled)
            }
            .padding(.horizontal, Theme.Spacing.m)
            .padding(.vertical, 10)
            .background {
                if role == .user {
                    RoundedRectangle(cornerRadius: 18, style: .continuous)
                        .fill(Theme.brandGradient)
                } else {
                    RoundedRectangle(cornerRadius: 18, style: .continuous)
                        .fill(Theme.cardBackground)
                }
            }

            if role == .assistant { Spacer(minLength: 40) }
        }
    }
}

#Preview {
    NavigationStack {
        BuildWithClaudeView(idea: PreviewData.sampleIdea)
    }
    .environment(AppSettings())
    .modelContainer(PreviewData.container)
}

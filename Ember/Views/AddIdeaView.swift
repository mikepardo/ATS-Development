import SwiftUI
import SwiftData

/// A sheet for quickly capturing a new idea. Intentionally lightweight — the
/// only required field is a title, so nothing gets in the way of the spark.
struct AddIdeaView: View {
    @Environment(\.modelContext) private var context
    @Environment(\.dismiss) private var dismiss

    @State private var title = ""
    @State private var summary = ""
    @State private var category: IdeaCategory = .invention
    @State private var status: IdeaStatus = .spark
    @FocusState private var titleFocused: Bool

    private var canSave: Bool {
        !title.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    TextField("What's the idea?", text: $title, axis: .vertical)
                        .font(.title3.weight(.semibold))
                        .focused($titleFocused)
                        .lineLimit(1...3)

                    TextField("A one-line summary (optional)", text: $summary, axis: .vertical)
                        .lineLimit(1...4)
                }

                Section("Category") {
                    categoryPicker
                }

                Section("Status") {
                    Picker("Status", selection: $status) {
                        ForEach(IdeaStatus.allCases) { status in
                            Label(status.rawValue, systemImage: status.symbol).tag(status)
                        }
                    }
                    .pickerStyle(.menu)
                }
            }
            .navigationTitle("New Idea")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save") { save() }
                        .fontWeight(.semibold)
                        .disabled(!canSave)
                }
            }
            .onAppear { titleFocused = true }
        }
    }

    private var categoryPicker: some View {
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 100), spacing: 8)], spacing: 8) {
            ForEach(IdeaCategory.allCases) { item in
                Button {
                    withAnimation(.snappy) { category = item }
                } label: {
                    Chip(
                        title: item.rawValue,
                        symbol: item.symbol,
                        tint: item.tint,
                        filled: category == item
                    )
                    .frame(maxWidth: .infinity)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.vertical, 4)
    }

    private func save() {
        let idea = Idea(
            title: title.trimmingCharacters(in: .whitespacesAndNewlines),
            summary: summary.trimmingCharacters(in: .whitespacesAndNewlines),
            category: category,
            status: status
        )
        context.insert(idea)
        dismiss()
    }
}

#Preview {
    AddIdeaView()
        .modelContainer(PreviewData.container)
}

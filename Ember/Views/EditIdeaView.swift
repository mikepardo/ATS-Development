import SwiftUI
import SwiftData

/// Edit an existing idea's title, summary and category. Status is edited
/// inline on the detail screen, so it's omitted here to avoid duplication.
struct EditIdeaView: View {
    @Bindable var idea: Idea
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    TextField("Title", text: $idea.title, axis: .vertical)
                        .font(.headline)
                        .lineLimit(1...3)
                    TextField("Summary", text: $idea.summary, axis: .vertical)
                        .lineLimit(1...5)
                }

                Section("Category") {
                    Picker("Category", selection: $idea.category) {
                        ForEach(IdeaCategory.allCases) { category in
                            Label(category.rawValue, systemImage: category.symbol).tag(category)
                        }
                    }
                    .pickerStyle(.menu)
                }
            }
            .navigationTitle("Edit Idea")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") {
                        idea.touch()
                        dismiss()
                    }
                    .fontWeight(.semibold)
                }
            }
        }
    }
}

#Preview {
    EditIdeaView(idea: PreviewData.sampleIdea)
        .modelContainer(PreviewData.container)
}

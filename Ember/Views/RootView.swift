import SwiftUI
import SwiftData

/// Hosts the primary navigation stack. Kept thin so the ideas list owns the
/// bulk of the home experience.
struct RootView: View {
    var body: some View {
        NavigationStack {
            IdeaListView()
        }
    }
}

#Preview {
    RootView()
        .environment(AppSettings())
        .modelContainer(PreviewData.container)
}

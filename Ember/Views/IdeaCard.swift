import SwiftUI
import SwiftData

/// A single idea rendered as a soft card in the home list.
struct IdeaCard: View {
    let idea: Idea

    var body: some View {
        HStack(spacing: Theme.Spacing.m) {
            // Category glyph on a tinted gradient tile.
            ZStack {
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(Theme.heroGradient(for: idea.category.tint))
                Image(systemName: idea.category.symbol)
                    .font(.title3.weight(.semibold))
                    .foregroundStyle(.white)
            }
            .frame(width: 52, height: 52)
            .shadow(color: idea.category.tint.opacity(0.35), radius: 8, x: 0, y: 4)

            VStack(alignment: .leading, spacing: 6) {
                HStack(spacing: 6) {
                    Text(idea.title)
                        .font(.headline)
                        .foregroundStyle(.primary)
                        .lineLimit(1)
                    if idea.isFavorite {
                        Image(systemName: "star.fill")
                            .font(.caption2)
                            .foregroundStyle(Theme.emberDeep)
                    }
                }

                if !idea.summary.isEmpty {
                    Text(idea.summary)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                        .lineLimit(2)
                }

                HStack(spacing: Theme.Spacing.s) {
                    Chip(title: idea.status.rawValue, symbol: idea.status.symbol, tint: idea.status.tint)
                    if idea.thoughtCount > 0 {
                        Label("\(idea.thoughtCount)", systemImage: "text.bubble")
                            .font(.caption.weight(.medium))
                            .foregroundStyle(.secondary)
                    }
                }
            }

            Spacer(minLength: 0)

            Image(systemName: "chevron.right")
                .font(.footnote.weight(.semibold))
                .foregroundStyle(.tertiary)
        }
        .padding(Theme.Spacing.m)
        .emberCard()
    }
}

#Preview {
    IdeaCard(idea: PreviewData.sampleIdea)
        .padding()
        .modelContainer(PreviewData.container)
}

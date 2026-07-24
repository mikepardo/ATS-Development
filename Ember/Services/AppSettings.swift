import SwiftUI
import Observation

/// Available Claude models the user can pick for the build assistant.
enum ClaudeModel: String, CaseIterable, Identifiable {
    case sonnet = "claude-sonnet-5"
    case opus   = "claude-opus-4-8"
    case haiku  = "claude-haiku-4-5-20251001"

    var id: String { rawValue }

    var displayName: String {
        switch self {
        case .sonnet: return "Claude Sonnet 5"
        case .opus:   return "Claude Opus 4.8"
        case .haiku:  return "Claude Haiku 4.5"
        }
    }

    var blurb: String {
        switch self {
        case .sonnet: return "Balanced speed and depth — a great default."
        case .opus:   return "Deepest reasoning for hard build problems."
        case .haiku:  return "Fastest and lightest for quick brainstorming."
        }
    }
}

/// App-wide settings backed by @AppStorage, plus a live view of whether an
/// API key is present. Injected into the environment so any view can react.
@Observable
final class AppSettings {
    /// Mirrors the Keychain's has-key state so SwiftUI updates when the key
    /// is added or removed.
    var hasAPIKey: Bool = KeychainHelper.hasAPIKey

    var selectedModel: ClaudeModel {
        didSet { UserDefaults.standard.set(selectedModel.rawValue, forKey: Keys.model) }
    }

    private enum Keys {
        static let model = "selectedModel"
    }

    init() {
        let stored = UserDefaults.standard.string(forKey: Keys.model)
        self.selectedModel = ClaudeModel(rawValue: stored ?? "") ?? .sonnet
    }

    func setAPIKey(_ key: String) {
        let trimmed = key.trimmingCharacters(in: .whitespacesAndNewlines)
        KeychainHelper.saveAPIKey(trimmed)
        hasAPIKey = KeychainHelper.hasAPIKey
    }

    func clearAPIKey() {
        KeychainHelper.deleteAPIKey()
        hasAPIKey = false
    }
}

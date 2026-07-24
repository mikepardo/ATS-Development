import SwiftUI

/// Settings: the Anthropic API key (stored in the Keychain), model selection,
/// and a short explainer about how the Claude integration works.
struct SettingsView: View {
    @Environment(AppSettings.self) private var settings

    @State private var keyInput = ""
    @State private var isEditingKey = false
    @State private var showSaved = false

    var body: some View {
        @Bindable var settings = settings

        Form {
            // MARK: API key
            Section {
                if settings.hasAPIKey && !isEditingKey {
                    HStack {
                        Label("API key saved", systemImage: "checkmark.seal.fill")
                            .foregroundStyle(.green)
                        Spacer()
                        Button("Change") {
                            keyInput = ""
                            isEditingKey = true
                        }
                        .font(.subheadline)
                    }
                    Button(role: .destructive) {
                        settings.clearAPIKey()
                    } label: {
                        Label("Remove API key", systemImage: "trash")
                    }
                } else {
                    SecureField("sk-ant-…", text: $keyInput)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .font(.system(.body, design: .monospaced))

                    Button {
                        settings.setAPIKey(keyInput)
                        keyInput = ""
                        isEditingKey = false
                        showSaved = true
                    } label: {
                        Text("Save key")
                            .fontWeight(.semibold)
                    }
                    .disabled(keyInput.trimmingCharacters(in: .whitespaces).isEmpty)
                }
            } header: {
                Text("Anthropic API Key")
            } footer: {
                Text("Ember talks to Claude directly from your device using your own key. It's stored securely in the iOS Keychain and never leaves your phone except to call Anthropic. Get a key at console.anthropic.com.")
            }

            // MARK: Model
            Section {
                Picker("Model", selection: $settings.selectedModel) {
                    ForEach(ClaudeModel.allCases) { model in
                        Text(model.displayName).tag(model)
                    }
                }
                Text(settings.selectedModel.blurb)
                    .font(.caption)
                    .foregroundStyle(.secondary)
            } header: {
                Text("Claude Model")
            }

            // MARK: About
            Section {
                LabeledContent("Ideas live", value: "On this device")
                LabeledContent("Built with", value: "SwiftUI + SwiftData")
            } header: {
                Text("About")
            } footer: {
                Text("Your ideas and thoughts are stored privately on your device.")
            }
        }
        .navigationTitle("Settings")
        .navigationBarTitleDisplayMode(.inline)
        .alert("Key saved", isPresented: $showSaved) {
            Button("Great", role: .cancel) {}
        }
    }
}

#Preview {
    NavigationStack {
        SettingsView()
    }
    .environment(AppSettings())
}

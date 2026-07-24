import Foundation

/// A minimal streaming client for the Anthropic Messages API.
///
/// The app calls Claude directly from the device using the user's own API
/// key, so there is no backend to run or trust. Responses are streamed via
/// Server-Sent Events for a live, typewriter-style experience.
struct ClaudeService {

    struct Message {
        let role: ChatRole
        let text: String
    }

    enum ClaudeError: LocalizedError {
        case missingKey
        case http(status: Int, body: String)
        case network(String)

        var errorDescription: String? {
            switch self {
            case .missingKey:
                return "No API key found. Add your Anthropic API key in Settings to build with Claude."
            case .http(let status, let body):
                if status == 401 {
                    return "Your API key was rejected (401). Double-check it in Settings."
                }
                if status == 429 {
                    return "Rate limited by Anthropic (429). Please wait a moment and try again."
                }
                return "Claude returned an error (\(status)). \(Self.shortReason(from: body))"
            case .network(let message):
                return "Network problem: \(message)"
            }
        }

        private static func shortReason(from body: String) -> String {
            guard let data = body.data(using: .utf8),
                  let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
                  let error = json["error"] as? [String: Any],
                  let message = error["message"] as? String
            else { return "" }
            return message
        }
    }

    private let endpoint = URL(string: "https://api.anthropic.com/v1/messages")!

    /// Streams a completion from Claude.
    ///
    /// - Parameters:
    ///   - system: The system prompt shaping Claude's behaviour.
    ///   - messages: The full conversation so far (oldest first).
    ///   - model: The model identifier to call.
    ///   - onDelta: Invoked on the main actor for each new chunk of text.
    @MainActor
    func stream(
        system: String,
        messages: [Message],
        model: String,
        onDelta: @MainActor (String) -> Void
    ) async throws {
        guard let apiKey = KeychainHelper.loadAPIKey() else {
            throw ClaudeError.missingKey
        }

        var request = URLRequest(url: endpoint)
        request.httpMethod = "POST"
        request.timeoutInterval = 120
        request.setValue(apiKey, forHTTPHeaderField: "x-api-key")
        request.setValue("2023-06-01", forHTTPHeaderField: "anthropic-version")
        request.setValue("application/json", forHTTPHeaderField: "content-type")

        let payload: [String: Any] = [
            "model": model,
            "max_tokens": 2048,
            "stream": true,
            "system": system,
            "messages": messages.map { ["role": $0.role.rawValue, "content": $0.text] }
        ]
        request.httpBody = try JSONSerialization.data(withJSONObject: payload)

        do {
            let (bytes, response) = try await URLSession.shared.bytes(for: request)

            guard let http = response as? HTTPURLResponse else {
                throw ClaudeError.network("Invalid response from server.")
            }

            // On a non-2xx status the body is a normal JSON error, not a stream.
            guard (200..<300).contains(http.statusCode) else {
                var body = ""
                for try await line in bytes.lines { body += line }
                throw ClaudeError.http(status: http.statusCode, body: body)
            }

            // Parse the SSE stream line by line. We only care about text deltas.
            for try await line in bytes.lines {
                guard line.hasPrefix("data:") else { continue }
                let json = line.dropFirst(5).trimmingCharacters(in: .whitespaces)
                guard !json.isEmpty, json != "[DONE]",
                      let data = json.data(using: .utf8),
                      let event = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
                else { continue }

                let type = event["type"] as? String

                if type == "content_block_delta",
                   let delta = event["delta"] as? [String: Any],
                   let text = delta["text"] as? String {
                    onDelta(text)
                } else if type == "error",
                          let error = event["error"] as? [String: Any],
                          let message = error["message"] as? String {
                    throw ClaudeError.network(message)
                }
            }
        } catch let error as ClaudeError {
            throw error
        } catch {
            throw ClaudeError.network(error.localizedDescription)
        }
    }
}

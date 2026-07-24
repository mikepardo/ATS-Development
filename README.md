# Ember 🔥

**Capture every spark. Build the ones worth keeping.**

Ember is a beautiful, native iPhone app for people who have more ideas than
time — inventions, business ideas, apps, products, anything. Save each idea,
pile up your thoughts about it over time, and when you're ready, sit down with
**Claude** to turn it into a plan, a spec, or an MVP.

---

## What it does

- **📝 Capture ideas fast** — a floating button and a one-field composer mean an
  idea never slips away. Tag it with a category (Invention, Business, Product,
  App, Content, Personal…) and a lifecycle status (Spark → Exploring → Building
  → Shipped).
- **💭 Collect thoughts** — every idea has its own running list of notes. Jot
  down risks, features, names, and half-formed reflections as they come.
- **✨ Build with Claude** — open any idea and start a conversation. Claude is
  handed the idea's title, summary, and **all** of your thoughts as context, so
  it acts like an informed co-founder: MVP plans, target customers, risks,
  names, tech stacks, next steps, even code. The full transcript is saved per
  idea, so you can pick the collaboration back up anytime.
- **⭐️ Stay organized** — search, filter by category, and star favorites. Ideas
  are sorted so the freshest, most active ones rise to the top.
- **🔒 Private by default** — every idea and thought lives on your device via
  SwiftData. Claude is called **directly from your phone** using your own
  Anthropic API key, stored securely in the iOS Keychain.

---

## Getting started

### Requirements
- **Xcode 16** or later (uses Xcode's synchronized file groups)
- **iOS 17** or later on your iPhone or the Simulator

### Run it
1. Open `Ember.xcodeproj` in Xcode.
2. Select the **Ember** scheme and an iPhone simulator (or your device).
3. Press **⌘R**.

> Running on a physical iPhone? Select the Ember target → **Signing &
> Capabilities** → choose your personal Apple ID team. No paid developer
> account needed for on-device testing.

### Turn on "Build with Claude"
1. Get an API key from **console.anthropic.com**.
2. In the app, tap the **gear icon** → paste your key under *Anthropic API Key*.
3. Open any idea → **Build with Claude** → start chatting.

The key is stored in the Keychain and only ever leaves your device to talk to
Anthropic. You can also pick which model to use (Sonnet 5 by default; Opus 4.8
for the hardest problems; Haiku 4.5 for speed).

---

## Architecture

Pure SwiftUI, no third-party dependencies.

```
Ember/
├── EmberApp.swift            App entry + SwiftData container
├── Models/                   SwiftData @Model types
│   ├── Idea.swift            An idea, with its thoughts & chat transcript
│   ├── Thought.swift         A note attached to an idea
│   ├── ChatMessage.swift     One turn in a Build-with-Claude session
│   └── Enums.swift           Category / Status / Role (colors + symbols)
├── Design/                   Theme tokens, reusable components, preview data
├── Services/
│   ├── ClaudeService.swift   Streaming Anthropic Messages API client (SSE)
│   ├── PromptBuilder.swift   Builds the system prompt from an idea's context
│   ├── KeychainHelper.swift  Secure API-key storage
│   └── AppSettings.swift     Model choice + key-presence state
├── Views/                    Home list, detail, add/edit, chat, settings
└── Assets.xcassets           App icon + accent color
```

- **Persistence:** SwiftData (`Idea` ⇒ `Thought` / `ChatMessage`, cascade delete).
- **AI:** Anthropic Messages API with Server-Sent-Event streaming for a live,
  typewriter-style reply.
- **State:** `@Observable` app settings injected through the environment.

---

## A note on privacy

Ember has no backend and no analytics. Your ideas, thoughts, and conversations
never leave your device except for the Claude API calls you explicitly start,
which go straight to Anthropic with your own key.

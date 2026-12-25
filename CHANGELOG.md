# Changelog

All notable changes to Quixote are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.5.4] - 2026-12-25

### Changed

- Rebranded the interface, texts and translations to Quixote.
- Update checks and help links now point to the Quixote repository.
- Licensed under the GNU AGPL v3.0; the original MIT notice is kept in LICENSE-THIRD-PARTY.
- New Quixote logo, favicons and splash screens.
- Community sharing now points to plazagora.com, and shared data is sent only to that site. In the original code it was enabled by default and sent full conversations, models, prompts, tools and feedback to a third-party website.
- Docker, Kubernetes, documentation, contact addresses and test data no longer point to third-party servers.
- Runs on current tools: Node.js 26 and Python 3.13 (dependencies updated where needed).
- Interface fully translated into Spanish, and Spanish is now the default language.
- New colour palette: warm neutral browns and terracotta accents that match the Quixote artwork; no pure black.
- The welcome screen is shown to every visitor who is not signed in; the sign-in form is a card in brand tones.
- New chats greet the user by name, with the model name next to the greeting.
- The Ollama connection is disabled by default; models are served through an OpenAI-compatible server (llama.cpp).

### Fixed

- The default language now applies on the first visit instead of being overridden by the browser language.
- The splash logo is no longer colour-inverted in dark mode.
- Section labels in the "What's New" window are translated.

### Removed

- Upstream social links, badges and author credits from the About panel.
- The remote lookup of custom names and logos on a third-party server.

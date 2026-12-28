# Quixote

Quixote is a self-hosted web interface for chatting with AI models.
It is designed to run fully on your own server, with the models served locally.

> **Status:** early development. Not ready for production use yet.

## Features

- Chat with local models through any OpenAI-compatible server (for example llama.cpp).
- User accounts with roles (admin, user, pending).
- Document upload and retrieval (RAG), web search, voice input and output.
- Interface translated into many languages.

## Running from source

Requirements: Node.js 26, Python 3.13, and an OpenAI-compatible model server (for example llama.cpp).

```bash
# Frontend (exact versions from package-lock.json, without running package install scripts)
npm ci --ignore-scripts
npm run build

# Backend
cd backend
pip install -r requirements.txt
bash start.sh
```

Then open `http://localhost:8080`. The first account created becomes the administrator.

## Privacy

Quixote does not send your data to third parties.

- The code Quixote is based on had community sharing **enabled by default**. Pressing "Share" sent the **full conversation**, together with the models used, to a third-party website. The same applied to models, prompts, tools, functions and feedback.
- In Quixote, all sharing goes **only to plazagora.com**, and the shared data is sent to that site alone, never to any other origin.
- Update checks and help links point only to this repository. The remote lookup of names and logos on a third-party server was removed.

## License

Quixote is free software, licensed under the **GNU Affero General Public License v3.0** (see [LICENSE](LICENSE)).
If you run a modified version of Quixote on a server, the AGPL requires you to offer its source code to the users of that server.

Quixote includes code originally released under the MIT License. That licence and its copyright notice are kept in [LICENSE-THIRD-PARTY](LICENSE-THIRD-PARTY), as the MIT License requires.

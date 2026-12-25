# Quixote

Quixote is a self-hosted web interface for chatting with AI models.
It is designed to run fully on your own server, with the models served locally.

> **Status:** early development. Not ready for production use yet.

## Features

- Chat with local models through Ollama or any OpenAI-compatible server (for example llama.cpp).
- User accounts with roles (admin, user, pending).
- Document upload and retrieval (RAG), web search, voice input and output.
- Interface translated into many languages.

## Running from source

Requirements: Node.js 20+, Python 3.11, and a model server (Ollama or an OpenAI-compatible endpoint).

```bash
# Frontend
npm install
npm run build

# Backend
cd backend
pip install -r requirements.txt
bash start.sh
```

Then open `http://localhost:8080`. The first account created becomes the administrator.

## License

Quixote is free software, licensed under the **GNU Affero General Public License v3.0** (see [LICENSE](LICENSE)).
If you run a modified version of Quixote on a server, the AGPL requires you to offer its source code to the users of that server.

Quixote includes code originally released under the MIT License. That licence and its copyright notice are kept in [LICENSE-THIRD-PARTY](LICENSE-THIRD-PARTY), as the MIT License requires.

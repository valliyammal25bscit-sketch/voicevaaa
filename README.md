# Voicevaaa (VoiceVA)

A modular voice assistant project built with Node.js.

## Project Structure

```text
voicevaaa/
├── config/          # Environment and application configuration
├── docs/            # Architecture and usage documentation
├── src/
│   ├── audio/       # Audio capture, playback, and VAD modules
│   ├── commands/    # Voice command handlers and registry
│   ├── core/        # Core assistant pipeline and state machine
│   ├── utils/       # Shared logging and helper utilities
│   └── index.js     # Application entry point
├── tests/           # Unit and integration tests
├── .env.example     # Environment variable template
├── .gitignore       # Git ignore rules
└── package.json     # Package configuration and scripts
```

## Getting Started

```bash
cp .env.example .env
npm run dev
npm test
```

## Prompts Log

1. **Prompt 1 - Project Initialization:** Create the voiceva project with the required folder structure, package configuration, dependencies, and development environment.
2. **Prompt 2 - Login and Registration:** Create a modern and responsive Voicevaaa login and signup system with username, password, confirm password, logout, and automatic navigation to the home dashboard after successful login.

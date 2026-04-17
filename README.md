# Codex Voice Assistant

Local Electron desktop assistant for voice-driven coding workflows.

The long-term goal is a continuous loop:

1. listen for a spoken command
2. convert speech to text
3. turn the command into a Codex task or local action
4. monitor execution
5. speak the result back to the user
6. return to the listening state

## Status

This repository is in an early bootstrap stage.

What exists today:

- Electron Forge + TypeScript setup
- minimal `main`, `preload`, and `renderer` entry files
- repository documentation that defines the intended direction

What is not implemented yet:

- voice input/output flow
- command interpretation
- Codex task execution flow
- runtime orchestration

## Repository goals

- local-first desktop experience
- explicit, understandable service flow
- replaceable adapters for speech and Codex integration
- human-controlled development rather than autonomous generation

## Getting started

### Requirements

- Node.js 20+ recommended
- npm

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm start
```

### Lint

```bash
npm run lint
```

### Package the app

```bash
npm run package
```

### Build distributables

```bash
npm run make
```

## Project structure

Current bootstrap files:

- `src/index.ts`
- `src/preload.ts`
- `src/renderer.ts`
- `src/index.html`
- `src/index.css`

Target structure and boundaries are documented in [docs/architecture.md](docs/architecture.md).

## Contributing

This repository is intentionally human-led.

When contributing:

- keep changes small and reviewable
- preserve explicit control over core orchestration logic
- avoid redesigning architecture without discussion
- prefer clear, boring code over clever abstractions
- update docs when boundaries or workflow expectations change

For collaboration and implementation guidance:

- [docs/architecture.md](docs/architecture.md)
- [docs/workflow.md](docs/workflow.md)
- [docs/ai-assistant.md](docs/ai-assistant.md)

## Documentation map

- `README.md`: project overview, setup, and contribution entrypoint
- [docs/architecture.md](docs/architecture.md): system boundaries and technical flow
- [docs/workflow.md](docs/workflow.md): implementation process and collaboration pattern
- `AGENTS.md`: root entrypoint for AI agents
- [docs/ai-assistant.md](docs/ai-assistant.md): detailed AI collaboration rules

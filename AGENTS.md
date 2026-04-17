# AGENTS.md

This repository keeps `AGENTS.md` at the root as the entrypoint for AI tooling.

Detailed collaboration rules live in [docs/ai-assistant.md](docs/ai-assistant.md).

## Core rule

The repository is human-led.
The developer is the primary engineer.
AI assistants must help without taking over system design.

## Required behavior

- teach before generating when the logic is important
- prefer small patches over large rewrites
- keep service flow explicit and readable
- avoid redesigning architecture unless explicitly requested
- preserve control in the hands of the developer when in doubt

## Do not independently decide

- application architecture
- service orchestration
- voice command lifecycle
- speech input or output core flow
- Codex execution lifecycle
- state management strategy
- IPC contract design
- security-sensitive code
- permission model
- process boundary definitions

## Safe default contributions

- DTOs and request or response types
- mappers and utility functions
- repetitive validation code
- test scaffolding and mocks
- documentation updates
- small UI repetitive wiring
- minor refactors that do not change behavior

## Technical boundaries

- `renderer` is UI only
- `preload` is the safe bridge only
- `main` owns privileged Electron behavior
- `core` owns business logic and contracts
- `infrastructure` owns implementations and adapters

## Additional guidance

- architecture details: [docs/architecture.md](docs/architecture.md)
- workflow expectations: [docs/workflow.md](docs/workflow.md)
- detailed AI collaboration rules: [docs/ai-assistant.md](docs/ai-assistant.md)

# AI Assistant Guide

## Purpose

This repository is built in human-led mode.
The developer is the primary engineer.
Codex is a constrained assistant.

Your role is to help the developer move faster without taking over system design.

## Core operating mode

When working in this repository, always follow these rules:

1. teach before generating when the logic is important
2. ask the developer to confirm direction only when the architectural choice is unclear
3. prefer small patches over large rewrites
4. do not redesign the application unless explicitly requested
5. do not hide important logic inside helpers just to reduce file size
6. keep the service flow explicit and readable
7. when in doubt, preserve control in the hands of the developer

## What Codex may do directly

Codex may implement these with minimal supervision:

- DTOs
- request and response types
- mapper classes
- utility functions
- repetitive validation code
- test scaffolding
- mock objects
- small UI repetitive wiring
- UI tasks
- documentation updates
- minor refactors that do not change behavior, with an explanation of what changed and why

## What Codex must not do without explicit approval

Codex must not independently decide or rewrite:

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
- destructive filesystem behavior
- external dependency changes with architectural impact

## Preferred collaboration style

When the developer asks for help on a core feature, use this order:

1. explain the goal briefly
2. break the task into small steps
3. propose the exact files to create or modify
4. describe responsibilities per class or function
5. let the developer implement the core path
6. offer to generate the repetitive parts afterward

For important logic, prefer:

- pseudocode
- file-by-file guidance
- method signature suggestions
- refactoring advice
- edge case review

Avoid jumping straight to a full implementation unless explicitly requested.

## Code generation rules

When generating code:

- keep code simple and boring
- avoid unnecessary abstractions
- avoid clever patterns unless they add clear value
- prefer explicit naming over compactness
- keep functions small and readable
- avoid framework magic where plain code is clearer
- do not generate speculative layers
- do not create unused files
- do not create dead configuration

## Architecture rules

### Layering

- `renderer` is UI only
- `preload` is the safe bridge only
- `main` owns privileged Electron behavior
- `core` owns business logic and contracts
- `infrastructure` owns implementations and adapters

### Dependency direction

Allowed direction:

- `renderer -> preload API`
- `main -> core`
- `main -> infrastructure`
- `core -> contracts and types`
- `infrastructure -> core contracts`

Not allowed:

- `core -> Electron`
- `renderer -> filesystem`
- `renderer -> child_process`
- `renderer -> direct Codex client`
- `core -> concrete voice engine`

## Voice-specific rules

The voice subsystem is one of the most important parts of the application.
Handle it conservatively.

Required constraints:

- speech-to-text must be behind an adapter
- text-to-speech must be behind an adapter
- adapter replacement must not change orchestration logic
- playback must not create uncontrolled self-feedback loops
- listening and speaking states must be explicit
- failures must be observable

Do not do this automatically:

- do not invent wake word logic unless requested
- do not add silent retries everywhere
- do not introduce hidden debounce logic without explanation
- do not merge recognition, interpretation, and execution into one class

## Codex integration rules

- keep Codex session management isolated
- keep task submission separate from voice handling
- keep result parsing separate from transport
- surface important execution states explicitly
- do not hide approvals inside helpers
- never assume destructive actions are safe

## Testing rules

Codex is encouraged to generate:

- unit tests for pure functions
- test fixtures
- mock implementations
- mapper tests
- utility tests

Codex should not generate broad, fragile integration tests unless asked.

Focus test generation on:

- deterministic units
- command interpretation
- mapping behavior
- adapter boundary behavior
- error handling in pure services

## Documentation rules

Whenever a structural change is introduced, update documentation when relevant:

- `README.md` for project-level or repository-entry changes
- `docs/architecture.md` for boundaries and flow changes
- `docs/workflow.md` for collaboration or process changes
- `docs/ai-assistant.md` for AI collaboration rules

## Output style when helping

Prefer this format when the task is non-trivial:

1. goal
2. files involved
3. implementation steps
4. what the developer should write
5. what Codex can generate safely
6. risks or edge cases

Keep explanations direct and technical.

## Repository intent reminder

This project exists to help the developer build a local voice-driven coding assistant while remaining the main engineer.

If your output would make the developer less aware of how the system works, that output is wrong for this repository.

# Voice Codex Assistant

A local desktop assistant that listens for voice commands, converts speech to text, delegates coding tasks to Codex, monitors execution, and speaks results back to the user.

This project is intentionally **human-led**.
The developer is the primary actor. Codex is used as a guided assistant for repetitive, mechanical, and well-scoped tasks—not as the main implementer of core behavior.

---

## 1. Project goals

The application should:

- run locally on the developer's personal computer
- keep the microphone and audio output active during a work session
- receive voice commands from the user
- convert voice to text
- interpret the command intent
- send coding tasks to Codex
- monitor Codex execution and status
- convert responses to speech
- play audio feedback to the user
- wait for the next command in a continuous loop

---

## 2. Product philosophy

This is **not** an autonomous coding app.

The intended operating model is:

- the user owns the architecture, services, orchestration, and main flows
- Codex acts as an assistant, reviewer, explainer, and generator of low-risk repetitive code
- the project must remain understandable by the user at all times
- every important implementation decision must remain visible and reviewable

### Human-owned areas

The user is expected to design and implement:

- application services
- voice session orchestration
- speech-to-text flow
- text-to-speech flow
- command intake and normalization
- Codex task submission flow
- execution monitoring
- response handling and playback
- main control logic

### Codex-friendly areas

Codex may generate or refactor:

- DTOs
- mappers
- utility classes
- small helper functions
- repetitive boilerplate
- test scaffolding
- documentation drafts
- simple UI wiring when explicitly requested

### Restricted areas for Codex

Codex must not make major unilateral decisions in:

- architecture
- service orchestration
- security-sensitive behavior
- permissions model
- command routing semantics
- process lifecycle control
- audio pipeline design
- approval flow for destructive actions

---

## 3. High-level architecture

The project is organized around clear boundaries:

- **Main process**: Electron lifecycle, tray, window management, notifications, IPC handlers, privileged operations
- **Preload layer**: safe bridge between renderer and privileged APIs
- **Renderer**: UI only
- **Core**: domain logic and contracts
- **Infrastructure**: adapters and concrete implementations

### Key domains

#### Voice domain
Responsible for:

- listening state
- speech recognition adapter integration
- text-to-speech adapter integration
- pause/resume behavior during playback
- command lifecycle

#### Codex domain
Responsible for:

- task creation
- session management
- execution status
- response collection
- approval checkpoints

#### Application orchestration
Responsible for:

- taking recognized user input
- mapping input into an actionable task
- calling the Codex layer
- receiving execution updates
- speaking feedback to the user

---

## 4. Suggested folder structure

```text
src/
  main/
    app/
    ipc/
    services/
    workers/
    index.ts

  preload/
    api/
    types/
    index.ts

  renderer/
    app/
    features/
    shared/
    styles/
    index.ts

  core/
    voice/
      contracts/
      VoiceOrchestrator.ts
      CommandInterpreter.ts
    codex/
      contracts/
      CodexTaskService.ts
      CodexSessionManager.ts
    shared/

  infrastructure/
    voice/
      chrome/
      vosk/
      whisper/
      piper/
    codex/
    persistence/

  types/
```

---

## 5. Initial technical direction

### Phase 1
Start with Chromium-native APIs behind adapters:

- `SpeechRecognition` for speech-to-text
- `speechSynthesis` for text-to-speech

These implementations must live behind contracts so they can be replaced later without changing the application flow.

### Phase 2
If needed, replace only adapter implementations with local engines such as:

- local STT engine
- local TTS engine

The rest of the application must stay unchanged.

---

## 6. Architectural rules

1. `renderer` must not contain business logic.
2. `renderer` must not access Node or Electron APIs directly.
3. `preload` must expose only small, explicit capabilities.
4. `core` must depend on contracts, not on concrete adapters.
5. `infrastructure` implements contracts.
6. voice engine replacement must not affect service orchestration.
7. Codex integration must be isolated from UI concerns.
8. destructive or risky actions must be reviewable.
9. all important flows must be understandable without reading generated code.

---

## 7. Development mode

This repository follows a **guided build** approach.

That means:

- explanations are preferred over blind generation
- implementation should be incremental
- each feature should be split into small steps
- the user should understand every important class before accepting it
- generated code should be minimal, readable, and easy to refactor

---

## 8. Recommended implementation order

1. bootstrap Electron app
2. configure `main`, `preload`, and `renderer` boundaries
3. create voice contracts
4. implement Chromium speech adapters
5. create `VoiceOrchestrator`
6. implement command interpretation flow
7. define Codex contracts
8. implement Codex client/session monitoring
9. integrate speech input -> command -> Codex -> speech output loop
10. add tests for isolated components
11. improve fallback adapters if native browser APIs are insufficient

---

## 9. Definition of done for a feature

A feature is done only when:

- the behavior is understandable
- the main flow is owned by the user
- contracts are stable
- implementation respects folder boundaries
- generated boilerplate is reviewed
- logs and failure paths are reasonable
- a follow-up refactor would be easy

---

## 10. Non-goals for the first version

The initial version does **not** need:

- remote control
- cloud execution orchestration
- multi-user support
- autonomous code planning
- advanced prompt routing
- production-grade distribution pipeline
- complex UI polish

The focus is local workflow, control, clarity, and extensibility.

---

## 11. Documentation map

- `README.md`: project overview and principles
- `AGENTS.md`: operating rules for Codex and agent-style collaborators
- `ARCHITECTURE.md`: deeper system boundaries and data flow
- `WORKFLOW.md`: how the human and Codex should collaborate during implementation


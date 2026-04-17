# ARCHITECTURE.md

## 1. Intent

This document defines the technical boundaries of the project.
Its purpose is to reduce architectural drift, especially when using AI-assisted development.

The system must remain:

- local-first
- modular
- understandable
- replaceable at the adapter level
- human-controlled in its main logic

---

## 2. System overview

The application is a local Electron desktop assistant that supports a continuous interaction loop:

1. user speaks
2. audio is captured
3. speech is converted to text
4. text is interpreted as a command
5. command is turned into a Codex task or local action
6. Codex execution is monitored
7. result is converted to speech
8. audio is played back
9. system returns to waiting state

---

## 3. Main containers

### A. Electron main process

Responsibilities:

- app lifecycle
- window lifecycle
- tray
- native notifications
- global shortcuts
- IPC handlers
- privileged operations
- spawning utility/worker processes when needed

Must not contain:

- UI logic
- detailed domain rules
- concrete voice workflow rules beyond lifecycle support

### B. Preload layer

Responsibilities:

- expose minimal APIs to renderer through a safe bridge
- map IPC methods/events into a UI-consumable surface

Must not contain:

- business logic
- heavy orchestration
- hidden side effects

### C. Renderer

Responsibilities:

- user interface
- status display
- settings display
- manual controls

Must not contain:

- filesystem access
- child process control
- direct Electron privileged calls
- direct voice engine logic
- direct Codex transport logic

### D. Core domain

Responsibilities:

- contracts
- orchestration rules
- state transitions
- command interpretation
- Codex task flow definitions

Must not depend on:

- Electron
- browser-specific globals
- concrete STT/TTS implementations

### E. Infrastructure

Responsibilities:

- concrete speech adapters
- concrete Codex client transport
- persistence
- external process wrappers

Implements the contracts defined in `core`.

---

## 4. Key subsystems

## 4.1 Voice subsystem

### Components

- `SpeechToTextAdapter`
- `TextToSpeechAdapter`
- `VoiceOrchestrator`
- `CommandInterpreter`
- optional wake-word coordinator later

### Flow

1. start listening
2. receive transcript events
3. normalize transcript
4. classify or route command
5. pause listening before speaking
6. speak response
7. resume listening

### Important rules

- STT and TTS are replaceable implementations
- speaking/listening state must be explicit
- feedback loop control is mandatory
- transcript handling and command interpretation must be separate concerns

---

## 4.2 Codex subsystem

### Components

- `CodexClient` contract
- `CodexTaskService`
- `CodexSessionManager`
- transport adapter implementation

### Flow

1. receive normalized command
2. map to task request
3. create or reuse session
4. submit task
5. observe execution states
6. produce user-facing summary
7. return structured result

### Important rules

- transport logic must be isolated
- execution state must be explicit
- session logic must not leak into UI
- approval checkpoints must remain visible

---

## 4.3 Application orchestration subsystem

### Components

- `AssistantApplicationService`
- `VoiceOrchestrator`
- `CodexTaskService`
- result summarization service

### Flow

1. final transcript received
2. command interpreted
3. task routed
4. task executed or delegated
5. result summarized
6. response spoken

This is one of the most important layers and should remain primarily human-authored.

---

## 5. Adapter strategy

The project starts with Chromium-native implementations behind interfaces.

### Initial adapters

- `ChromeSpeechRecognitionAdapter`
- `ChromeSpeechSynthesisAdapter`

### Future replacement candidates

- local STT adapter
- local TTS adapter

### Non-negotiable rule

Changing adapters must not require changing:

- command routing
- orchestration logic
- service flow
- UI contracts

---

## 6. Suggested core contracts

### Speech-to-text

```ts
export interface SpeechToTextAdapter {
  start(): Promise<void>;
  stop(): Promise<void>;
  onFinalTranscript(callback: (text: string) => void): void;
  onError(callback: (error: Error) => void): void;
}
```

### Text-to-speech

```ts
export interface TextToSpeechAdapter {
  speak(text: string): Promise<void>;
  stop(): Promise<void>;
}
```

### Codex client

```ts
export interface CodexClient {
  submitTask(input: CodexTaskInput): Promise<CodexTaskHandle>;
  getStatus(taskId: string): Promise<CodexTaskStatus>;
  getResult(taskId: string): Promise<CodexTaskResult>;
}
```

These are examples. Keep the final contracts explicit and small.

---

## 7. State model

The system should always have a visible runtime state.

Suggested assistant states:

- `idle`
- `listening`
- `processing_transcript`
- `submitting_task`
- `waiting_for_codex`
- `speaking`
- `error`

Voice-specific state and Codex-specific state may also be split if that improves clarity.

---

## 8. Error handling principles

- adapter errors must not silently disappear
- voice errors must be observable in logs and UI
- task submission failures must be explicit
- recovery must be conservative
- fallback logic must be intentional, not accidental

---

## 9. Logging principles

Log important lifecycle transitions only.

Useful examples:

- microphone listening started
- transcript received
- command interpreted
- Codex task submitted
- Codex task completed
- TTS playback started
- TTS playback completed
- adapter error

Avoid noisy logs for every tiny event unless debugging.

---

## 10. Security and control principles

Even for a local-first tool:

- keep privileged logic in `main`
- expose only minimal preload API
- do not let renderer run privileged commands directly
- keep approvals visible for risky behavior
- avoid hidden automatic destructive actions

---

## 11. Design principles for future growth

Future additions should preserve:

- replaceable adapters
- stable orchestration flow
- explicit service boundaries
- low coupling between UI and execution logic
- human comprehension over abstraction density

---

## 12. Architectural decision guidance

When making a design choice, prefer the option that:

1. keeps the main flow explicit
2. makes replacement easier
3. reduces framework-specific coupling
4. improves readability
5. keeps the human developer in control


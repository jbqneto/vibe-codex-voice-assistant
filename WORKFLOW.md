# WORKFLOW.md

## 1. Purpose

This document defines how development should happen in this repository.
It exists to keep the project in **guided mode**, where the developer stays in control and Codex acts as an assistant.

---

## 2. Default working model

The default pattern for a feature is:

1. define the goal
2. define the files involved
3. define the class responsibilities
4. implement the main logic manually
5. use Codex for repetitive or mechanical code
6. review generated output
7. refactor for clarity if needed
8. add tests for deterministic parts

---

## 3. Human-first responsibilities

The developer should normally write:

- service orchestration
- application flow
- IPC design
- voice command handling flow
- task submission flow
- execution monitoring flow
- error strategy
- core state transitions
- architecture-level refactors

Codex should support these tasks by:

- explaining trade-offs
- proposing class shapes
- suggesting method signatures
- reviewing code
- identifying risks

---

## 4. Codex-assisted responsibilities

Codex is a good fit for:

- DTO generation
- mapper creation
- repetitive test setup
- utility extraction
- type refinement
- low-risk boilerplate
- repetitive UI plumbing
- documentation polish

---

## 5. Feature workflow template

Use this format when starting a feature.

### Feature brief

- **Goal:** what should work
- **Why:** why the feature matters
- **Entry point:** where the user/system starts this behavior
- **Output:** what the final observable result is
- **Files:** what files are expected to change
- **Risks:** what can go wrong
- **What I will write:** core logic owned by the developer
- **What Codex can write:** repetitive support code

---

## 6. Example of the preferred collaboration style

For a new feature, prefer asking Codex for:

- a step-by-step plan
- a proposed file list
- method signatures
- pseudocode
- a review of your draft implementation
- generation of tests or repetitive support code after the core logic is written

Example pattern:

1. "Help me design the `VoiceOrchestrator` responsibilities"
2. "Review this service skeleton"
3. "Generate tests for these scenarios"
4. "Generate DTOs and mappers for this flow"

Avoid starting with:

- "Implement the whole feature end-to-end"

unless the feature is truly mechanical and low-risk.

---

## 7. Patch size guidance

Prefer small changes.

A good patch usually:

- changes a small number of files
- has one clear purpose
- is easy to review
- is easy to revert

Avoid giant multi-concern patches unless doing a deliberate structural migration.

---

## 8. Review checklist before accepting generated code

Before accepting Codex output, verify:

- does the code preserve the intended architecture?
- is the naming clear?
- is the flow explicit?
- did it introduce hidden coupling?
- did it add unnecessary abstraction?
- did it move important logic away from the user-owned layer?
- would this still make sense in two weeks?

If the answer is no, simplify.

---

## 9. Testing strategy

Use Codex mainly to speed up tests for:

- pure functions
- command interpretation
- mapper logic
- data transformation
- state transition helpers
- contract-level behavior

Keep manual attention on:

- integration points
- lifecycle behavior
- voice loop edge cases
- concurrency or timing-sensitive flows

---

## 10. Documentation update policy

Update docs whenever one of these changes:

- architectural boundaries
- folder responsibilities
- collaboration rules
- project goals
- important runtime flow

### File responsibility summary

- `README.md`: project overview and direction
- `AGENTS.md`: rules for Codex/AI collaborators
- `ARCHITECTURE.md`: system boundaries and technical flow
- `WORKFLOW.md`: how implementation work should be performed

---

## 11. Golden rule

If a change makes the project faster to generate but harder to understand, reject it.

This repository optimizes for:

- control
- learning
- clarity
- sustainable iteration

not for blind speed.


# XIL 0.1 agent handoff

## Purpose

You are taking over an early-stage desktop app. First perform a careful product, architecture, security, and code-quality review. Do not rush into features. XIL is intended to be a real local-first writing product, not a throwaway demo.

## Product

**XIL** is a local-first AI writing companion, primarily for fiction writers.

Core promise: **XIL hypercharges writers; it does not replace them.**

It is an Obsidian-like local workspace for manuscripts, chapters, characters, lore, research, timelines, and planning. AI is optional editorial support, not a ghostwriter or intrusive autocomplete system.

0.1 priorities, in order:

1. **Safe**: protect prose, privacy, credentials, and writer agency.
2. **Quality**: reliable editor, portable files, citations, and failure handling.
3. **Amazing**: calm, elegant, reassuring UX.

Read the documentation before changing code, especially:

- `README.md`
- `docs/product/vision.md`
- `docs/product/principles.md`
- `docs/product/mvp-0.1.md`
- `docs/product/design-language.md`
- `docs/architecture/overview.md`
- `docs/architecture/security-privacy.md`
- `docs/architecture/data-model.md`
- `docs/engineering/development-standards.md`
- `docs/engineering/testing-strategy.md`
- `docs/decisions/*.md`

## Confirmed product decisions

- Desktop-first, using **Tauri 2**, React, TypeScript, and Rust.
- Fiction-first MVP. Basic article/nonfiction project types can exist later, but fiction continuity is the priority.
- User chooses a top-level workspace folder. XIL creates organized project folders inside it.
- Prose and notes are normal portable Markdown files. Per-project app metadata belongs in `.xil/`.
- Do not store API keys in Markdown, `.xil/`, SQLite, logs, exports, telemetry, or prompts.
- 0.1 should support BYOK for **OpenAI, Anthropic Claude, and Google Gemini**. Users may configure one now and add another later.
- No local/Ollama support in 0.1.
- AI is optional. XIL remains useful without a key.
- Flow mode must not make cloud AI calls or interrupt drafting.
- All AI output is editorial support. No silent creative rewrites or unsolicited replacement prose.
- Project evidence must be cited. Canon must distinguish confirmed, planned/future, and possible inference.
- The default editor is a **Markdown-backed rich editor**. Writers should get Word/Google Docs-like direct formatting while XIL stores Markdown. Raw Markdown is not the default writing surface.
- Manuscript body must use a highly readable **sans-serif**, not monospace. Current intended stack starts with Open Sans/Source Sans 3/system sans.
- Brand wordmark is always **XIL**, uppercase, in an elegant serif font.
- UI direction: near-black/black, gentle warm accent colors, clean/modern/Obsidian-like, with a calm literary feel.
- Review notes use soft escalation: Whisper, Note, Flag, Critical. Color is never the only severity signal. Flow mode hides non-critical editorial findings unless the writer enables them.
- Distribution goal: normal signed Windows installer, preferably NSIS, later built on Windows CI. See `docs/engineering/packaging.md`.

## Current implementation state

This is a scaffold, not an MVP. It is intentionally incomplete.

### Frontend

- `src/App.tsx`: React UI prototype.
  - First screen is onboarding with typed workspace path, project name, brief fields, and provider choice.
  - On successful project creation it renders a 3-column workspace shell.
  - Workspace includes temporary Flow/Review/Ask panels and sample review notes.
  - The manuscript editor is currently a plain `<textarea>` with a non-functional formatting toolbar. It is not yet a rich Markdown-backed editor.
  - Provider setup is UI only. It does not securely store/validate keys.
- `src/App.css` and `src/index.css`: first-pass dark design system and layout.
- `src/domain/project.ts`: typed project brief and Markdown template generation.
- `src/domain/provider.ts`: provider metadata and key-page links.
- `src/lib/projectClient.ts`: invokes the Tauri command in Tauri runtime; returns a simulated result in browser preview.

### Rust/Tauri

- `src-tauri/src/lib.rs` has an `app_info` command and a preliminary `create_project` command.
- `create_project` validates workspace exists/is a folder, rejects a project folder that already exists, creates the baseline project folder structure, writes template Markdown files, and writes `.xil/settings.json`.
- It rejects basic unsafe project names and template relative paths.
- There are no commands yet for opening a native folder picker, listing files, reading files, writing files, watching files, SQLite, indexing, credentials, or AI calls.
- Tauri capability config is still default/minimal. Do not blindly grant broad filesystem permissions. Prefer narrowly scoped commands with Rust-side validation.

### Docs

The product/architecture documentation was established before scaffolding. Keep it current with implementation. Material decisions require ADRs in `docs/decisions/`.

### Tests

No test framework or test suite exists yet. This is a major gap. The existing docs specify required core tests.

## Environment and verification performed

Installed in this container:

- Node `v22.22.3`
- npm `10.9.8`
- Rust stable via `mise`, `rustc 1.97.0`, `cargo 1.97.0`
- Debian build prerequisites for Tauri/Linux, including `build-essential`, `pkg-config`, WebKitGTK, GTK, appindicator, and librsvg development packages.

Commands that passed after the latest code changes:

```bash
npm run build
npm run lint
cd src-tauri && cargo check
```

Tauri CLI is installed and reports `tauri-cli 2.11.4`.

A full desktop UI run has not been meaningfully manually verified in this headless/WSL-like container. Do not claim it has been.

## Important gaps and risks for review

1. **Editor choice is not approved yet.** The proposed next decision was Tiptap/ProseMirror versus Lexical. Tiptap/ProseMirror was recommended, but the user has not answered. Do not install an editor library or implement it without either obtaining approval or explicitly recording a safe decision process.
2. The typed workspace path is not an acceptable final UX. Add a native Tauri folder picker before relying on real filesystem creation.
3. Browser preview’s simulated creation is helpful for UI work but must never be confused with actual local persistence.
4. The backend’s path validation should receive close security scrutiny before adding file reading/writing. Ensure all paths remain within an approved project root and avoid symlink/path traversal issues.
5. Credentials, SQLite, file index, source anchors, AI requests, retrieval, and all provider integrations are absent.
6. The UI’s sample review notes and provider claims are mock data only. Do not represent them as working AI functionality.
7. The current app has no persisted global setting for selected workspace or selected provider.
8. `src-tauri/Cargo.lock` and `src-tauri/target/` appeared after Rust checking. `target/` should remain ignored, not committed. Check git status and `.gitignore` before committing.
9. The default Tauri icons are scaffolding placeholders. Do not present them as final XIL branding.

## Recommended review tasks

1. Read all docs and inspect the repository.
2. Run the three verification commands above.
3. Inspect the diff/status and ensure generated artifacts are ignored.
4. Review `create_project` for filesystem safety, Windows compatibility, error handling, and testability.
5. Review React state boundaries and confirm the UI never implies nonexistent persistence/security.
6. Compare implemented behavior against product principles and list discrepancies.
7. Produce a short prioritized findings report:
   - blockers/security issues;
   - architecture corrections;
   - missing tests;
   - recommended next implementation slice.
8. Ask the user only material questions. The editor foundation choice is currently material.

## Suggested next implementation slice, after review/approval

1. Native workspace folder chooser.
2. Persist approved workspace selection locally, without storing secrets.
3. Harden and test project creation.
4. List/read/write actual project Markdown files through narrow Tauri commands.
5. Replace the textarea with the approved Markdown-backed rich editor.
6. Only after the local writing loop is trustworthy: SQLite metadata, stable anchors, local retrieval, secure keychain integration, and provider adapters.

## Non-negotiable behavioral guardrails

- Never silently alter creative text.
- Never make AI calls in Flow mode.
- Never send the entire vault by default.
- Never make canon claims without cited project evidence.
- Never store credentials in project data, logs, or frontend state beyond a transient secure-entry flow.
- Gracefully handle no API key, invalid key, rate limits, offline use, and AI errors.
- Keep the editor usable without AI.

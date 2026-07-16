# ADR 0001: Use Tauri desktop-first

## Status

Accepted.

## Context

Xil needs a local-first, Obsidian-like workspace with real filesystem access, local metadata, local indexing, secure credential storage, and strong offline behavior.

A browser/PWA would be easier to deploy but weaker for local vaults, key storage, file watching, and privacy expectations. Electron is mature but heavier.

## Decision

Xil 0.1 will be a desktop app built with Tauri.

Frontend:

- React;
- TypeScript;
- Markdown editor.

Backend:

- Rust Tauri commands for filesystem, SQLite, indexing, credential storage, and provider calls.

## Consequences

Positive:

- strong local-first fit;
- OS credential store access;
- smaller footprint than Electron;
- clear boundary between UI and privileged operations.

Negative:

- native packaging complexity;
- Rust/Tauri integration work;
- platform-specific testing requirements.

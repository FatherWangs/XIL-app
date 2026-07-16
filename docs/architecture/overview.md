# Architecture overview

## Summary

Xil 0.1 is a Tauri desktop app with a React/TypeScript frontend and Rust backend commands. It stores writing as Markdown files in user-controlled project folders and stores project metadata locally in SQLite. The default editor should feel like a familiar rich document editor while saving Markdown under the hood.

## Major components

```txt
React/TypeScript UI
  - file tree
  - Markdown-backed rich editor
  - project brief forms
  - Flow/Review/Ask panels
  - AI provider setup guide

Tauri command boundary
  - filesystem operations
  - project creation
  - SQLite access
  - indexing
  - secure credential access
  - provider calls

Local project folder
  - Markdown files
  - .xil metadata

OS credential store
  - cloud provider API keys
```

## Frontend responsibilities

- Render workspace layout.
- Provide accessible editor and note UI.
- Manage user interaction state.
- Request backend operations through typed Tauri commands.
- Never persist API keys.
- Avoid logging document content by default.

## Backend responsibilities

- Create and validate project folders.
- Read/write Markdown files safely.
- Maintain SQLite metadata.
- Build and update local indexes.
- Store/retrieve API keys through OS credential storage.
- Construct AI requests from explicit user actions.
- Redact sensitive data from logs and errors.

## Local-first project model

The user chooses a top-level writing folder. Xil creates one folder per project. Project prose and notes are ordinary Markdown files. Xil-specific state lives in `.xil/`.

API keys are not stored in the project folder.

## AI provider model

0.1 implements BYOK adapters for Anthropic Claude, OpenAI, and Google Gemini. The provider boundary must keep provider-specific request formats isolated from product flows.

Provider adapters should expose common operations:

- validate credential;
- estimate request size where possible;
- run Ask request;
- run Review request;
- run Session Recap request.

## Indexing model

0.1 starts with local text indexing:

- scan Markdown files;
- chunk by paragraph/section;
- store file and chunk metadata;
- support keyword/BM25-style retrieval;
- maintain source anchors for citations.

Embeddings are deferred unless needed later.

## Failure model

Xil should degrade gracefully:

- no API key: editor and local workspace still work;
- invalid key: AI unavailable with guided fix;
- rate limit: explain and preserve draft state;
- offline: local features continue;
- index error: writing and file saving must continue;
- AI error: no document mutation.

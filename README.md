# XIL

XIL is a local-first AI writing companion for fiction writers.

The product promise is simple: **XIL hypercharges writers; it does not replace them.** It gives writers a private, Obsidian-like workspace for manuscripts, lore, characters, research, planning, and project memory. AI support is optional, source-aware, and respectful of authorial control.

## 0.1 approach

XIL 0.1 is built in this order:

1. **Safe**: protect writing, privacy, API keys, and author agency.
2. **Quality**: make the local workspace, editor, citations, and core review loop reliable.
3. **Amazing**: create a calm, beautiful writing experience that earns trust.

## Current product decisions

- Desktop-first app using Tauri.
- Fiction-first MVP.
- User chooses a top-level writing folder; XIL creates organized project folders inside it.
- Markdown files remain portable.
- XIL metadata lives in hidden `.xil/` folders per project.
- API keys are stored only in the OS credential store, never in projects.
- Claude, OpenAI, and Google Gemini BYOK are all in 0.1 scope.
- No local model support in 0.1.
- No intrusive AI during drafting.

## Documentation

Start here:

- [Vision](docs/product/vision.md)
- [Product principles](docs/product/principles.md)
- [Design language](docs/product/design-language.md)
- [MVP 0.1](docs/product/mvp-0.1.md)
- [Architecture overview](docs/architecture/overview.md)
- [Security and privacy](docs/architecture/security-privacy.md)
- [Data model](docs/architecture/data-model.md)
- [Testing strategy](docs/engineering/testing-strategy.md)
- [Architecture decisions](docs/decisions)

## Status

Foundation scaffold is in place:

- Vite + React + TypeScript frontend;
- Tauri 2 shell configuration;
- first-pass dark workspace UX shell;
- provider setup concept for OpenAI, Claude, and Gemini;
- soft Review severity ladder.

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```

Tauri desktop builds also require the Rust toolchain. Once Rust is installed:

```bash
npm run tauri dev
```

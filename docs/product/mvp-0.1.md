# MVP 0.1

0.1 is the first safe, coherent slice of Xil's real product experience. It is not a disposable prototype.

## Goals

0.1 should prove that Xil can be:

- a local-first writing workspace;
- a pleasant Markdown editor for fiction projects;
- secure BYOK clients for Claude, OpenAI, and Google Gemini;
- a source-aware assistant that cites project evidence;
- a non-intrusive review companion.

## Included scope

### Local workspace

- User selects a top-level writing folder.
- Xil creates organized project folders inside it.
- Each project stores Markdown files in normal folders.
- Each project has hidden `.xil/` metadata.

### Fiction project structure

Default new project layout:

```txt
Project Name/
  Manuscript/
    Chapter 01.md
  Characters/
  Lore/
  Locations/
  Timeline/
  Research/
  Planning/
    Project Brief.md
  .xil/
    project.sqlite
    settings.json
    indexes/
```

### Editor

- Markdown-backed rich central editor.
- The writer sees familiar document formatting, similar in spirit to Word or Google Docs, while XIL saves portable Markdown under the hood.
- Headings, emphasis, lists, block quotes, and scene breaks should render visually by default.
- Raw Markdown editing can exist later as an advanced option, but it is not the default 0.1 writing experience.
- File tree in left sidebar.
- Assistant/review panel in right sidebar.
- Word count and optional session goal.

### Project brief

Editable brief fields:

- format;
- target audience;
- genre or writing type;
- tone and voice goals;
- length and structure goals;
- editorial priorities;
- content boundaries;
- setting rules;
- warning behavior.

### Cloud provider BYOK

- Optional setup for Claude, OpenAI, and Google Gemini.
- Guided "Lead me through setup" experience for each provider.
- API keys stored in OS credential storage.
- Validation request per provider.
- Clear explanation of what leaves the device and which provider receives it.

### Modes

#### Flow mode

- Default writing state.
- No disruptive AI.
- No automatic prose generation.
- No AI calls unless the user explicitly asks or has intentionally started a review.
- 0.1 may avoid silent auto-fix entirely until undo/change history is robust.

#### Review mode

Initial review categories:

- repetition;
- typo/clarity;
- explicit continuity conflicts;
- project-brief audience fit.

Every note supports:

- dismiss;
- mark intentional;
- review later;
- ask follow-up;
- update canon or project brief where relevant.

#### Ask mode

The writer asks a question or selects text and asks for help. Answers must be editorial-support style and cite evidence when referencing project facts.

### Session recap

- Optional end-of-session summary.
- Word progress.
- Changed files.
- Calm, non-punitive tone.
- AI recap only if key is configured and the user requests or enables it.

## Deferred from 0.1

- local/Ollama model support;
- broad automatic lore extraction;
- graph visualization;
- cloud sync;
- collaboration;
- mobile apps;
- autonomous rewriting;
- autocomplete prose;
- local/Ollama provider support;
- nonfiction fact-checking and citation workflow;
- arbitrary existing folder import.

## Non-goals

Xil 0.1 is not:

- a ChatGPT wrapper;
- a Grammarly clone;
- a ghostwriter;
- an always-on AI autocomplete;
- a cloud document platform.

# ADR 0003: App-managed project folders inside a user workspace

## Status

Accepted.

## Context

Writers should choose where their work lives. Xil should organize projects cleanly without forcing a proprietary format.

Opening arbitrary existing folders is useful but increases MVP complexity around imports, odd layouts, metadata, and anchor stability.

## Decision

On first launch, the user chooses a top-level writing folder. Xil creates organized project folders inside it.

Each project contains ordinary Markdown files and a hidden `.xil/` metadata folder.

Default fiction project layout:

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

## Consequences

Positive:

- clear onboarding;
- portable Markdown files;
- reliable place for metadata and indexes;
- strong local-first story.

Negative:

- arbitrary existing folder import is deferred;
- users must start new projects through Xil in 0.1.

## Guardrails

- API keys are never stored in project folders.
- Deleting `.xil/` must not delete user prose.
- Project structure should remain understandable outside Xil.

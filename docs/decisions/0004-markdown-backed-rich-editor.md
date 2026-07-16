# ADR 0004: Use a Markdown-backed rich writing editor

## Status

Accepted.

## Context

XIL stores writing as portable Markdown, but many fiction writers are used to Google Docs, Word, Scrivener, and other editors where formatting is visual and direct. Raw Markdown syntax can feel technical and unfamiliar.

The product should keep Markdown as the durable file format without making the writer feel like they are editing code.

## Decision

XIL will use a Markdown-backed rich editor experience.

Writers should interact with familiar formatting controls and document behavior:

- headings look like headings;
- emphasis looks italic or bold;
- lists behave like lists;
- block quotes look like quoted blocks;
- links, scene breaks, and comments should feel visual;
- keyboard shortcuts should match common writing tools where possible.

Under the hood, XIL saves portable Markdown files. The app handles Markdown serialization and parsing.

## Consequences

Positive:

- familiar ground for writers coming from Word or Google Docs;
- preserves local-first portability;
- avoids making Markdown knowledge a prerequisite;
- keeps compatibility with Obsidian-like workflows.

Negative:

- editor implementation is more complex than a plain textarea;
- Markdown round-tripping must be tested carefully;
- source anchors must survive rich-editor transformations;
- not every Word/Docs formatting feature should be supported in 0.1.

## Guardrails

- Markdown files remain the source of truth.
- XIL must not introduce proprietary formatting that cannot round-trip safely.
- Raw Markdown view can be added as an advanced option, but it is not the default writing experience.
- Formatting controls should be minimal and writer-focused, not a full word-processor ribbon.

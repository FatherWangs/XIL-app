# ADR 0005: Use Tiptap and ProseMirror for the rich editor

## Status

Accepted.

## Context

XIL needs a visual writing surface that reliably parses and saves portable Markdown. Building document editing behavior directly would add substantial correctness and accessibility risk. Tiptap/ProseMirror and Lexical were considered as foundations.

## Decision

XIL will use Tiptap, built on ProseMirror, with Tiptap's Markdown extension.

The initial editor supports a deliberately small Markdown-compatible feature set. Additional formatting will be added only when it can round-trip without proprietary project data.

## Consequences

Positive:

- mature document-editing foundation;
- first-party Markdown parsing and serialization;
- extensible commands and document schema;
- less custom editing infrastructure to maintain.

Negative:

- adds a significant frontend dependency;
- Markdown round-tripping still requires behavioral tests;
- upgrades must be checked for serialization changes.

## Guardrails

- Markdown remains the source of truth.
- Unsupported formatting must not be silently introduced.
- Saving and file switching must serialize through the Markdown boundary.
- Changes from editor-library upgrades require round-trip verification.

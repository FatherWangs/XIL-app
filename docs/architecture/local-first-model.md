# Local-first model

## File ownership

The writer's work is stored as ordinary Markdown files in folders they can open, copy, back up, and edit outside Xil.

Xil must not require a proprietary document format for manuscripts or notes.

## Workspace structure

The user chooses a top-level writing folder. Xil creates project folders inside it.

Each project contains:

- user-authored Markdown files;
- predictable folders for manuscript, characters, lore, research, and planning;
- hidden `.xil/` metadata.

## Metadata

Xil metadata is local and project-specific.

Metadata may include:

- project brief;
- file registry;
- anchors;
- review notes;
- canon facts;
- dismissed/intentional state;
- local indexes;
- session data.

Metadata must not include API keys.

## Portability

A project remains useful without Xil because the core writing is Markdown.

If `.xil/` is deleted, the manuscript and notes should remain intact. Xil may need to rebuild indexes and lose review state, but it must not lose user prose.

## Sync and backup

0.1 does not implement cloud sync. Users may use their own backup tools or sync folders. Xil should avoid writing fragile global state that makes this difficult.

Future sync support must preserve the local-first principle.

# Development standards

## Priority order

Every implementation decision should follow:

1. Safe.
2. Quality.
3. Amazing.

## Type safety

Use TypeScript and Rust types to encode product assumptions. Avoid untyped boundaries. Do not use `any` as an escape hatch in app code.

## AI safety guardrails

Code should make unsafe behavior difficult:

- Flow mode must not call cloud AI.
- AI calls must go through a provider boundary.
- Document mutations must be explicit user actions.
- Review notes are suggestions, not automatic edits.
- Provider responses should be converted into structured objects before changing app state.

## File safety

- Preserve Markdown as the source of truth for prose.
- Write files atomically where practical.
- Avoid destructive operations without confirmation.
- Keep `.xil/` metadata separate from user prose.

## Logging

Default logs must redact secrets and avoid manuscript content.

## Accessibility

The editor and review UI should support:

- keyboard navigation;
- screen-reader-friendly controls;
- sufficient contrast;
- non-color-only indicators;
- dismissible panels and notes.

## Documentation

Material decisions should be documented in `docs/decisions/` as ADRs.

Product behavior that protects writer agency should be documented before or alongside implementation.

# Release checklist

## Safety

- [ ] Markdown files remain readable outside Xil.
- [ ] No known data-loss issues.
- [ ] API keys are stored only in OS credential storage.
- [ ] API keys are absent from `.xil/`, SQLite, logs, and exports.
- [ ] Flow mode does not invoke cloud AI.
- [ ] AI failures do not mutate documents.

## Quality

- [ ] Project creation works from a clean install.
- [ ] Reopening existing projects works.
- [ ] Editor save/reload behavior is reliable.
- [ ] Review notes have stable state.
- [ ] Continuity/audience notes cite sources.
- [ ] Missing or invalid API keys have clear recovery UX.
- [ ] Core tests pass.

## Amazing

- [ ] First-run onboarding feels calm and clear.
- [ ] Claude, OpenAI, and Gemini setup flows are understandable for non-technical users.
- [ ] Writing view is distraction-light.
- [ ] Review notes feel optional, respectful, and dismissible.
- [ ] Session recap is encouraging, not punitive.

## Documentation

- [ ] README is current.
- [ ] MVP scope is current.
- [ ] Security/privacy docs match implementation.
- [ ] ADRs exist for material decisions.

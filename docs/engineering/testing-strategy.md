# Testing strategy

## Testing goals

Tests should protect the product promises:

- local files remain safe and portable;
- API keys are secure;
- Flow mode does not invoke hidden AI;
- AI notes cite evidence;
- dismissed and intentional notes stay respected;
- creative prose is not silently rewritten.

## Unit tests

Cover:

- project path creation and validation;
- folder template generation;
- word count and local repetition heuristics;
- anchor creation and relocation;
- review note state transitions;
- provider request construction redaction;
- credential lookup errors.

## Integration tests

Cover:

- creating a project in a temporary workspace;
- writing and reopening Markdown files;
- indexing project files;
- Ask request context selection;
- Review note creation with citations;
- missing, invalid, and removed API key states.

## Security tests

Verify:

- API keys are not written to `.xil/`;
- API keys are not written to SQLite;
- API keys are not logged;
- provider prompts do not contain credentials;
- exports do not include secrets.

## Product safety tests

Verify:

- Flow mode does not create AI jobs;
- Review mode never edits prose automatically;
- Ask mode answers do not mutate documents;
- dismissed notes are not recreated for the same anchor;
- intentional notes suppress equivalent future warnings;
- continuity notes include source anchors.

## Manual verification checklist

Before a 0.1 release:

1. Create a workspace and project.
2. Confirm the folder structure is portable Markdown.
3. Write and save a chapter.
4. Restart the app and reopen the project.
5. Configure Claude, OpenAI, and Gemini through guided setup.
6. Confirm the key is not in project files or logs.
7. Run Ask mode and inspect context preview.
8. Run Review mode and verify citations.
9. Dismiss and mark notes intentional, then re-index.
10. Remove the API key and confirm local writing still works.

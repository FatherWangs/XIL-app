# User flows

## First launch

1. Welcome the user in plain language.
2. Ask them to choose a top-level writing folder.
3. Create their first project.
4. Ask for a short project brief.
5. Offer optional AI provider setup.
6. If skipped, explain that Xil works as a local writing workspace without AI.
7. Open the main workspace.

## Create project

1. User clicks New Project.
2. User enters project name.
3. User selects format, defaulting to fiction/novel.
4. Xil creates the organized folder structure.
5. Xil creates `.xil/` metadata.
6. Xil opens `Manuscript/Chapter 01.md`.

## Lead me through AI provider setup

1. Let the user choose Claude, OpenAI, or Google Gemini.
2. Explain what an API key is in non-technical language.
3. Explain that Xil stores the key securely outside project files.
4. Link directly to the chosen provider's API key page.
5. Tell the user exactly what to copy.
6. Provide a secure paste field.
7. Validate the key with a minimal test request.
8. Confirm success.
9. Explain when selected writing context may be sent to the chosen provider.
10. Offer to show a context preview before AI calls.

Tone: gentle, clear, and reassuring. Avoid jargon.

## Flow mode

1. User writes in the editor.
2. Xil updates local word count and session progress.
3. Xil does not interrupt the user with review notes.
4. Xil does not call AI automatically.
5. User can ignore the assistant entirely.

## Review mode

1. User explicitly opens Review mode.
2. User chooses categories and sensitivity.
3. Xil runs local checks and, if configured, provider-backed checks.
4. Notes appear in the right panel and subtle editor indicators.
5. User can dismiss, mark intentional, review later, update canon/brief, or ask follow-up.

## Ask mode

1. User selects text or opens Ask.
2. User asks a question.
3. Xil retrieves relevant local context.
4. Xil previews what will be sent if privacy preview is enabled.
5. The selected provider answers through Xil's cautious editorial support prompt contract.
6. Answers cite sources when referencing project material.

## End session

1. User ends session or closes project.
2. Xil shows optional recap.
3. Recap focuses on progress, not shame or compliance.
4. If AI recap is unavailable, show local stats only.

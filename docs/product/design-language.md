# Design language

## Direction

XIL should feel clean, modern, quiet, and writer-focused, with the organizational clarity of tools like Obsidian. The interface should stay out of the way while making project memory and assistant support feel close at hand.

The visual tone is:

- dark;
- calm;
- elegant;
- warm;
- minimal;
- literary rather than corporate.

## Logo and wordmark

The product name in logo contexts is always **XIL**.

Logo requirements:

- all caps;
- elegant serif font;
- refined spacing;
- never rendered as `Xil` in logo/brand lockups;
- should feel literary, premium, and restrained.

Body copy may refer to the app as Xil when used in normal sentences, but brand/logo treatment uses **XIL**.

## Color direction

Base theme:

- black or near-black background;
- soft charcoal surfaces;
- warm, gentle accent colors;
- subdued borders;
- no harsh red-pen review styling by default.

Suggested palette direction:

- background: near-black charcoal;
- panels: slightly lifted charcoal;
- primary text: warm off-white;
- secondary text: muted warm gray;
- accent: muted amber, rose-gold, soft copper, or gentle violet;
- success: soft sage;
- warning: warm amber;
- error: muted red, used sparingly.

Review notes should feel like quiet annotations, not alarms. They still need a clear severity ladder so the writer can distinguish "worth considering" from "this probably needs attention."

## Layout principles

Primary workspace:

- left sidebar: project tree;
- center: manuscript editor;
- right sidebar: assistant, review notes, project context;
- subtle top or bottom status area for mode, word count, and session goal.

The editor is the hero. Sidebars must be collapsible.

## Interaction principles

- Flow mode should feel nearly silent.
- Review mode should reveal notes only when requested.
- Ask mode should feel deliberate and conversational.
- AI should never visually dominate the manuscript.
- Notes should be dismissible, collapsible, and source-cited.

## Soft flag escalation

XIL should use a gentle but clear severity system. The goal is not to scold the writer, but to help them triage.

Suggested levels:

1. **Whisper**: optional craft or clarity observation. Very subtle underline or margin dot. Example: possible repetition, sentence may be hard to parse.
2. **Note**: likely worth reviewing. Soft accent underline and visible item in Review mode. Example: project tone mismatch, possible unclear pronoun reference.
3. **Flag**: likely needs attention. Warmer, clearer accent but still calm. Example: explicit continuity conflict with cited sources, likely typo in narration.
4. **Critical**: rare, reserved for issues that can seriously confuse the manuscript or project state. Example: contradictory canon facts in the same scene, failed save/sync/index operation, invalid AI key. Use muted red/amber, not aggressive error styling.

Severity colors must fit the dark warm theme:

- Whisper: muted warm gray or low-opacity violet.
- Note: gentle violet, rose, or copper.
- Flag: warm amber or copper.
- Critical: muted red or strong amber, used sparingly.

Severity must never rely on color alone. Use labels, icons, shape, and accessible text. In Flow mode, only mechanical or system-critical issues should visibly escalate; craft and continuity findings should wait for Review mode unless the user has explicitly enabled soft drafting warnings.

## Typography

Brand:

- elegant serif for **XIL** wordmark.

Writing/editor:

- absolutely no monospace font for the manuscript body;
- use a clearly readable long-form prose font that is easy on the eyes for large bodies of text;
- default to a highly readable sans-serif for manuscript writing, with Open Sans as a strong candidate;
- prefer calm humanist sans faces over geometric or technical-feeling fonts;
- comfortable line height and measure;
- familiar rich-document presentation by default;
- Markdown syntax should be handled by XIL rather than exposed as the primary writing surface;
- headings, emphasis, lists, quotes, and scene breaks should look like finished document formatting;
- themeable font choice later.

UI:

- clean sans-serif for navigation, controls, and metadata.

## Accessibility

Dark theme must still meet contrast requirements. Accent colors cannot be the only way to communicate state. Keyboard navigation and screen-reader labels are required for core controls.

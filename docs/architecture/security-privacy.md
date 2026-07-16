# Security and privacy

## Privacy promise

Xil is local-first. Writing stays on the user's device unless the user explicitly invokes or enables an AI feature that sends selected context to a cloud provider.

## API keys

API keys must be stored only in the OS credential store:

- macOS Keychain;
- Windows Credential Manager;
- Linux Secret Service/keyring.

API keys must never be stored in:

- Markdown files;
- `.xil/` metadata;
- SQLite;
- logs;
- exports;
- crash reports;
- prompts.

## Cloud AI calls

0.1 supports BYOK for the major cloud providers:

- Anthropic Claude;
- OpenAI;
- Google Gemini.

A cloud AI request may include:

- the user's question or selected text;
- relevant retrieved snippets;
- project brief summary;
- strict assistant behavior instructions.

A cloud AI request must not include:

- the entire vault by default;
- unrelated files;
- API keys in prompt content;
- dismissed private metadata unless needed for the requested task.

## Transparency

The user should be able to understand what leaves the device. Ask and Review flows should support a context preview or clear summary of included content.

## Logging

Default logs must not include:

- API keys;
- full prompt bodies;
- manuscript content;
- provider responses containing manuscript content.

Developer logging of content, if ever added, must be explicit and clearly marked.

## Safe failure

If AI fails, the document must not be modified.

If credential access fails, Xil should show a guided recovery path.

If indexing fails, writing and saving must continue.

## No hidden AI

Flow mode must not invoke cloud AI automatically. Review and Ask require explicit user action or clear user-enabled settings.

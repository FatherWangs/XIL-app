# ADR 0002: Support big cloud BYOK providers in 0.1

## Status

Accepted.

## Context

Xil needs nuanced editorial support for fiction writers. Claude is a strong fit for writing quality, but users may already prefer or pay for OpenAI or Google Gemini. Requiring one provider would reduce flexibility and make Xil feel less user-owned.

Local model support improves privacy but adds setup burden and quality variance. It is deferred from 0.1.

## Decision

Xil 0.1 will support BYOK for the major cloud providers:

- Anthropic Claude;
- OpenAI;
- Google Gemini.

Each provider must be implemented behind a shared provider boundary so product flows do not become provider-specific.

## Consequences

Positive:

- users can choose among the major cloud providers;
- provider lock-in is reduced;
- the AI boundary is forced to be clean from the start.

Negative:

- larger 0.1 implementation scope;
- more credential setup flows to test;
- provider-specific model behavior, errors, pricing, and request formats must be normalized;
- quality may vary by provider, so prompts and review expectations need provider-aware testing.

## Guardrails

- No API key is required to use Xil as a local writing workspace.
- No hidden AI calls in Flow mode.
- Context sent to a provider should be minimized and explainable.
- API keys must be stored only in OS credential storage.
- The UI must clearly show which provider will receive context before an AI call.

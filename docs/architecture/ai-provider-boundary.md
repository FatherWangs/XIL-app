# AI provider boundary

## Purpose

The provider boundary keeps cloud AI access explicit, testable, replaceable, and privacy-conscious.

0.1 implements Anthropic Claude, OpenAI, and Google Gemini as first-class BYOK providers.

## Provider interface

A provider adapter should support:

- validating credentials;
- describing available models;
- estimating request size where practical;
- running Ask requests;
- running Review requests;
- running optional Session Recap requests;
- returning structured errors.

## Request rules

AI requests are created from explicit product actions:

- Ask mode question;
- user-started Review mode run;
- user-requested or enabled session recap.

Flow mode must not create cloud requests.

## Prompt contract

Prompts must instruct the model to:

- preserve authorial agency;
- avoid unsolicited replacement prose;
- cite source snippets when referencing project evidence;
- distinguish confirmed canon, planned canon, and inference;
- ask rather than command;
- treat unusual prose, dialogue, dark material, and fragments as possibly intentional.

## Response contract

Where possible, provider responses should be parsed into structured app objects:

- answer text;
- citations;
- review notes;
- uncertainty markers;
- suggested user actions.

The UI should not rely on raw provider prose for critical state changes.

## Data minimization

Requests should include the smallest useful context:

- selected passage or current section;
- relevant retrieved snippets;
- project brief fields needed for the task.

The entire project should not be sent by default.

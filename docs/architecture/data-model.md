# Data model

This is the initial 0.1 data model. Exact schema may evolve, but these entities define the product contract.

## Project

Represents one writing project folder.

Fields:

- id;
- name;
- path;
- format;
- created_at;
- updated_at.

## Project brief

Stores editorial context.

Fields:

- project_id;
- target_audience;
- genre;
- tone_goals;
- voice_goals;
- length_goal;
- structure_goal;
- content_boundaries;
- editorial_priorities;
- warning_behavior;
- setting_rules.

## File

Tracks Markdown files in a project.

Fields:

- id;
- project_id;
- relative_path;
- kind;
- title;
- hash;
- modified_at;
- word_count.

Kinds:

- manuscript;
- character;
- lore;
- location;
- timeline;
- research;
- planning.

## Anchor

Stable reference to source text.

Fields:

- id;
- file_id;
- start_offset;
- end_offset;
- selected_text_hash;
- surrounding_context_hash;
- paragraph_index;
- quote;
- updated_at.

Anchors should survive modest edits using quote and surrounding context matching.

## Canon fact

A writer-controlled memory item.

Fields:

- id;
- project_id;
- layer;
- subject;
- predicate;
- value;
- confidence;
- source_anchor_id;
- status;
- created_by;
- updated_at.

Layers:

- confirmed;
- planned;
- possible_inference.

Statuses:

- candidate;
- confirmed;
- dismissed.

## Review note

A user-actionable editorial note.

Fields:

- id;
- project_id;
- file_id;
- anchor_id;
- category;
- severity;
- message;
- evidence_json;
- status;
- created_by;
- created_at.

Categories for 0.1:

- typo_clarity;
- repetition;
- continuity;
- audience_fit.

Statuses:

- open;
- dismissed;
- intentional;
- review_later;
- resolved.

## AI job

Tracks an AI operation without storing secrets.

Fields:

- id;
- project_id;
- mode;
- provider;
- model;
- prompt_summary;
- context_file_ids;
- status;
- estimated_tokens;
- created_at.

Do not store raw API keys or full provider payloads by default.

## Session

Tracks writing sessions.

Fields:

- id;
- project_id;
- started_at;
- ended_at;
- word_count_start;
- word_count_end;
- goal;
- recap.

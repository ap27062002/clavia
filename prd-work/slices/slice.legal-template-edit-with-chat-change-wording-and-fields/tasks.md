---
id: tasks.legal-template-edit-with-chat-change-wording-and-fields
kind: tasks
slice: slice.legal-template-edit-with-chat-change-wording-and-fields
change: chg.2026-11-30.legal-template-edit-with-chat-change-wording-and-fields
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-edit-with-chat-change-wording-and-fields

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 10 | the page's rules in this slice |
| proofs | 5 | prd/proofs.md |
| unit tests named after a proof | 1 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-edit-with-chat-change-wording-and-fields-built-1 | api: applySmall() small changes | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause, legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section, legal-template.edit-with-chat-change-wording-and-fields.r.ask-move-a-section, legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-turn-text-into-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-write-a-value-in, legal-template.edit-with-chat-change-wording-and-fields.r.ask-change-a-written-value, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version, proof.tec-several-field-changes-in-one-message, proof.tec-remove-a-section-and-move-another, proof.tec-rename-the-template-and-a-taken-published-name | done on templates-fe |
| task:legal-template-edit-with-chat-change-wording-and-fields-built-2 | api: remove-a-field card and its answer | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field | proof.tec-remove-a-field-asks-what-stands-in-its-place | done on templates-fe |
| task:legal-template-edit-with-chat-change-wording-and-fields-built-3 | test: unit tests (reword; rename field) | test | fe:clavia/templates/api/chat.test.ts | legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | done on templates-fe |
| task:legal-template-edit-with-chat-change-wording-and-fields-owed-1 | agent: the real Edit with Chat agent writes wording in the template's language and jurisdiction | backend | new | legal-template.edit-with-chat-change-wording-and-fields.r.ask-reword-a-clause | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | owed |
| task:legal-template-edit-with-chat-change-wording-and-fields-owed-2 | automation: field add, rename, delete from the chat | backend | new | legal-template.edit-with-chat-change-wording-and-fields.r.ask-add-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-a-field, legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field | proof.tec-several-field-changes-in-one-message, proof.tec-remove-a-field-asks-what-stands-in-its-place | owed |
| task:legal-template-edit-with-chat-change-wording-and-fields-owed-3 | test: unit tests for remove/move section, taken name, remove field | frontend | new | legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-section, legal-template.edit-with-chat-change-wording-and-fields.r.ask-rename-the-template, legal-template.edit-with-chat-change-wording-and-fields.r.ask-remove-a-field | proof.tec-remove-a-section-and-move-another, proof.tec-rename-the-template-and-a-taken-published-name, proof.tec-remove-a-field-asks-what-stands-in-its-place | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 ask-reword-a-clause; d.02 ask-change-a-written-value (today.md section 6). The book stands; the owed tasks fix the code.

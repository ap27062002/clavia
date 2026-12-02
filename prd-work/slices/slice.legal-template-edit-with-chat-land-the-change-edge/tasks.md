---
id: tasks.legal-template-edit-with-chat-land-the-change-edge
kind: tasks
slice: slice.legal-template-edit-with-chat-land-the-change-edge
change: chg.2026-11-30.legal-template-edit-with-chat-land-the-change-edge
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-edit-with-chat-land-the-change-edge

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 2 | the page's rules in this slice |
| proofs | 4 | prd/proofs.md |
| unit tests named after a proof | 1 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-edit-with-chat-land-the-change-edge-built-1 | api: savedLine() and wordSync() reply endings | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply, legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | proof.tec-an-editors-reply-after-drafting-names-who-publishes, proof.tec-in-word-mode-the-chat-adds-a-field-live-into-the-open-word-file | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-edge-built-2 | test: unit test named after the proof | test | fe:clavia/templates/api/chat.test.ts | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | proof.tec-in-word-mode-the-chat-adds-a-field-live-into-the-open-word-file | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-edge-owed-1 | automation: sync a chat change into the open Word file, keeping a Word user's paragraph | backend | new | legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word | proof.tec-in-word-mode-the-chat-adds-a-field-live-into-the-open-word-file | owed |
| task:legal-template-edit-with-chat-land-the-change-edge-owed-2 | test: Editor reply endings (no unit test yet) | frontend | new | legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply | proof.tec-an-editors-reply-after-drafting-names-who-publishes, proof.tec-an-owners-reply-after-drafting-says-publish-it | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 while-someone-has-it-open-in-word (today.md section 6). The book stands; the owed tasks fix the code.

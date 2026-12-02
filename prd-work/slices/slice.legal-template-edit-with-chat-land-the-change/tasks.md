---
id: tasks.legal-template-edit-with-chat-land-the-change
kind: tasks
slice: slice.legal-template-edit-with-chat-land-the-change
change: chg.2026-11-30.legal-template-edit-with-chat-land-the-change
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-edit-with-chat-land-the-change

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 9 | the page's rules in this slice |
| proofs | 8 | prd/proofs.md |
| unit tests named after a proof | 4 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-edit-with-chat-land-the-change-built-1 | api: landed() lands a change, lights it, ends the reply | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change, legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft, legal-template.edit-with-chat-land-the-change.r.the-working-steps-of-edit | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-built-2 | api: saveClaviaVersion() and its activity row | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change, legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version, proof.tec-an-editors-ask-changes-the-draft-and-saves-a-version | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-built-3 | api: sendInTemplateChat target is the template beside | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat | proof.tec-one-chat-three-templates-opens-the-one-pressed | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-built-4 | api: archived refusal; screen: archived box | frontend | fe:clavia/templates/chat/TemplateChatThread.tsx | legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change | proof.tec-an-archived-template-offers-no-edit-with-chat | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-built-5 | screen: the template beside, lit paragraph | frontend | fe:clavia/templates/chat/EditWithChatPanel.tsx | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-built-6 | test: unit tests named after the proofs | test | fe:clavia/templates/api/chat.test.ts | legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat, legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change, legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes | proof.tec-one-chat-three-templates-opens-the-one-pressed, proof.tec-an-archived-template-offers-no-edit-with-chat, proof.tec-in-word-mode-the-chat-adds-a-field-live-into-the-open-word-file | done on templates-fe |
| task:legal-template-edit-with-chat-land-the-change-owed-1 | automation: land a chat change (draft, version, activity in one run) | backend | new | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft, legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version, proof.tec-an-editors-ask-changes-the-draft-and-saves-a-version | owed |
| task:legal-template-edit-with-chat-land-the-change-owed-2 | api: mark waiting suggestions a chat change touches (fix d.01) | frontend | new | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | owed |
| task:legal-template-edit-with-chat-land-the-change-owed-3 | screen: return the beside panel to the latest draft after a change (fix d.02) | frontend | new | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 each-change-is-saved-in-the-draft; d.02 the-template-beside-shows-the-change; d.03 each-change-is-saved-in-the-draft (today.md section 6). The book stands; the owed tasks fix the code.

---
id: tasks.legal-template-start-editing-with-chat
kind: tasks
slice: slice.legal-template-start-editing-with-chat
change: chg.2026-11-30.legal-template-start-editing-with-chat
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-start-editing-with-chat

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 2 | the page's rules in this slice |
| proofs | 3 | prd/proofs.md |
| unit tests named after a proof | 1 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-start-editing-with-chat-built-1 | api: startEditingWithChat who-may check | frontend | fe:clavia/templates/api/chat.ts | legal-template.start-editing-with-chat.r.who-may-send | proof.tec-someone-not-shared-gets-no-edit-with-chat, proof.tec-a-legal-admin-not-shared-changes-the-draft | done on templates-fe |
| task:legal-template-start-editing-with-chat-built-2 | screen: Commenter box in the thread | frontend | fe:clavia/templates/chat/TemplateChatThread.tsx | legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | proof.tec-a-commenter-reads-and-cannot-send | done on templates-fe |
| task:legal-template-start-editing-with-chat-built-3 | screen: Edit with Chat button shown by can() | frontend | fe:clavia/templates/chat/EditWithChatButton.tsx | legal-template.start-editing-with-chat.r.who-may-send, legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send | proof.tec-someone-not-shared-gets-no-edit-with-chat | done on templates-fe |
| task:legal-template-start-editing-with-chat-built-4 | test: unit test named after the proof | test | fe:clavia/templates/api/chat.test.ts | legal-template.start-editing-with-chat.r.who-may-send | proof.tec-someone-not-shared-gets-no-edit-with-chat | done on templates-fe |
| task:legal-template-start-editing-with-chat-owed-1 | automation: send in a template conversation (server who-may check) | backend | new | legal-template.start-editing-with-chat.r.who-may-send | proof.tec-someone-not-shared-gets-no-edit-with-chat, proof.tec-a-legal-admin-not-shared-changes-the-draft | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 a-commenter-reads-and-cannot-send; d.02 who-may-send (today.md section 6). The book stands; the owed tasks fix the code.

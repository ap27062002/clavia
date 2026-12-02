---
id: tasks.legal-template-start-editing-with-chat-edge
kind: tasks
slice: slice.legal-template-start-editing-with-chat-edge
change: chg.2026-11-30.legal-template-start-editing-with-chat-edge
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-start-editing-with-chat-edge

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 1 | the page's rules in this slice |
| proofs | 1 | prd/proofs.md |
| unit tests named after a proof | 1 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-start-editing-with-chat-edge-built-1 | api: need() refuses a deleted template | frontend | fe:clavia/templates/api/_shared.ts | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | proof.tec-a-deleted-templates-chat-takes-no-change | done on templates-fe |
| task:legal-template-start-editing-with-chat-edge-built-2 | screen: the panel beside says the template is deleted | frontend | fe:clavia/templates/chat/EditWithChatPanel.tsx | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | proof.tec-a-deleted-templates-chat-takes-no-change | done on templates-fe |
| task:legal-template-start-editing-with-chat-edge-built-3 | test: unit test named after the proof | test | fe:clavia/templates/api/chat.test.ts | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | proof.tec-a-deleted-templates-chat-takes-no-change | done on templates-fe |
| task:legal-template-start-editing-with-chat-edge-owed-1 | screen: the box says "This template was deleted." and still sends (fix d.01) | frontend | new | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | proof.tec-a-deleted-templates-chat-takes-no-change | owed |
| task:legal-template-start-editing-with-chat-edge-owed-2 | agent: answer a message in a deleted template's chat with no template context | backend | new | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change | proof.tec-a-deleted-templates-chat-takes-no-change | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 a-deleted-templates-chat-takes-no-change; d.02 a-deleted-templates-chat-takes-no-change (today.md section 6). The book stands; the owed tasks fix the code.

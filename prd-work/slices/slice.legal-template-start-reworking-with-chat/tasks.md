---
id: tasks.legal-template-start-reworking-with-chat
kind: tasks
slice: slice.legal-template-start-reworking-with-chat
change: chg.2026-11-30.legal-template-start-reworking-with-chat
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-start-reworking-with-chat

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 8 | the page's rules in this slice |
| proofs | 7 | prd/proofs.md |
| unit tests named after a proof | 2 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-start-reworking-with-chat-built-1 | api: startReworkingWithChat(), reworkTurn(), reworkAnswer() | frontend | fe:clavia/templates/api/chat.ts | legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six, legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft, legal-template.start-reworking-with-chat.r.the-owner-and-share-list-do-not-move, legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation, legal-template.start-reworking-with-chat.r.ask-add-a-clause, legal-template.start-reworking-with-chat.r.ask-another-jurisdiction, legal-template.start-reworking-with-chat.r.ask-whats-missing, legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | proof.tec-add-a-clause-runs-six-steps-and-moves-no-owner-or-share, proof.tec-whats-missing-lists-with-sources-and-changes-nothing, proof.tec-make-this-work-for-germany-changes-this-one | done on templates-fe |
| task:legal-template-start-reworking-with-chat-built-2 | api: translateInto() | frontend | fe:clavia/templates/api/chat.ts | legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | proof.tec-french-beside-the-english-clause-by-clause | done on templates-fe |
| task:legal-template-start-reworking-with-chat-built-3 | screen: question cards in the thread | frontend | fe:clavia/templates/chat/TemplateChatThread.tsx | legal-template.start-reworking-with-chat.r.ask-another-jurisdiction, legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | proof.tec-make-this-work-for-germany-changes-this-one | done on templates-fe |
| task:legal-template-start-reworking-with-chat-built-4 | test: unit tests named after the proofs | test | fe:clavia/templates/api/chat.test.ts | legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation, legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual | proof.tec-a-new-template-from-the-conversation-opens-describe-in-a-new-chat, proof.tec-french-beside-the-english-clause-by-clause | done on templates-fe |
| task:legal-template-start-reworking-with-chat-owed-1 | screen + api: A new template opens Describe in a new chat, Legal roles only (fix d.01) | frontend | new | legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation | proof.tec-a-new-template-from-the-conversation-opens-describe-in-a-new-chat | owed |
| task:legal-template-start-reworking-with-chat-owed-2 | agent: the real Rework agent runs the six steps with sources | backend | new | legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six, legal-template.start-reworking-with-chat.r.ask-add-a-clause, legal-template.start-reworking-with-chat.r.ask-whats-missing | proof.tec-add-a-clause-runs-six-steps-and-moves-no-owner-or-share, proof.tec-whats-missing-lists-with-sources-and-changes-nothing | owed |
| task:legal-template-start-reworking-with-chat-owed-3 | automation: land a rework change (draft, version, activity) | backend | new | legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft | proof.tec-an-editors-rework-saves-a-version-with-no-suggestion | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 a-new-template-from-the-conversation; d.02 a-change-of-scope-runs-all-six (today.md section 6). The book stands; the owed tasks fix the code.

---
id: tasks.legal-template-edit-with-chat-answer-other-asks
kind: tasks
slice: slice.legal-template-edit-with-chat-answer-other-asks
change: chg.2026-11-30.legal-template-edit-with-chat-answer-other-asks
planned_by: slice-writer-editchat (Opus 5.5 sub-agent)
status: draft
---

# Tasks: slice.legal-template-edit-with-chat-answer-other-asks

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-edit-with-chat | features.md row whose part holds the touched action |
| rows to cover | 10 | the page's rules in this slice |
| proofs | 9 | prd/proofs.md |
| unit tests named after a proof | 2 | app/src/clavia/templates/api/chat.test.ts, app/src/clavia/templates/api/chatGaps.test.ts |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Clavia templates front end | app | in-memory API and screens | fe:clavia/templates/OWNERS.md "There is no backend. `api/*.ts` is an in-memory backend on the zustand store" | new, searched: templates in app/src/clavia |
| automation: (none yet) | automation | owed: the real backend | n/a | new, searched: template chat in backend/entities |

## 3. Tasks
| id | task | side | file | rows | proofs | status |
|---|---|---|---|---|---|---|
| task:legal-template-edit-with-chat-answer-other-asks-built-1 | api: editTurn() other asks | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail, legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes, legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template, legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording, legal-template.edit-with-chat-answer-other-asks.r.ask-undo, legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field, legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document, legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated, legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does, legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood | proof.tec-a-question-about-the-template-changes-nothing, proof.tec-make-a-document-and-an-unrelated-ask-do-nothing, proof.tec-not-understood-changes-nothing-and-offers-suggestions, proof.tec-clavia-never-publishes-shares-or-changes-the-owner, proof.tec-set-a-detail-and-ask-before-a-new-language, proof.tec-an-unclear-section-is-asked-not-guessed | done on templates-fe |
| task:legal-template-edit-with-chat-answer-other-asks-built-2 | api: undo() and the whose-words card | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-answer-other-asks.r.ask-undo | proof.tec-undo-asks-whose-words-when-someone-typed-since | done on templates-fe |
| task:legal-template-edit-with-chat-answer-other-asks-built-3 | api: fileWordingTurn() | frontend | fe:clavia/templates/api/chat.ts | legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording | proof.tec-use-a-files-wording-takes-only-what-is-asked | done on templates-fe |
| task:legal-template-edit-with-chat-answer-other-asks-built-4 | screen: Add (+) attaches a file to the message | frontend | fe:clavia/templates/chat/TemplateChatThread.tsx | legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording | proof.tec-use-a-files-wording-takes-only-what-is-asked | done on templates-fe |
| task:legal-template-edit-with-chat-answer-other-asks-built-5 | test: unit tests named after the proofs | test | fe:clavia/templates/api/chatGaps.test.ts | legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording, legal-template.edit-with-chat-answer-other-asks.r.ask-undo | proof.tec-use-a-files-wording-takes-only-what-is-asked, proof.tec-undo-asks-whose-words-when-someone-typed-since | done on templates-fe |
| task:legal-template-edit-with-chat-answer-other-asks-owed-1 | agent: the real Edit with Chat agent reads the ask | backend | new | legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template, legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood | proof.tec-a-question-about-the-template-changes-nothing, proof.tec-not-understood-changes-nothing-and-offers-suggestions | owed |
| task:legal-template-edit-with-chat-answer-other-asks-owed-2 | api: Placeholder Style from the chat (fix d.01) | frontend | new | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | proof.tec-set-a-detail-and-ask-before-a-new-language | owed |
| task:legal-template-edit-with-chat-answer-other-asks-owed-3 | automation: file read and set-detail from the chat | backend | new | legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording, legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | proof.tec-use-a-files-wording-takes-only-what-is-asked, proof.tec-set-a-detail-and-ask-before-a-new-language | owed |

## 4. Rows that need no build
None: every rule of this slice either has code on templates-fe (status done) or is owed above.

## 5. Read limits
None: the in-memory API reads one template whole; a template chat reads one attached file (legal-template.start-editing-with-chat.k.read-cap).

## 6. Notes for the person
- Proof rows are not run on QA: the unit tests only check the in-memory API. Every proof stays owed until the automations exist.
- Code differs from the book here: d.01 ask-change-a-detail; d.02 ask-something-clavia-never-does (today.md section 6). The book stands; the owed tasks fix the code.

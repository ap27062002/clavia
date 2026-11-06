---
id: tasks.legal-request-submit-with-ai-greeting
kind: tasks
slice: slice.legal-request-submit-with-ai-greeting
change: chg.2026-11-06.submit-with-ai-greeting-goes
planned_by: lb-485 dev agent
status: draft
---

# Tasks: slice.legal-request-submit-with-ai-greeting

## 1. Size
| measure | value | source |
|---|---|---|
| rows to cover | 1 | chg.md (screen.intake-list.new-with-ai) |
| build items | 1 | section 2 |
| layers | 1 | page (frontend only) |
| data moves | 0 | nothing stored changes |
| proofs | 0 | the book has no proofs.md row for this screen; the tester's steps in the PR are the check |

## 2. Tasks
| id | what | rows | side | entity | order |
|---|---|---|---|---|---|
| t.01 | Stop mounting `RequestGreeting` in AssistantScreen; remove the component and its `.lb-greeting*` CSS. Keep the opening's #389 behaviour as it is | screen.intake-list.new-with-ai | frontend | app/src/clavia/assistant/AssistantScreen.tsx | 1 |
| t.02 | Book: screen row, decision page, answered question, PM answer row, finding | screen.intake-list.new-with-ai, dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message, q.legal-request-the-submit-with-ai-greeting-goes | book | prd/ | 0 |
| t.03 | Browser check on http://localhost:5201 (lead): typed send, suggestion send, History reopen, slow start | screen.intake-list.new-with-ai | test | n/a | 2 |

## 3. Backend
None: no object, automation or agent changes, so nothing is linked to the solution.

## 4. Rows that need no build
| row | why |
|---|---|
| screen.intake-list.new-with-ai~legal-request.l.draft-case | the draft and its chat are made as before; the greeting was never stored |

---
id: tasks.legal-review-chat-send-from-the-question-page-edge
kind: tasks
slice: slice.legal-review-chat-send-from-the-question-page-edge
change: chg.2026-12-03.lb-2011-question-page-edge
planned_by: lb-build
status: done
---

# Tasks: slice.legal-review-chat-send-from-the-question-page-edge

This is a build-only slice on the frontend. The change touches one action page and reads it (it is not
changed), so `cases.md` holds 0 required grid rows — the action touches no link, no part-way state, no
history rule and no kind list — and `plan-tasks`' `start.py` has no rows to cover. The plan below is the
shape the merged build-only slices `slice.lb-1986-review-tables-list-foundation` and
`slice.lb-1711-extract-context-hint` use, one row per piece of the change.

On main the Start in chat page already exists (`CreateReviewTablePage.tsx`, question mode, routed at
`/review-tables/new` behind `LegalOnly`). An example question already sends at once, Send is already off with
an empty or spaces-only box, and the page's title, line, ask box, All sources and examples already read as the
book says. The one task is the missing draft on the question-first page; the rest are the proofs that the
already-true behaviour still holds.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | Review table start | feat.review-table-start.scope.question-first |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| (none) | (none) | no object, automation or AI agent changes: the Review Tables store is sample data in the app (the ticket's decision) | be: not touched | - |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:1 | `app/src/clavia/reviewTables/CreateReviewTablePage.tsx`: drop the `mode !== 'create'` gate from the draft effect so the question-first page writes what was typed to the same browser store under the signed-in person's key (`clavia.reviewTables.createDraft.<personId>`), and reads it back on mount (o.01, d.same-store-as-create) | frontend | screen (review question page) | none | proof: type words on the Start in chat page, leave without sending, come back, and the words are still in the box; another person never sees them | none | page | ua:test-author-agent | one store, one key | none |
| task:2 | Keep the example send and the off Send as they are on main: an example calls `sendQuestion(q)` at once through the same function a typed send uses, and Send's `disabled` stays `!sendIsOn(text, [])` (`sendIsOn` trims) | frontend | screen (review question page) | none | proof: with three spaces in the box Send is off and no new table appears on the Review tables list; an example press sends it at once | task:1 | page | ua:test-author-agent | one box, one press | none |
| task:3 | Keep the page's title `What do you want to find out?`, the line, the one ask box, All sources and the example questions drawn as the book says, on the `/review-tables/new` route behind `LegalOnly` | frontend | screen (review question page) | none | proof: the page's title, line, ask box, All sources and the examples read as the book says, and a Non-legal person cannot reach it | task:1 | page | ua:test-author-agent | one screen, one box | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| (none) | the change has 0 required grid rows (`list_rows.py`: 1 touched action, read only) | see legal-review-chat.send-from-the-question-page | n/a | n/a |

## 5. Read limits
| limit | where | reads | handled by |
|---|---|---|---|
| 10,000 documents per table (target.review-table-documents-limit) | the search a press runs | the sample store's documents (a handful) | the page sends one question per press; it holds no document list and cannot exceed the limit |

## 6. Notes for the person
None: the slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test Studio
case. The page's press is one send per press, so the 10,000-document target is untouched.

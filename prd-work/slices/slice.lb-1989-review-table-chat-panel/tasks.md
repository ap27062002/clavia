---
id: tasks.lb-1989-review-table-chat-panel
kind: tasks
slice: slice.lb-1989-review-table-chat-panel
change: chg.2026-12-03.lb-1989-review-table-chat-panel
planned_by: lb-build
status: draft
---

# Tasks: slice.lb-1989-review-table-chat-panel

This is a build-only slice on the frontend: the change touches three action pages of the book but adds no
grid row of its own, so `cases.md` holds two ripple rows and no action row, and `plan-tasks`' `start.py`
refuses for want of an agreed proof row. The plan below is the same shape the merged build-only slices
`slice.lb-1986-review-tables-list-foundation` and `slice.lb-1711-extract-context-hint` use, one row per piece
of the change. Everything it builds reads and writes `app/src/data/reviewTables.ts` over
`app/src/data/reviewTablesSample.ts`; there is no backend.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | The store gains the chat's reply shape and a readings reader: `app/src/data/reviewTables.ts` — `ChatReply` (words, cited cells, suggestions, table effect) over `chatReplies`, and `listReadings`/`aReading` so a running reading can be drawn; `app/src/data/reviewTablesSample.ts` gains the sample intro reply and the sample reading; `app/src/data/reviewTables.test.ts` covers the new reads and the reply shape | UI | feat.review-table-chat, feat.review-table-reading | proof.review-table-chat-reply-carries-citations-and-suggestions (to be written by write-proofs for feat.review-table-chat) | this PR |
| task.2 | The chat column `app/src/clavia/reviewTables/ReviewTableChat.tsx`: the header with the table's name and × Close chat, the first-open intro turn (Read the review table; 59 documents, 7 columns, 1 verified, 65 need review, 1 flagged; the 3-new-documents note; Ask about what the table shows…), the answer with underlined document citations, up to three Suggestions whose press sends them as a user bubble, the question card and the offer card, the reading row (pulsing dot, Reading the table…, Stop), and the × Close chat / Show chat toggle that keeps the chat as it was | UI | feat.review-table-chat, feat.review-table-chat-answers, feat.review-table-reading, legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | proof.review-table-chat-opens-beside-the-table (to be written by write-proofs for feat.review-table-chat) | this PR |
| task.3 | The ask box in `ReviewTableChat.tsx`, drawn with the app's own `Composer` (`@/clavia/chat/Composer`): the placeholder `Ask about the table, or tell Clavia what to change…`, the + menu, Auto, the round Send greyed while empty, Enter sends, Shift+Enter breaks the line, and the box growing to about 160px | UI | screen.composer.send, feat.review-table-chat | proof.review-table-chat-ask-box-sends-and-breaks-the-line (to be written by write-proofs for feat.review-table-chat) | this PR |
| task.4 | The two sample chat changes in `ReviewTableChat.tsx`: `Add a column for termination for convenience` (its step line and the column added through `addColumn`, with Undo) and `Sync the 3 new documents` (its step line and the documents added through `addRow`), and the citation press that opens the document beside the chat with the cited passage highlighted and ‹ Table returning | UI | feat.review-table-chat-changes, feat.review-table-chat-answers, legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card | proof.review-table-chat-changes-change-the-table (to be written by write-proofs for feat.review-table-chat-changes) | this PR |
| task.5 | `ReviewTablePage.tsx` becomes the host: the table in a rounded card on the right, the chat on the left (hidden from the list's Open, shown again with Show chat), and the document view in the table's place when a citation opens it; `app/src/clavia/reviewTables/reviewTables.css` gains the chat column's classes; `app/src/App.tsx` keeps the route | UI | screen.review-table, feat.review-table-screen.scope.opening, legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | proof.review-table-opens-beside-its-chat (to be written by write-proofs for feat.review-table-screen) | this PR |
| task.6 | The chat column's own DOM tests beside the screen (`ReviewTableChat.dom.test.ts`): the intro turn's counts and note, pressing a suggestion, the reading row with Stop, the Close chat / Show chat toggle coming back as it was, and the two chat changes reading back on the table | UI | feat.review-table-chat, feat.review-table-chat-changes, feat.review-table-reading | proof.review-table-chat-changes-change-the-table (to be written by write-proofs for feat.review-table-chat-changes) | this PR |

## Not run
None: this slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test Studio
case. Review mode is another ticket, so the chat's Start review suggestion is an entry point only.

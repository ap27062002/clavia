---
id: tasks.slice.legal-review-reading-read-the-rest-edge
kind: tasks
slice: slice.legal-review-reading-read-the-rest-edge
change: chg.2026-12-04.lb-1894-read-the-rest-of-a-stopped-reading
planned_by: lb-build
status: draft
---

# Tasks: slice.legal-review-reading-read-the-rest-edge

This is a build-only slice: the change touches one action page of the book but adds no grid row of its own, so
`cases.md` holds the book's own ripple rows and no action row. Everything it builds reads and writes
`app/src/data/reviewTables.ts` over `app/src/data/reviewTablesSample.ts`; there is no backend and no tenant asset.
The book's own rule for when it is built, legal-review-reading.start.r.one-reading-at-a-time-per-table, is not this
slice's to change, so the new reading only joins the readings the store already keeps.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | The reading's shape gains what a rest needs, in `app/src/data/reviewTablesSample.ts`: `ReviewTableReading.kind` (the book's own kind names, `read-the-rest` among them) and `continuesReadingId` (the stopped reading a rest continues), so a press has something to look up | UI | legal-review-reading.f.kind | proof a read-the-rest reading records its kind and the stopped reading it continues | this PR |
| task.2 | The store's read-the-rest start, in `app/src/data/reviewTables.ts` beside `startChatReading`/`advanceChatReading`/`stopChatReading`: work out N as the stopped reading's own columns for the rows it did not reach, leaving out the rows and columns removed since the Stop and the cells another reading has written since; start ONE reading of kind `read-the-rest` only when no reading of that rest is running or done for that stopped reading; return the existing one otherwise | UI | legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since, legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | proof the rest reads what is left once and a second press starts nothing | this PR |
| task.3 | The store's reader for a stopped reading's rest, in `app/src/data/reviewTables.ts`: what the button counts and whether it is still offered, so the chat can draw `Read the other N` and drop it once the rest is read | UI | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | proof the button reads `Read the other 39`, then `Read the other 36`, and goes once its rest is read | this PR |
| task.4 | The chat's reading row, in `app/src/clavia/reviewTables/ReviewTableChat.tsx`: draw `Read the other N` under `Stopped after N of M` on a stopped reading, press it through the store's own start, keep the one reading row the chat ticks, and stop drawing the button once its rest is read | UI | screen.review-chat-reading-row.read-the-rest, legal-review-reading.read-the-rest.t.read-the-other-n | proof the chat offers Read the other 36 after the row and the column removals, and shows Reading N of 36 with Stop once pressed | this PR |
| task.5 | The unit tests beside the store, `app/src/data/reviewTables.test.ts`: a stopped reading at 20 of 59 offers 39; two presses start one reading; a press after the rest is Done starts none; with 2 rows removed and one row re-run since the Stop, the count is 36 and the re-run's row is left out | UI | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice, legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since | proof the reported case reads back one reading per document | this PR |
| task.6 | The chat row's DOM test, in `app/src/clavia/reviewTables/ReviewTableChat.dom.test.ts`: the stopped row shows its words and Read the other N, the press draws the running row, and the button is gone once the rest is read | UI | legal-review-reading.read-the-rest.t.read-the-other-n, legal-review-reading.read-the-rest.x.grace-and-matt-both-press | proof the row reads as the book's screen-text row says | this PR |

## Not run
None: this slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test Studio case.
The who-may rule of the same action page (legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading) is
another slice, and the sample store's one in-memory copy means the click reaches no server check here.

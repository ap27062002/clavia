---
slice: slice.repository-end-date-list-and-menu
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-845
made_at: 2026-11-15T09:30:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: the Repository list shows an End date the document no longer holds, and the End date menu looks unlike the design (Atlas LB-845, LB-846, LB-847, LB-855)

Read on branch repo-end-date, off main (commit 250b4b87).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.set-end-date.r.clear-empties-the-end-date.list-reads-again | rule-differs | legal-repository-document.set-end-date.r.clear-empties-the-end-date | after a save only the details page reads again; the list keeps its old answer for 30 seconds |
| rule-differs:legal-repository-document.r.a-custom-range-includes-both-ends.menu-look | rule-differs | legal-repository-document.r.a-custom-range-includes-both-ends | the Custom range… row and calendar look unlike the design |

## 2. What the code does now

- **The filter is right for the stored data.** `Legal Repository | List` (`6af6f0d52b51f02afcc9084b`)
  puts a document in a window from its own stored End date only:
  `be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "e.isAfter(today.plusDays(90)) ? 'later' : 'next90'"`,
  and a range includes both ends (`!day(r.endDate).isBefore(from) && !day(r.endDate).isAfter(to)`).
  The chip counts skip the End date chip itself, so they do not move when a window is ticked.
- **QA, 15 Nov.** The Birch Labs DPA (`e_6af8bd87557699707fbc1a98`, signed and added today, Renewal
  Auto) holds no End date: List's raw answer gives `endDate: ""` and its details page reads "Set".
  List's End date counts are next 90 days 1 (Northfield, 3 Feb 2027), Later 3, No end date 7. So
  "1 Nov – 30 Nov" rightly finds nothing, and the 30 Nov 2026 QA saw was an older answer.
- **Where the older answer came from.** The SDK keeps every read for 30 seconds
  (`staleTime: 3e4`). After a save on the details page only the document is read again:
  `fe:clavia/repository/RepositoryDocumentPage.tsx "void doc.refetch()"`. Going back within 30
  seconds draws the list's kept answer: the old End date, status and chip counts. A new sort,
  grouping or filter is a new read and shows the truth, which is why the same document read
  "30 Nov 2026" grouped and "—" sorted by Name (LB-846), and why the counts changed once an option
  was picked (LB-847).
- **Reproduced on UAT (localhost, main).** "Leave 10 RTHREE": Today on its End date, then Clear,
  then back to the list within 3 seconds: the details page read "Set" and the list row still read
  "15 Nov 2026".
- **The End date menu (LB-855).** The Custom range… row drew a checkbox; the calendar title read
  `MONTHS_SHORT` ("Nov 2026"), the weekdays Intake's `WEEKDAYS` ("Mo Tu We"); Back was
  `pb-btn` (bordered); Apply went back to the option list (`setView('list')`).

## 3. The fix

- `useRepositoryUpdate`'s save marks every read of `Legal Repository | List` out of date
  (`isRepositoryListRead`) as soon as the server answers, so the list (and its group batches, the
  Counterparty names and the switcher) reads again.
- The Custom range… row: a calendar icon, the words (or the range), and a ›; the calendar title in
  full ("November 2026"), one-letter weekdays M T W T F S S, Back as a text link (`mx-link`), and
  Apply closes the menu.
- No automation and no stored data change.

## 4. Known, not fixed here

- Who cleared the QA document's End date is not known from here (QA's orbit is not reachable from
  this checkout). The fix makes the list follow whatever the document holds.
- Delete on the list keeps its own row hiding; it is not changed.

## 5. Why the book missed it

The book did not miss it: legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared
and .x.a-dpa-gets-its-end-date read the change back on the list. The proof row
proof.repository-details-end-date-cleared checks the details page only and has not been run
(write-proofs dropped the example's list read-back; prove never ran the row). See
f.2026-11-15-lb-846-list-kept-an-old-answer.

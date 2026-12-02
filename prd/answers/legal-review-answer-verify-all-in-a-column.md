---
id: book.answer-legal-review-answer-verify-all-in-a-column
kind: generated
title: What happens when someone does this: Verify every answer left in a column
status: generated
---

# What happens when: Verify every answer left in a column

Action `legal-review-answer.verify-all-in-a-column`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/verify-all-in-a-column.md](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Verify all in this column; off while no answer is left that it can verify" on Column menu (ours: the column menu, after Run again); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the verified it kind on Answer history events; the Verified — a person has checked it against the document kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-column-menu.verify-all-in-this-column`.
- **Its own rules:** 5 (4 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A column's menu has Verify all in this column (dec.2026-12-02.verify-all-in-this-column). A person who may review
answers presses it, and every answer left in that column that can be verified is verified by them at once: the
answers Verify all would take (legal-review-answer.c.verify-all-takes-it), on every row the person may review. Answers
with two possible answers, empty answers, flagged answers, unreadable cells and Not run cells are left for a person to
look at one by one. "N answers verified." shows with Undo, as for Verify all in the document view
(legal-review-answer.verify-all). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/verify-all-in-a-column.md](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md))

## 2. Rules it follows

#### legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column · Verify all in this column verifies every answer left in it
**When** a person who may review at least one row presses Verify all in this column on a column's menu, **the system shall** set Verified, by that person today, every answer of that column that Verify all takes (legal-review-answer.c.verify-all-takes-it: Not yet verified, with no two possible answers, not Not found or Not applicable, not Unreadable), on every row of the table they may review (legal-review-table.c.may-review-the-row: every row for the owner, Edit and Legal Admins, their own rows for a Review person), whether or not their filter shows the row; end those answers' Needs review marks; leave every other answer, value, reasoning and citation as it is; give each answer it verified its own History line legal-review-answer.verify.t.history-verified; then its message legal-review-answer.verify-all-in-a-column.t.n-answers-verified appears, with Undo, and legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first after it if a two-reading answer was skipped.
- Status: decided.
- Uses the test [legal-review-answer.c.verify-all-takes-it](../part-10-review-tables/legal-review-answer/00-about.md) (taken by Verify all): the answer is Not yet verified, has no two possible answers, is not empty (Not found, Not applicable), and its cell is not Unreadable
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.verify-all-in-a-column.x.grace-verifies-renewal-date: Given Grace owns Supplier renewals (6 rows); her filter shows 5 of them; its Renewal date answers are: 3 Not yet verified (one with Needs review, one on the row her filter hides), 1 Flagged, 1 with two possible answers, and Orion lease's cell Unreadable. When Grace opens Renewal date's menu and presses Verify all in this column, then presses Undo, then presses it again. Then the 3 Not yet verified answers are Verified by Grace, the hidden row's too; the Needs review mark is gone; the Flagged answer, the two-reading answer and Orion's cell are as they were; the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo; Undo makes the 3 Not yet verified again, Needs review back on its one; read back: after the second press Grace reloads the table; the 3 cells show the Verified mark, and the footer counts 3 more verified.
- Example legal-review-answer.verify-all-in-a-column.x.lena-verifies-her-rows: Given Lena has Review on Supplier renewals, with Pylon MSA and Ridge DPA assigned to her; Sam has View; Notice period is Not yet verified on all 6 rows. When Lena presses Verify all in this column on Notice period; Sam opens the same menu, and a call is sent in his name. Then only Pylon's and Ridge's Notice period are Verified by Lena; the other 4 stay Not yet verified; Sam's menu has no Verify all in this column, and the server refuses his call; read back: Grace reloads the table; Notice period shows 2 Verified marks, both by Lena in History.

#### legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it · Only who may review answers sees Verify all in this column
**If** a person may review no row of the table (View; Review with no row assigned to them; anyone while the table is Archived), **then the system shall** show them no Verify all in this column, and refuse the call on the server; for a Review person the call takes only their own rows (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer).
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-answer.verify-all-in-a-column.x.lena-verifies-her-rows: Given Lena has Review on Supplier renewals, with Pylon MSA and Ridge DPA assigned to her; Sam has View; Notice period is Not yet verified on all 6 rows. When Lena presses Verify all in this column on Notice period; Sam opens the same menu, and a call is sent in his name. Then only Pylon's and Ridge's Notice period are Verified by Lena; the other 4 stay Not yet verified; Sam's menu has no Verify all in this column, and the server refuses his call; read back: Grace reloads the table; Notice period shows 2 Verified marks, both by Lena in History.

#### legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify · Nothing left to verify in the column
**While** no answer of the column is left for it to take on the rows the person may review, **the system shall** show Verify all in this column off in the column menu, and refuse such a call on the server, changing nothing.
- Status: decided.
- Uses the test [legal-review-answer.c.verify-all-takes-it](../part-10-review-tables/legal-review-answer/00-about.md) (taken by Verify all): the answer is Not yet verified, has no two possible answers, is not empty (Not found, Not applicable), and its cell is not Unreadable
- Example legal-review-answer.verify-all-in-a-column.x.nothing-left: Given every answer of Governing law is Verified or Flagged. When Matt opens Governing law's menu. Then on the recommended option, Verify all in this column shows off, and pressing it changes nothing; read back: Matt reloads the table; no answer of Governing law has changed.

#### legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified · Undo puts back only the answers it verified
**When** the person's Undo reaches the server within the message's 10 seconds (legal-review-table.r.undo-stays-10-seconds), **the system shall** return only the answers this act verified in the column to Not yet verified, Needs review marks included, leaving every other answer of the column untouched.
- Status: decided.
- Example legal-review-answer.verify-all-in-a-column.x.grace-verifies-renewal-date: Given Grace owns Supplier renewals (6 rows); her filter shows 5 of them; its Renewal date answers are: 3 Not yet verified (one with Needs review, one on the row her filter hides), 1 Flagged, 1 with two possible answers, and Orion lease's cell Unreadable. When Grace opens Renewal date's menu and presses Verify all in this column, then presses Undo, then presses it again. Then the 3 Not yet verified answers are Verified by Grace, the hidden row's too; the Needs review mark is gone; the Flagged answer, the two-reading answer and Orion's cell are as they were; the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo; Undo makes the 3 Not yet verified again, Needs review back on its one; read back: after the second press Grace reloads the table; the 3 cells show the Verified mark, and the footer counts 3 more verified.

#### legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none · It lands for every answer, or for none
**If** one answer of the column cannot be written, **then the system shall** leave the column as q.legal-review-answer-many-answers-land-together settles for every act that changes many answers at once.
- Status: unknown; open: q.legal-review-answer-many-answers-land-together.
- Example legal-review-answer.verify-all-in-a-column.x.one-write-fails: Given Verify all in this column on Fees will verify 40 answers; the write of one fails. When Grace presses it. Then on the recommended option of q.legal-review-answer-many-answers-land-together, none of the 40 is Verified, and a message says the answers could not be verified; read back: Grace reloads the table; the 40 cells are as before.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- verified it (kind.legal-review-answer-event.verified): the verified it kind on Answer history events. Home: [kind.legal-review-answer-event.verified](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Verified — a person has checked it against the document (kind.legal-review-cell-status.verified): the Verified — a person has checked it against the document kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.verified](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- verified it (kind.legal-review-answer-event.verified). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. The values in bold are contract terms read from the document, not personal data. What a line copies and how long it stays is dec.2026-11-30.answer-history-lives-as-long-as-the-answer; where it is stored is the developers'. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer, erased with the row, the column or the table (dec.2026-11-30.answer-history-lives-as-long-as-the-answer).
- A person's history row of type verified it (kind.legal-review-answer-event.verified); see [kind.legal-review-answer-event.verified](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **call-fails**: [legal-review-answer.verify-all-in-a-column.x.one-write-fails](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md). Given Verify all in this column on Fees will verify 40 answers; the write of one fails. When Grace presses it. Then on the recommended option of q.legal-review-answer-many-answers-land-together, none of the 40 is Verified, and a message says the answers could not be verified; read back: Grace reloads the table; the 40 cells are as before.
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, it copies nothing; a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (decided).
- **empty-input**: [legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md) · Nothing left to verify in the column (decided).
- **input-while-busy**: n/a, it sends nothing out and calls no model; a second press while the first lands takes only what is still left (legal-review-answer.r.two-review-acts-at-once).
- **outside**: n/a, it changes answers in the app; nothing is sent and no one is notified.
- **part-done**: [legal-review-answer.verify-all-in-a-column.r.all-the-answers-land-or-none](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md) · It lands for every answer, or for none (unknown; open: q.legal-review-answer-many-answers-land-together).
- **read-cap**: n/a, it reads one column's answers, at most one per row and so at most 10,000 (legal-review-table.r.at-most-10000-documents), all of them.
- **read-only**: [legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md) · Only who may review answers sees Verify all in this column (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (decided).
- **server-check**: [legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md) · Only who may review answers sees Verify all in this column (decided).
- **time**: [legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md) · Undo puts back only the answers it verified (decided).
- **who-may**: [legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md) · Only who may review answers sees Verify all in this column (decided).

## 8. Where the screen says something else

- screen.review-column-menu.verify-all-in-this-column shows: N answers verified. (1 answer verified. for one). What really happens: N answers of this column, on the rows the person may review, were Not yet verified and are now Verified by this person; flagged, empty, unreadable, Not run and two-reading answers were left; Undo for 10 seconds puts back exactly those N (rule [legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md)).
- screen.review-column-menu.verify-all-in-this-column shows: One answer has two possible answers; pick one first. (N answers have two possible answers; pick one for each first. for two or more). What really happens: the answers with two readings were left Not yet verified; Use on one of them picks it and verifies it (rule [legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-answer-many-answers-land-together](../part-10-review-tables/legal-review-answer/verify-all.md) (two-way door, open): Verify all, Verify all in this column and a bulk edit by chat each change several answers in one act. If the write of one of them fails, what is left? If no answer: nothing: all land together or none does, and a message says the answers could not be changed.
- [q.legal-review-answer-verify-all-in-a-column-with-nothing-left](../part-10-review-tables/legal-review-answer/verify-all-in-a-column.md) (two-way door, answered): A person opens a column's menu when no answer of that column is left that Verify all in this column could take on the rows they may review. What does the menu show? If no answer: Verify all in this column shows off, and pressing it does nothing.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

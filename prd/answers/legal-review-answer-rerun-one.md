---
id: book.answer-legal-review-answer-rerun-one
kind: generated
title: What happens when someone does this: Re-run one answer
status: generated
---

# What happens when: Re-run one answer

Action `legal-review-answer.rerun-one`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/rerun-one.md](../part-10-review-tables/legal-review-answer/rerun-one.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Re-run; not on an unreadable row" on Cell card (ours: the card's header tools, after History); the action Ask Clavia in the table's chat to re-run a column, a row or one answer.
- **Where the code starts it:** `screen.review-cell-card.rerun`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A person who may review the row presses Re-run on an answer's card, or asks the chat to read one answer again
(legal-review-reading.rerun-from-chat, after its confirm card). Clavia reads that one answer again, in place: the
answer shows "Reading the contract again…" and then its outcome under it, with no message and no toolbar box.
What the new reading does to the answer is legal-review-answer.reread, which this action starts for one cell.
There is no Re-run on an Unreadable row. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/rerun-one.md](../part-10-review-tables/legal-review-answer/rerun-one.md))

## 2. Rules it follows

#### legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message · One answer is read again in place, with no message
**When** a person who may review the row presses Re-run on an answer's card, **the system shall** show legal-review-answer.rerun-one.t.reading-again in place of the answer, start legal-review-answer.reread for that one cell as a reading of its own that waits its turn like every reading of the table (legal-review-reading.start.r.one-reading-at-a-time-per-table), leave the answer's value, review state, flag, verification, reasoning, citations and marks to that re-read, and then show the outcome under the answer (legal-review-answer.reread.r.the-outcome-shows-under-the-answer), with no message and no toolbar box.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.rerun-one.x.lena-reruns-pylons-notice-period: Given Lena has Review; Pylon MSA is hers; its Notice period reads 60 days, Not yet verified; no other reading runs on the table. When Lena presses Re-run on the card. Then the answer shows Reading the contract again… in place; no message shows and no box appears in the toolbar; the new reading is 90 days: the answer reads 90 days with Needs review, and the line Answer updated with Undo shows under it; read back: Lena closes the card and reopens it; the answer reads 90 days, and History's newest line reads Clavia re-ran it: now reads 90 days.

#### legal-review-answer.rerun-one.r.not-on-an-unreadable-row · No Re-run on an unreadable row
**If** the answer's cell is Unreadable, **then the system shall** show no Re-run on its card and refuse a re-run call for it on the server; the way to read such a row again is Upload a better copy (legal-review-row.upload-a-better-copy).
- Status: decided.
- Example legal-review-answer.rerun-one.x.orion-has-no-rerun: Given every cell of Orion lease is Unreadable. When Grace opens one of its cards, and a re-run call for it reaches the server. Then the card shows no Re-run; the call is refused and nothing is read.
- Example legal-review-answer.rerun-one.x.lena-reruns-pylons-notice-period: Given Lena has Review; Pylon MSA is hers; its Notice period reads 60 days, Not yet verified; no other reading runs on the table. When Lena presses Re-run on the card. Then the answer shows Reading the contract again… in place; no message shows and no box appears in the toolbar; the new reading is 90 days: the answer reads 90 days with Needs review, and the line Answer updated with Undo shows under it; read back: Lena closes the card and reopens it; the answer reads 90 days, and History's newest line reads Clavia re-ran it: now reads 90 days.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, it copies nothing; a re-run reads the same cell again.
- **deleted-link**: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?
- **empty-input**: n/a, Re-run takes no input; it acts on the answer whose card is open, an empty answer (Not found, Not applicable) included.
- **outside**: n/a, it sends nothing out itself; the re-read it starts reads the file with the model (legal-review-answer.reread, its outside case).
- **read-cap**: n/a, it reads one answer and its one row; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: n/a, the re-read starts when its reading's turn comes; no timer or date changes it.
- **unreadable**: [legal-review-answer.rerun-one.r.not-on-an-unreadable-row](../part-10-review-tables/legal-review-answer/rerun-one.md) · No Re-run on an unreadable row (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-cell-card.rerun shows: Reading the contract again…. What really happens: Clavia is reading this one answer again from the row's file; when it is done, its outcome shows under the answer (rule [legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message](../part-10-review-tables/legal-review-answer/rerun-one.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).

## 10. Open questions on the way

- [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md) (two-way door, open): A column or a row a reading has not finished is removed while the reading runs. What happens to the reading? If no answer: the removed cells leave the reading and its total drops; the rest goes on.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

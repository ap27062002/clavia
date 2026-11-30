---
id: legal-review-answer.rerun-one
kind: action
thing: legal-review-answer
verb: update
title: Re-run one answer
feature: feat.review-table-reading.scope.rerun
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.rerun]
started_by: [legal-review-reading.rerun-from-chat]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Re-run one answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-rerun-one.md](../../answers/legal-review-answer-rerun-one.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person who may review the row presses Re-run on an answer's card, or asks the chat to read one answer again
(legal-review-reading.rerun-from-chat, after its confirm card). Clavia reads that one answer again, in place: the
answer shows "Reading the contract again…" and then its outcome under it, with no message and no toolbar box.
What the new reading does to the answer is legal-review-answer.reread, which this action starts for one cell.
There is no Re-run on an Unreadable row. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message · One answer is read again in place, with no message
**When** a person who may review the row presses Re-run on an answer's card, **the system shall** show legal-review-answer.rerun-one.t.reading-again in place of the answer, start legal-review-answer.reread for that one cell as a reading of its own that waits its turn like every reading of the table (legal-review-reading.start.r.one-reading-at-a-time-per-table), leave the answer's value, review state, flag, verification, reasoning, citations and marks to that re-read, and then show the outcome under the answer (legal-review-answer.reread.r.the-outcome-shows-under-the-answer), with no message and no toolbar box.

```rule
id: legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message
ears: event
uses: [legal-review-table.c.may-review-the-row, legal-review-answer.reread, legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-reading.start.r.one-reading-at-a-time-per-table]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.rerun-one.x.lena-reruns-pylons-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- **One answer** (the card's Re-run): the answer shows "
  - pm:request-2026-11-30-review-tables.md " in place, then its outcome. No message."
  - pm:request-2026-11-30-review-tables.md "- One reading runs at a time per table; others wait ("
```

A Review person may re-run one answer on their own rows (legal-review-table.c.may-review-the-row); re-running a
column, a row or several rows is for the owner, Edit and Legal Admins (legal-review-reading.rerun).

#### legal-review-answer.rerun-one.r.not-on-an-unreadable-row · No Re-run on an unreadable row
**If** the answer's cell is Unreadable, **then the system shall** show no Re-run on its card and refuse a re-run call for it on the server; the way to read such a row again is Upload a better copy (legal-review-row.upload-a-better-copy).

```rule
id: legal-review-answer.rerun-one.r.not-on-an-unreadable-row
ears: unwanted
uses: [legal-review-answer.f.unreadable, legal-review-row.upload-a-better-copy]
cases: [server-check]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.rerun-one.x.orion-has-no-rerun, legal-review-answer.rerun-one.x.lena-reruns-pylons-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Re-run** — this answer only (15.6); not on an unreadable row. While it reads, the answer shows "
```

## 3. Examples

```example
id: legal-review-answer.rerun-one.x.lena-reruns-pylons-notice-period
rules: [legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message, legal-review-answer.rerun-one.r.not-on-an-unreadable-row]
case: happy path
states: [legal-review-reading.s.running]
given:
  - Lena has Review; Pylon MSA is hers; its Notice period reads 60 days, Not yet verified; no other reading runs on the table
when: Lena presses Re-run on the card
then:
  - the answer shows Reading the contract again… in place; no message shows and no box appears in the toolbar
  - the new reading is 90 days: the answer reads 90 days with Needs review, and the line Answer updated with Undo shows under it
  - read back: Lena closes the card and reopens it; the answer reads 90 days, and History's newest line reads Clavia re-ran it: now reads 90 days
proof: none
```

```example
id: legal-review-answer.rerun-one.x.orion-has-no-rerun
rules: [legal-review-answer.rerun-one.r.not-on-an-unreadable-row]
case: n/a: a refusal
states: []
given:
  - every cell of Orion lease is Unreadable
when: Grace opens one of its cards, and a re-run call for it reaches the server
then:
  - the card shows no Re-run
  - the call is refused and nothing is read
proof: none
```

## 4. Ripple
None: it starts a re-read of one answer and changes no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.rerun-one.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-answer.rerun-one.k.copy | copy | n/a: it copies nothing; a re-run reads the same cell again |
| legal-review-answer.rerun-one.k.outside | outside | n/a: it sends nothing out itself; the re-read it starts reads the file with the model (legal-review-answer.reread, its outside case) |
| legal-review-answer.rerun-one.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.rerun-one.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.rerun-one.k.time | time | n/a: the re-read starts when its reading's turn comes; no timer or date changes it |
| legal-review-answer.rerun-one.k.empty-input | empty-input | n/a: Re-run takes no input; it acts on the answer whose card is open, an empty answer (Not found, Not applicable) included |
| legal-review-answer.rerun-one.k.deleted-link | deleted-link | legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read |
| legal-review-answer.rerun-one.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.rerun-one.k.read-cap | read-cap | n/a: it reads one answer and its one row; no list of rows is read |
| legal-review-answer.rerun-one.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.rerun-one.k.unreadable | unreadable | legal-review-answer.rerun-one.r.not-on-an-unreadable-row |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.rerun-one.t.reading-again | screen.review-cell-card.rerun | Reading the contract again… | Clavia is reading this one answer again from the row's file; when it is done, its outcome shows under the answer | legal-review-answer.rerun-one.r.reads-again-in-place-with-no-message | n/a: no code yet |

## 8. Open questions
None on this page.

---
id: book.answer-legal-review-answer-choose-an-answer
kind: generated
title: What happens when someone does this: Choose one of two possible answers
status: generated
---

# What happens when: Choose one of two possible answers

Action `legal-review-answer.choose-an-answer`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/choose-an-answer.md](../part-10-review-tables/legal-review-answer/choose-an-answer.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Use, under each of two possible answers with its clause and page" on Cell card (ours: the card's answer, when there are two possible answers); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the chose <X> from <clause>, and verified it (one of two possible answers) kind on Answer history events; the Verified — a person has checked it against the document kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-cell-card.use`.
- **Its own rules:** 3 (2 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

When Clavia found two readings the document allows (legal-review-answer.f.two-answers), the card shows each with
its clause and page, and Use under each, and Verify is off (legal-review-answer.verify.r.off-on-two-possible-answers).
A person who may review the row presses Use on one: it becomes the answer and is verified by them, and the other
reading goes. "Answer chosen and verified." shows with Undo, which puts back only that answer with its two
choices. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/choose-an-answer.md](../part-10-review-tables/legal-review-answer/choose-an-answer.md))

## 2. Rules it follows

#### legal-review-answer.choose-an-answer.r.use-chooses-and-verifies · Use makes one reading the answer and verifies it
**When** a person who may review the row presses Use on one of two possible answers, **the system shall** make that reading the answer, empty legal-review-answer.f.two-answers, set it Verified by that person today, end its Needs review mark and remove any flag, keep Clavia's reasoning and citations and the unreadable mark as they are, show the message legal-review-answer.choose-an-answer.t.chosen with Undo, and write the History line legal-review-answer.choose-an-answer.t.history-chose.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.choose-an-answer.x.grace-uses-90-days: Given Brightline's Notice period holds two possible answers, 60 days (clause 9.1, page 4) and 90 days (Schedule 2, page 18), with Needs review; Verify is off; Notice deadline mentions @Notice period; Brightline's Notice deadline is Not yet verified. When Grace presses Use under 90 days. Then the answer reads 90 days, Verified by Grace; the two choices and the Needs review mark are gone; the message Answer chosen and verified. shows with Undo; History's newest line reads You chose 90 days from Schedule 2, and verified it; Brightline's Notice deadline gets the Needs review mark; read back: Matt reloads the table; Brightline's cell shows 90 days with the Verified mark, not 60 days or 90 days.

#### legal-review-answer.choose-an-answer.r.undo-puts-back-only-that-answer · Undo puts back only that answer, with its two choices
**When** a person presses Undo on the Answer chosen and verified message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that puts back only that answer as it was: both readings with Use, Not yet verified with its Needs review mark, and its flag if it had one; no other answer of the row changes.
- Status: decided.
- Example legal-review-answer.choose-an-answer.x.grace-undoes-the-use: Given Grace has just used 90 days on Brightline's Notice period; Brightline's Renewal date was verified earlier by Matt. When Grace presses Undo. Then the Notice period shows 60 days or 90 days again, each with Use, Not yet verified with Needs review; the Renewal date stays Verified by Matt; read back: Grace reopens the card; both readings and their Use buttons are there, and Verify is off.

#### legal-review-answer.choose-an-answer.r.a-chosen-answer-and-edited-by-hand · Is a chosen answer edited by hand
**When** an answer is chosen with Use, **the system shall** set or leave legal-review-answer.f.edited-by-hand as q.legal-review-answer-use-counts-as-an-edit settles; either way the answer is Verified, so a later re-run that reads differently waits for Accept or Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits).
- Status: unknown; open: q.legal-review-answer-use-counts-as-an-edit.
- Example legal-review-answer.choose-an-answer.x.grace-uses-90-days: Given Brightline's Notice period holds two possible answers, 60 days (clause 9.1, page 4) and 90 days (Schedule 2, page 18), with Needs review; Verify is off; Notice deadline mentions @Notice period; Brightline's Notice deadline is Not yet verified. When Grace presses Use under 90 days. Then the answer reads 90 days, Verified by Grace; the two choices and the Needs review mark are gone; the message Answer chosen and verified. shows with Undo; History's newest line reads You chose 90 days from Schedule 2, and verified it; Brightline's Notice deadline gets the Needs review mark; read back: Matt reloads the table; Brightline's cell shows 90 days with the Verified mark, not 60 days or 90 days.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- chose <X> from <clause>, and verified it (one of two possible answers) (kind.legal-review-answer-event.chose-one-of-two): the chose <X> from <clause>, and verified it (one of two possible answers) kind on Answer history events. Home: [kind.legal-review-answer-event.chose-one-of-two](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Verified — a person has checked it against the document (kind.legal-review-cell-status.verified): the Verified — a person has checked it against the document kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.verified](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- chose <X> from <clause>, and verified it (one of two possible answers) (kind.legal-review-answer-event.chose-one-of-two). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type chose <X> from <clause>, and verified it (one of two possible answers) (kind.legal-review-answer-event.chose-one-of-two); see [kind.legal-review-answer-event.chose-one-of-two](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, Use copies nothing; a duplicated table reads its answers again (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: n/a, Use takes no input; it shows only under one of two readings, and picks that one.
- **outside**: n/a, it changes one answer in the app; nothing is sent and no one is notified.
- **read-cap**: n/a, it reads one answer and its one row, to know who may act; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.choose-an-answer.r.undo-puts-back-only-that-answer](../part-10-review-tables/legal-review-answer/choose-an-answer.md) · Undo puts back only that answer, with its two choices (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-cell-card.use shows: Answer chosen and verified.. What really happens: the reading under the Use pressed is now the answer, Verified by this person, and the other reading is gone; Undo for 10 seconds puts both back (rule [legal-review-answer.choose-an-answer.r.use-chooses-and-verifies](../part-10-review-tables/legal-review-answer/choose-an-answer.md)).
- screen.review-side-panel.tab-history shows: chose <X> from <clause>, and verified it. What really happens: History's line for Use: which reading was kept, where in the document it was read, and that it was verified (rule [legal-review-answer.choose-an-answer.r.use-chooses-and-verifies](../part-10-review-tables/legal-review-answer/choose-an-answer.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.
- [q.legal-review-answer-use-counts-as-an-edit](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person picks one of two possible answers with Use. Does that count as an answer edited by hand, so that a later re-run that reads differently waits for Accept or Reject? If no answer: no: Use keeps one of Clavia's readings, and the answer is Verified, which already makes a different re-run wait.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

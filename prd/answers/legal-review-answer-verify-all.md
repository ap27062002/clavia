---
id: book.answer-legal-review-answer-verify-all
kind: generated
title: What happens when someone does this: Verify every answer left in a document
status: generated
---

# What happens when: Verify every answer left in a document

Action `legal-review-answer.verify-all`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/verify-all.md](../part-10-review-tables/legal-review-answer/verify-all.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Verify all, while any answer here can be verified; All verified, a state, once none is left" on Document view (ours: the answers panel head, on the right, after Assign); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the verified it kind on Answer history events; the Verified — a person has checked it against the document kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-document-view.verify-all`.
- **Its own rules:** 5 (3 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In the document view, the answers panel's head shows Verify all while any answer of the open document can be
verified. A person who may use review mode on that row (legal-review-table.c.may-use-review-mode) presses it, and
every answer left in the row is verified by them at once, except answers with two possible answers, empty answers,
flagged answers and unreadable cells, which each need a person to look on their own. "N answers verified." shows
with Undo. When nothing is left, the head shows the words All verified, which is a state and not a button.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-answer/verify-all.md](../part-10-review-tables/legal-review-answer/verify-all.md))

## 2. Rules it follows

#### legal-review-answer.verify-all.r.verifies-every-answer-left-except · Verify all verifies every answer left, with four exceptions
**When** a person who may use review mode on the row presses Verify all, **the system shall** set Verified, by that person today, every answer of the row in a column shown to them that Verify all takes (legal-review-answer.c.verify-all-takes-it: Not yet verified, with no two possible answers, not Not found or Not applicable, not Unreadable), end their Needs review marks, leave every other answer and every value, reasoning and citation as they are, write one History line legal-review-answer.verify.t.history-verified on each answer it verified, and show legal-review-answer.verify-all.t.n-answers-verified with Undo, followed by legal-review-answer.verify-all.t.two-possible-answers-pick-first when an answer with two possible answers was left.
- Status: decided.
- Uses the test [legal-review-answer.c.verify-all-takes-it](../part-10-review-tables/legal-review-answer/00-about.md) (taken by Verify all): the answer is Not yet verified, has no two possible answers, is not empty (Not found, Not applicable), and its cell is not Unreadable
- Uses the test [legal-review-table.c.may-use-review-mode](../part-10-review-tables/legal-review-table/00-about.md) (may use review mode and Verify all): the same people as legal-review-table.c.may-review-the-row: owner, Legal Admin and Edit on every row; Review on their own rows; never View; and not while read only
- Example legal-review-answer.verify-all.x.grace-verifies-pylons-row: Given Grace has Pylon MSA open in the document view; its 7 shown answers are Renewal date and Governing law (Not yet verified), Notice period (Needs review), Liability cap (Flagged), Fees (Not found), Term (two possible answers) and Summary (Verified by Matt); Grace has hidden the Change of control column; Pylon's answer in it is Not yet verified. When Grace presses Verify all. Then Renewal date, Governing law and Notice period are Verified by Grace; Notice period's Needs review mark is gone; Liability cap stays Flagged, Fees stays Not found and Not yet verified, Term keeps its two choices, Summary stays Verified by Matt; on the recommended option the hidden Change of control answer is left as it is; the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo; read back: Grace goes back to the table and reopens Pylon's document; the head still shows Verify all, since Fees can be verified one by one later; once she uses a Term choice and verifies Fees, the head reads All verified, and clicking it changes nothing.

#### legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button · All verified is a state, not a button
**While** no answer of the open document is left for Verify all to take, **the system shall** show the words All verified in its place, which do nothing when clicked and never unverify the row.
- Status: decided.
- Uses the test [legal-review-answer.c.verify-all-takes-it](../part-10-review-tables/legal-review-answer/00-about.md) (taken by Verify all): the answer is Not yet verified, has no two possible answers, is not empty (Not found, Not applicable), and its cell is not Unreadable
- Example legal-review-answer.verify-all.x.grace-verifies-pylons-row: Given Grace has Pylon MSA open in the document view; its 7 shown answers are Renewal date and Governing law (Not yet verified), Notice period (Needs review), Liability cap (Flagged), Fees (Not found), Term (two possible answers) and Summary (Verified by Matt); Grace has hidden the Change of control column; Pylon's answer in it is Not yet verified. When Grace presses Verify all. Then Renewal date, Governing law and Notice period are Verified by Grace; Notice period's Needs review mark is gone; Liability cap stays Flagged, Fees stays Not found and Not yet verified, Term keeps its two choices, Summary stays Verified by Matt; on the recommended option the hidden Change of control answer is left as it is; the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo; read back: Grace goes back to the table and reopens Pylon's document; the head still shows Verify all, since Fees can be verified one by one later; once she uses a Term choice and verifies Fees, the head reads All verified, and clicking it changes nothing.

#### legal-review-answer.verify-all.r.undo-puts-back-the-answers-it-verified · Undo puts back only the answers Verify all verified
**When** a person presses Undo on the N answers verified message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that sets back to Not yet verified, with their Needs review marks, exactly the answers that Verify all verified, and no other answer of the row.
- Status: decided.
- Example legal-review-answer.verify-all.x.grace-undoes-verify-all: Given Grace has just verified 3 of Pylon's answers with Verify all; Summary was Verified by Matt before. When Grace presses Undo. Then Renewal date and Governing law are Not yet verified again, and Notice period has its Needs review mark again; Summary stays Verified by Matt; read back: Grace reloads the document view; the head shows Verify all and the three entries show no Verified mark.

#### legal-review-answer.verify-all.r.all-the-answers-land-or-none · Verify all lands for every answer, or for none
**If** the write of one answer of a Verify all fails, **then the system shall** do what q.legal-review-answer-many-answers-land-together settles.
- Status: unknown; open: q.legal-review-answer-many-answers-land-together.
- Example legal-review-answer.verify-all.x.one-write-fails: Given Verify all on Pylon will verify 3 answers; the write of the third fails. When Grace presses Verify all. Then on the recommended option, none of the 3 is Verified, and a message says the answers could not be verified; read back: Grace reloads the document view; all three show as before.
- Example legal-review-answer.verify-all.x.grace-verifies-pylons-row: Given Grace has Pylon MSA open in the document view; its 7 shown answers are Renewal date and Governing law (Not yet verified), Notice period (Needs review), Liability cap (Flagged), Fees (Not found), Term (two possible answers) and Summary (Verified by Matt); Grace has hidden the Change of control column; Pylon's answer in it is Not yet verified. When Grace presses Verify all. Then Renewal date, Governing law and Notice period are Verified by Grace; Notice period's Needs review mark is gone; Liability cap stays Flagged, Fees stays Not found and Not yet verified, Term keeps its two choices, Summary stays Verified by Matt; on the recommended option the hidden Change of control answer is left as it is; the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo; read back: Grace goes back to the table and reopens Pylon's document; the head still shows Verify all, since Fees can be verified one by one later; once she uses a Term choice and verifies Fees, the head reads All verified, and clicking it changes nothing.

#### legal-review-answer.verify-all.r.hidden-columns-and-verify-all · Verify all and the columns a person hid
**When** a person who hid a column presses Verify all, **the system shall** take or leave that column's answers as q.legal-review-answer-verify-all-hidden-columns settles.
- Status: unknown; open: q.legal-review-answer-verify-all-hidden-columns.
- Uses the test [legal-review-answer.c.is-counted](../part-10-review-tables/legal-review-answer/00-about.md) (counted in the progress line): the answer is in a column shown to this person, and its cell is not Unreadable; for the owner, Edit, Legal Admins and View it may be on any row of the table, and for a Review person only on a row assigned to them (legal-review-row.c.is-assigned-to-them); the progress line's V and T count such answers, and so do Clavia's review counts. The answer of 30 Nov narrows §23 for a Review person
- Example legal-review-answer.verify-all.x.grace-verifies-pylons-row: Given Grace has Pylon MSA open in the document view; its 7 shown answers are Renewal date and Governing law (Not yet verified), Notice period (Needs review), Liability cap (Flagged), Fees (Not found), Term (two possible answers) and Summary (Verified by Matt); Grace has hidden the Change of control column; Pylon's answer in it is Not yet verified. When Grace presses Verify all. Then Renewal date, Governing law and Notice period are Verified by Grace; Notice period's Needs review mark is gone; Liability cap stays Flagged, Fees stays Not found and Not yet verified, Term keeps its two choices, Summary stays Verified by Matt; on the recommended option the hidden Change of control answer is left as it is; the message reads 3 answers verified. One answer has two possible answers; pick one first. with Undo; read back: Grace goes back to the table and reopens Pylon's document; the head still shows Verify all, since Fees can be verified one by one later; once she uses a Term choice and verifies Fees, the head reads All verified, and clicking it changes nothing.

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

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. Where it is stored is q.legal-review-answer-history-store-and-keep. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer (q.legal-review-answer-history-store-and-keep).
- A person's history row of type verified it (kind.legal-review-answer-event.verified); see [kind.legal-review-answer-event.verified](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **call-fails**: [legal-review-answer.verify-all.x.one-write-fails](../part-10-review-tables/legal-review-answer/verify-all.md). Given Verify all on Pylon will verify 3 answers; the write of the third fails. When Grace presses Verify all. Then on the recommended option, none of the 3 is Verified, and a message says the answers could not be verified; read back: Grace reloads the document view; all three show as before.
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, it copies nothing; a duplicated table copies no verifications (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- **empty-input**: [legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button](../part-10-review-tables/legal-review-answer/verify-all.md) · All verified is a state, not a button (decided).
- **outside**: n/a, it changes answers in the app; nothing is sent and no one is notified.
- **part-done**: [legal-review-answer.verify-all.r.all-the-answers-land-or-none](../part-10-review-tables/legal-review-answer/verify-all.md) · Verify all lands for every answer, or for none (unknown; open: q.legal-review-answer-many-answers-land-together).
- **read-cap**: n/a, it reads the answers of one row, at most one per column and so at most 100 (legal-review-table.r.at-most-100-columns), all of them.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.verify-all.r.undo-puts-back-the-answers-it-verified](../part-10-review-tables/legal-review-answer/verify-all.md) · Undo puts back only the answers Verify all verified (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-document-view.verify-all shows: N answers verified.. What really happens: N answers of this document were Not yet verified and are now Verified by this person; flagged, empty, unreadable and two-reading answers were left; Undo for 10 seconds puts back exactly those N (rule [legal-review-answer.verify-all.r.verifies-every-answer-left-except](../part-10-review-tables/legal-review-answer/verify-all.md)).
- screen.review-document-view.verify-all shows: One answer has two possible answers; pick one first.. What really happens: an answer with two readings was left Not yet verified; Use on one of them picks it and verifies it (rule [legal-review-answer.verify-all.r.verifies-every-answer-left-except](../part-10-review-tables/legal-review-answer/verify-all.md)).
- screen.review-document-view.verify-all shows: All verified. What really happens: no answer of this document is left for Verify all to take; the words are a state and do nothing when clicked (rule [legal-review-answer.verify-all.r.all-verified-is-a-state-not-a-button](../part-10-review-tables/legal-review-answer/verify-all.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (unknown; open: q.legal-review-answer-an-act-on-a-removed-answer).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) · Two review acts on one answer at once (unknown; open: q.legal-review-answer-two-review-acts-at-once).

## 10. Open questions on the way

- [q.legal-review-answer-history-store-and-keep](../part-10-review-tables/legal-review-answer/00-about.md) (one-way door, open): Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document). If no answer: wait.
- [q.legal-review-answer-an-act-on-a-removed-answer](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): A person presses Verify, Flag, Edit or another review act on an answer just as someone else removes its row or column, or deletes the table. What happens to the act? If no answer: it is refused and nothing is written; the row or column leaves the person's screen live and an open card closes.
- [q.legal-review-answer-many-answers-land-together](../part-10-review-tables/legal-review-answer/verify-all.md) (two-way door, open): Verify all and a bulk edit by chat each change several answers in one act. If the write of one of them fails, what is left? If no answer: nothing: all land together or none does, and a message says the answers could not be changed.
- [q.legal-review-answer-two-review-acts-at-once](../part-10-review-tables/legal-review-answer/00-about.md) (two-way door, open): Two people act on the same answer a moment apart, for example one presses Verify and the other Flag, or both press Verify. Which act stands, and what does History show? If no answer: the later act stands, as for two edits; each act writes its own History line; the earlier person's card changes live to the new state.
- [q.legal-review-answer-verify-all-hidden-columns](../part-10-review-tables/legal-review-answer/verify-all.md) (two-way door, open): A person hid a column and presses Verify all in the document view. Does Verify all also verify that row's answers in the hidden column, which the answers panel does not show them? If no answer: no: Verify all takes only the answers shown in the panel, as the progress line and the queue count only shown columns.
- [q.legal-review-answer-verify-all-message-words](../part-10-review-tables/legal-review-answer/verify-all.md) (two-way door, open): What does the Verify all message say when it verifies one answer, and when two or more answers had two possible answers? If no answer: 1 answer verified. and N answers have two possible answers; pick one for each first..

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

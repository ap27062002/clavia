---
id: legal-review-answer.reread
kind: action
thing: legal-review-answer
verb: domain
title: Read an answer again in a re-run
feature: feat.review-table-reading.scope.rerun
who_may: [actor.clavia]
started_from: []
started_by: [legal-review-reading.start, legal-review-answer.rerun-one]
touches: []
writes_fields: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.needs-review, legal-review-answer.f.two-answers, legal-review-answer.f.unreadable, legal-review-answer.f.waiting-reading, legal-review-answer.f.rerun-outcome, legal-review-answer.f.clavias-reading, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on]
writes_history: [kind.legal-review-answer-event.reran-same, kind.legal-review-answer-event.reran-now-reads, kind.legal-review-answer-event.undid-rerun]
edits_kinds: []
reads: [legal-review-row, legal-review-column, legal-review-instruction, legal-review-reading]
ours: no-code-yet
status: draft
old_ids: []
---

# Read an answer again in a re-run

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-reread.md](../../answers/legal-review-answer-reread.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A re-run is the only way a new reading of an answer is made. A reading of a re-run kind (legal-review-reading.start:
a changed prompt, type or options, Run again on the column's menu, Re-run row, Re-run on the selection bar, Sync on changed files (dec.2026-12-02.sync-replaces-the-watched-folder-bar),
a re-run accepted after an instruction changes) or Re-run on one answer (legal-review-answer.rerun-one) starts this
action for each cell that already holds an answer. Clavia reads the row's file again as it reads any answer
(conv.review-reading) and compares. The same answer stays as it is. A different answer replaces one that was not
verified and not edited by hand, which is then marked Needs review, with Undo. A different answer to a verified or
hand-edited answer waits under it for a person's Accept or Reject, unless the person asked for verified answers to
be replaced outright. The outcome shows under the answer in its card, the document view and review mode. A cell
with no answer yet is read by legal-review-answer.read. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.reread.r.re-run-clavia-reads-again-new · A re-run reads the answer again
**When** a reading of a re-run kind reaches a cell that holds an answer, **the system shall** read the row's whole file again for that column, as conv.review-reading says for every answer (the column's prompt, answer type and options, the table's instructions, and the mentioned answers of that row), and compare the new reading with the answer; a file that now gives no text makes the cell Unreadable, as a first reading does (legal-review-answer.read.r.a-file-with-no-text-makes-the-row-unreadable).

```rule
id: legal-review-answer.reread.r.re-run-clavia-reads-again-new
ears: event
uses: [legal-review-reading.f.kind, conv.review-reading.r.cell-clavia-reads-whole-file-row, conv.review-reading.r.follows-column-prompt-answer-type-options, conv.review-reading.r.every-reading-follows-the-tables-instructions, legal-review-answer.f.value, legal-review-answer.f.unreadable]
cases: [outside]
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.matt-reruns-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "- **What a re-run is.** Clavia reads again. A new reading only ever comes from a re-run: a changed prompt, type or options, **Re-run column**, **Re-run row** (16.2), **Re-run** on the selection bar, **Re-run** on one answer (18.1), **Update** on changed files (13.5), or a re-run accepted after an instruction changes (B9.2)."
```

Verified and hand-edited answers are read too: S7 replaced the decisions log's D4/P9, which said a re-run skips
verified answers (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits).

#### legal-review-answer.reread.r.a-new-reading-only-comes-from-a-rerun · Nothing but a re-run reads an answer again
**The system shall** never replace or re-read an answer that already holds a reading except through a re-run: verifying, editing, flagging, commenting, assigning, renaming a column, saving an instruction without its re-run, adding rows or columns, and reopening the table each leave every existing answer's reading as it is.

```rule
id: legal-review-answer.reread.r.a-new-reading-only-comes-from-a-rerun
ears: ubiquitous
uses: [legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.clavias-reading]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.an-instruction-without-its-rerun]
sources:
  - pm:request-2026-11-30-review-tables.md "- D4/P9 A new reading only comes from a re-run (changed prompt or type, Re-run on column/row/answer, accepted re-run offer after instructions change)."
  - pm:request-2026-11-30-review-tables.md "They apply to columns added or re-run afterwards. Clavia offers to re-run the columns they affect."
```

#### legal-review-answer.reread.r.the-same-answer-keeps-its-state · The same answer keeps its state
**When** the new reading gives the same answer, unless the reading replaces verified answers (legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them), **the system shall** leave the answer, its review state, flag, verification, reasoning and Needs review mark as they are, set legal-review-answer.f.rerun-outcome to same (kind.legal-review-rerun-outcome.same), and write the History line legal-review-answer.reread.t.history-reran-same.

```rule
id: legal-review-answer.reread.r.the-same-answer-keeps-its-state
ears: event
uses: [legal-review-answer.f.rerun-outcome, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.value]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.matt-reruns-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "- 15.6 Re-run (column, row, answer): The same answer · Unchanged, keeps its state"
```

Whether the new reading's reasoning replaces the old one when the answer is the same is not said by the request;
this rule keeps the old reasoning, so a verified answer's cited clauses do not move under its verifier.

#### legal-review-answer.reread.r.a-changed-unverified-answer-takes-the-new-reading · A different answer replaces an answer nobody verified or edited
**When** the new reading gives a different answer and the answer was not verified and not edited by hand, **the system shall** make the new reading the answer, with its own reasoning and citations, keep it in legal-review-answer.f.clavias-reading, mark it Needs review, keep its flag if it has one, set the outcome to updated (kind.legal-review-rerun-outcome.updated), write the History line legal-review-answer.reread.t.history-reran-now-reads, and show legal-review-answer.reread.t.answer-updated with Undo under the answer.

```rule
id: legal-review-answer.reread.r.a-changed-unverified-answer-takes-the-new-reading
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.edited-by-hand, legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.clavias-reading, legal-review-answer.f.needs-review, legal-review-answer.f.rerun-outcome, legal-review-answer.f.flagged-by]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.matt-reruns-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "- 15.6 Re-run (column, row, answer): A different answer, and the answer was **not verified and not edited by hand** · Takes the new reading; it is marked **Needs review**"
  - pm:request-2026-11-30-review-tables.md "- S7 Re-runs follow the design: verified and hand-edited answers are read too; same → "
```

#### legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits · A different answer to a verified or edited answer waits
**When** the new reading gives a different answer and the answer was verified or edited by hand, **the system shall** leave the answer as it is, with its review state, flag and verification, put the new reading with its reasoning and citations in legal-review-answer.f.waiting-reading, set the outcome to different (kind.legal-review-rerun-outcome.different), count it among the reading's to choose (legal-review-reading.f.to-choose), and show legal-review-answer.reread.t.found-a-different-answer with the new reading under it, Read more when it is long, and Accept and Reject; Clavia never accepts or rejects it; unless legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them applies.

```rule
id: legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.edited-by-hand, legal-review-answer.f.waiting-reading, legal-review-answer.f.rerun-outcome, legal-review-reading.f.to-choose, legal-review-answer.accept-rerun, legal-review-answer.reject-rerun]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.pylons-verified-date-waits]
sources:
  - pm:request-2026-11-30-review-tables.md "- 15.6 Re-run (column, row, answer): A different answer, and the answer was **verified or edited by hand** · **Stays as it is** until someone chooses"
  - pm:request-2026-11-30-review-tables.md "- #7 A re-run never changes a verified answer."
  - pm:request-2026-11-30-review-tables.md " Clavia never accepts or rejects for them."
```

A waiting reading writes no History line until someone chooses: Accept writes accepted the re-run
(legal-review-answer.accept-rerun), Reject writes kept (legal-review-answer.reject-rerun). A later re-run that
reads differently again puts its own reading in the place of the one waiting.

#### legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them · Re-read the verified ones too replaces them outright
**While** the reading was started with Re-read the N verified answers too ticked in Edit question, or the same asked in the chat (legal-review-reading.f.reread-verified), **when** a Verified answer of that column is read again, **the system shall** replace the answer outright with the new reading, its reasoning and citations, whether it reads the same or differently, and set it Not yet verified with no one recorded as having verified it; legal-review-answer.reread.r.the-same-answer-keeps-its-state does not keep such an answer Verified. Which outcome line a replaced answer shows, and whether Undo follows, is legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line.

```rule
id: legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them
ears: complex
uses: [legal-review-reading.f.reread-verified, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.value, legal-review-answer.f.rerun-outcome, legal-review-column.edit.r.ticked-verified-answers-read-again-replaced]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
level: edge
ours: yes
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.grace-ticks-reread-verified, legal-review-answer.reread.x.ticked-and-it-reads-the-same]
sources:
  - pm:request-2026-11-30-review-tables.md "N verified answers will be replaced and need verifying again."
  - pm:request-2026-11-30-review-tables.md "  - Ticked: verified answers are read again and **replaced** outright by the new reading, Not yet verified."
```

The request replaces them all: the confirm card's N counts every verified answer of the column, and each of them
needs verifying again, so a same reading is replaced too. The request gives the outcome lines and Undo only for
the three cases of its re-run table, none of which is an answer replaced by the tick, so what such an answer shows
is open (legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line).
A hand-edited answer that is not verified still waits, as the tick names verified answers only. The confirm card
that says so in the chat is legal-review-reading.rerun-from-chat.t.verified-will-be-replaced.

#### legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line · What a verified answer replaced by the tick shows, and its Undo
**When** a re-run replaces a Verified answer because the person asked to re-read the verified ones too (legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them), **the system shall** set the outcome to updated and show legal-review-answer.reread.t.answer-updated with Undo when the new value differs, and Undo puts the old answer back Verified, by the person who had verified it, as it was before the re-run; when the new value reads the same, set the outcome to same and show legal-review-answer.reread.t.answer-remains-same with no Undo, the answer staying Not yet verified.

```rule
id: legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line
ears: event
uses: [legal-review-reading.f.reread-verified, legal-review-answer.f.rerun-outcome, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.value]
cases: [time]
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.grace-ticks-reread-verified, legal-review-answer.reread.x.ticked-and-it-reads-the-same]
sources:
  - pm:request-2026-11-30-review-tables.md "  - Ticked: verified answers are read again and **replaced** outright by the new reading, Not yet verified."
  - pm:request-2026-11-30-review-tables.md "(puts the old answer back)"
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

Group 3's answer settles it to
q.legal-review-answer-replaced-verified-outcome-line. The re-run
table's lines fit a replaced answer only in part: Answer remains same is true of its value but not of its state, and
Undo is given for an answer nobody verified.

#### legal-review-answer.reread.r.a-flag-survives-a-rerun · A flag survives a re-run
**When** a Flagged answer is read again, whatever the outcome, **the system shall** keep it Flagged, by the same person.

```rule
id: legal-review-answer.reread.r.a-flag-survives-a-rerun
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.flagged-by]
cases: []
states: [legal-review-answer.s.flagged]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.matt-reruns-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "- A flagged answer keeps its flag through a re-run."
```

#### legal-review-answer.reread.r.the-outcome-shows-under-the-answer · The outcome shows under the answer
**When** an answer has a re-run outcome, **the system shall** show its outcome line under the answer in the cell's card, on its entry in the document view's answers panel and in review mode: legal-review-answer.reread.t.answer-remains-same, legal-review-answer.reread.t.answer-updated with Undo, or legal-review-answer.reread.t.found-a-different-answer with the new reading, Accept and Reject (for a verified answer replaced by the tick, the line and its Undo are legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line); the cell itself shows the answer as it is (legal-review-answer.r.re-run-found-different-answer-waiting).

```rule
id: legal-review-answer.reread.r.the-outcome-shows-under-the-answer
ears: event
uses: [legal-review-answer.f.rerun-outcome, legal-review-answer.f.waiting-reading]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.pylons-verified-date-waits, legal-review-answer.reread.x.matt-reruns-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "- **The outcome of each answer**, shown under the answer in its card, in the document view and in review mode:"
  - pm:request-2026-11-30-review-tables.md "- **After a re-run**, the outcome line under the answer (15.6): "
```

#### legal-review-answer.reread.r.the-outcome-line-stays-until-another-answer-is-opened · The outcome line stays until another answer is opened
**When** the person sees an answer's outcome line and then opens the card on another answer, **the system shall** take the line away from that person's screen only: each person sees the line on that answer until they open the card on another answer, so the person who started the re-run and the others each see it once; a waiting reading's Accept and Reject stay until someone chooses (legal-review-answer.f.waiting-reading).

```rule
id: legal-review-answer.reread.r.the-outcome-line-stays-until-another-answer-is-opened
ears: event
uses: [legal-review-answer.f.rerun-outcome, legal-review-answer.f.waiting-reading]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
remembers: legal-review-answer.f.rerun-outcome, until the card is next opened on another answer
examples: [legal-review-answer.reread.x.matt-reruns-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "- The outcome line stays until the card is next opened on another answer."
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

#### legal-review-answer.reread.r.undo-puts-the-old-answer-back · Undo after Answer updated puts the old answer back
**When** a person who may review the row presses Undo on Answer updated while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** put back the old answer with its reasoning, citations, review state and Needs review mark as they were before the re-run, and write the History line legal-review-answer.reread.t.history-undid-rerun; whether Undo is offered on a verified answer replaced by the tick is legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line.

```rule
id: legal-review-answer.reread.r.undo-puts-the-old-answer-back
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.needs-review, legal-review-answer.f.rerun-outcome, legal-review-table.c.may-review-the-row, legal-review-table.r.undo-stays-10-seconds]
cases: [time]
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reread.x.grace-undoes-the-update]
sources:
  - pm:request-2026-11-30-review-tables.md "(puts the old answer back)"
  - pm:request-2026-11-30-review-tables.md "- History: "
```

A mentioning column read in the same re-run is read after the column it mentions, and is read again by it
(conv.review-reading.r.worked-answer-asked-prompt-mentions-depends).

## 3. Examples

```example
id: legal-review-answer.reread.x.matt-reruns-renewal-date
rules: [legal-review-answer.reread.r.re-run-clavia-reads-again-new, legal-review-answer.reread.r.the-same-answer-keeps-its-state, legal-review-answer.reread.r.a-changed-unverified-answer-takes-the-new-reading, legal-review-answer.reread.r.a-flag-survives-a-rerun, legal-review-answer.reread.r.the-outcome-shows-under-the-answer, legal-review-answer.reread.r.the-outcome-line-stays-until-another-answer-is-opened]
case: happy path
states: [legal-review-reading.s.running, legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
given:
  - Supplier renewals' Renewal date column: Pylon MSA reads 1 Mar 2027, Not yet verified; Quill reads 15 Apr 2027, Flagged by Matt, not edited; Ridge DPA reads 30 Jun 2027, Not yet verified
  - Notice deadline mentions @Renewal date; Quill's Notice deadline is Not yet verified
when: Matt presses Run again on Renewal date's menu, and the new readings are 1 Mar 2027 for Pylon, 15 May 2027 for Quill and 30 Jun 2027 for Ridge
then:
  - Pylon and Ridge keep their answers and states; their cards show Answer remains same; History reads Clavia re-ran it: same answer
  - Quill now reads 15 May 2027 with its new reasoning, still Flagged by Matt, with Needs review; its card shows Answer updated with Undo; History reads Clavia re-ran it: now reads 15 May 2027
  - Quill's Notice deadline gets the Needs review mark
  - once Matt opens the card of another answer, Quill's outcome line is gone from his card
  - read back: Grace reloads the table; Quill's cell shows 15 May 2027 with the Flagged mark
proof: none
```

```example
id: legal-review-answer.reread.x.pylons-verified-date-waits
rules: [legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits, legal-review-answer.reread.r.the-outcome-shows-under-the-answer]
case: n/a: a verified answer reads differently
states: [legal-review-answer.s.verified]
given:
  - Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace
when: a re-run of the column reads 1 Apr 2027 for Pylon
then:
  - the cell still shows 1 Mar 2027 with the Verified mark
  - its card shows Re-run found a different answer, with 1 Apr 2027 and its reasoning under it, and Accept and Reject; the reading's box counts 1 to choose
  - read back: Grace reloads the table and opens the card; the same choice is there until someone presses Accept or Reject
proof: none
```

```example
id: legal-review-answer.reread.x.grace-ticks-reread-verified
rules: [legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them, legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line]
case: n/a: verified answers replaced outright
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
given:
  - Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace
when: Grace changes the column's prompt in Edit question, ticks Re-read the 1 verified answers too, presses Save and re-run, and the new reading is 1 Apr 2027
then:
  - the answer reads 1 Apr 2027, Not yet verified, with no one recorded as having verified it
  - its card shows Answer updated with Undo, and Undo puts back 1 Mar 2027, Verified by Grace
  - read back: Grace reloads the table; the cell shows 1 Apr 2027 with no Verified mark
proof: none
```

```example
id: legal-review-answer.reread.x.ticked-and-it-reads-the-same
rules: [legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them, legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line]
case: n/a: verified answers replaced outright, the same reading
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
given:
  - the Renewal date column has 12 Verified answers
when: Grace changes the column's prompt, ticks Re-read the 12 verified answers too, confirms, and 10 of the 12 read the same as before
then:
  - all 12 are Not yet verified, with no one recorded as having verified them: the 10 keep their dates, the 2 take the new dates
  - the 10 show Answer remains same with no Undo, and the 2 show Answer updated with Undo
  - read back: Grace reloads the table; the footer counts none of the 12 as verified
proof: none
```

```example
id: legal-review-answer.reread.x.grace-undoes-the-update
rules: [legal-review-answer.reread.r.undo-puts-the-old-answer-back]
case: time
states: [legal-review-answer.s.not-yet-verified]
given:
  - a re-run has just changed Ridge DPA's Liability cap from USD 500,000 to USD 750,000, marked Needs review; its card shows Answer updated with Undo
when: Grace presses Undo
then:
  - the answer reads USD 500,000 again, with its old reasoning, Not yet verified and without the Needs review mark it did not have
  - read back: Grace reopens the card; History's newest line reads You undid the re-run and went back to USD 500,000
proof: none
```

```example
id: legal-review-answer.reread.x.an-instruction-without-its-rerun
rules: [legal-review-answer.reread.r.a-new-reading-only-comes-from-a-rerun]
case: n/a: no re-run, no new reading
states: [legal-review-answer.s.not-yet-verified]
given:
  - Supplier renewals' Liability cap answers were read last week
when: Matt saves the instruction treat a 12-month cap as standard and answers Not now to the re-run card, then renames Liability cap to Cap
then:
  - no answer of the column is read again; each keeps its value and reasoning
  - read back: Matt reopens Brightline's Cap card; its History has no re-ran line
proof: none
```

## 4. Ripple
None: a re-read changes only the answer's own fields and no link (legal-review-answer, section 6). The reading that
starts it is legal-review-reading.start's own record.

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5). A person
who has the card open while the answer is read again sees the change live (legal-review-table.r.changes-by-others-show-live).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.reread.k.same-time | same-time | legal-review-reading.start.r.one-reading-at-a-time-per-table |
| legal-review-answer.reread.k.copy | copy | n/a: a re-read copies nothing; a duplicated table reads its answers from the start (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.reread.k.outside | outside | legal-review-answer.reread.r.re-run-clavia-reads-again-new |
| legal-review-answer.reread.k.outside-value | outside-value | conv.review-reading.r.follows-column-prompt-answer-type-options |
| legal-review-answer.reread.k.outside-must-not-hold | outside-must-not-hold | conv.review-reading.r.cell-clavia-reads-whole-file-row |
| legal-review-answer.reread.k.who-may | who-may | n/a: no person calls it; a reading started by someone who may re-run starts it (legal-review-reading.start), and Re-run on one answer checks who may (legal-review-answer.rerun-one) |
| legal-review-answer.reread.k.time | time | legal-review-answer.reread.r.undo-puts-the-old-answer-back |
| legal-review-answer.reread.k.empty-input | empty-input | n/a: it reads a cell that holds an answer; a cell with none yet is read by legal-review-answer.read, and an empty answer (Not found, Not applicable) is compared like any other |
| legal-review-answer.reread.k.deleted-link | deleted-link | legal-review-answer.read.r.a-cell-whose-row-or-column-goes-is-not-read |
| legal-review-answer.reread.k.read-cap | read-cap | n/a: it reads one row's whole file, its column, the table's instructions and the mentioned answers of that row; no list of rows is read |
| legal-review-answer.reread.k.unreadable | unreadable | conv.review-reading.r.scanned-pdfs-read-text-recognition-file |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.reread.t.answer-remains-same | screen.review-cell-card.rerun | Answer remains same | the re-run read the same answer; nothing about the answer changed, its review state included | legal-review-answer.reread.r.the-same-answer-keeps-its-state | n/a: no code yet |
| legal-review-answer.reread.t.answer-updated | screen.review-toast.undo | Answer updated | the re-run's different reading replaced an answer nobody had verified or edited, and marked it Needs review; Undo for 10 seconds puts the old answer back | legal-review-answer.reread.r.a-changed-unverified-answer-takes-the-new-reading | n/a: no code yet |
| legal-review-answer.reread.t.found-a-different-answer | screen.review-cell-card.accept | Re-run found a different answer | the answer was verified or edited by hand, so it stays as it is; the new reading waits under it until someone presses Accept or Reject | legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits | n/a: no code yet |
| legal-review-answer.reread.t.history-reran-same | screen.review-side-panel.tab-history | re-ran it: same answer | History's line, after Clavia, for a re-run that read the same answer | legal-review-answer.reread.r.the-same-answer-keeps-its-state | n/a: no code yet |
| legal-review-answer.reread.t.history-reran-now-reads | screen.review-side-panel.tab-history | re-ran it: now reads <value> | History's line, after Clavia, for a re-run that replaced the answer with its new reading | legal-review-answer.reread.r.a-changed-unverified-answer-takes-the-new-reading | n/a: no code yet |
| legal-review-answer.reread.t.history-undid-rerun | screen.review-side-panel.tab-history | undid the re-run and went back to <old> | History's line, after the person's name, for an Undo of Answer updated | legal-review-answer.reread.r.undo-puts-the-old-answer-back | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-answer-whose-outcome-line
blocks: [legal-review-answer.reread.r.the-outcome-line-stays-until-another-answer-is-opened]
ask: A re-run's outcome line (Answer remains same, Answer updated) stays under an answer until the card is next opened on another answer. Is that per person, or for everyone on the table?
options: [per person: each person sees the line on that answer until they open the card on another answer; the person who started the re-run and the others each see it once (recommended) | for everyone: the first person to open another answer takes the line away for all]
recommended: per person: each person sees the line on that answer until they open the card on another answer; the person who started the re-run and the others each see it once
default_if_no_answer: per person: each person sees the line on that answer until they open the card on another answer; the person who started the re-run and the others each see it once
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: per person: each person sees the line on that answer until they open the card on another answer; the person who started the re-run and the others each see it once, carried into legal-review-answer.reread.r.the-outcome-line-stays-until-another-answer-is-opened
```

```question
id: q.legal-review-answer-replaced-verified-outcome-line
blocks: [legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line]
ask: A person ticks Re-read the N verified answers too (or says it in the chat), and the re-run replaces every verified answer of the column, Not yet verified. The request gives outcome lines only for its three re-run cases. What does each replaced answer show under it, and can its replacement be undone?
options: [by its value: one that reads differently shows Answer updated with Undo, and Undo puts it back Verified by its verifier; one that reads the same shows Answer remains same, with no Undo, and stays Not yet verified (recommended) | all the same: every replaced answer shows Answer updated with Undo, and Undo puts it back Verified by its verifier | no Undo: the person agreed on the confirm card, so the lines are Answer updated or Answer remains same by value, with no Undo on any]
recommended: by its value: one that reads differently shows Answer updated with Undo, and Undo puts it back Verified by its verifier; one that reads the same shows Answer remains same, with no Undo, and stays Not yet verified
default_if_no_answer: by its value: one that reads differently shows Answer updated with Undo, and Undo puts it back Verified by its verifier; one that reads the same shows Answer remains same, with no Undo, and stays Not yet verified
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: by its value: one that reads differently shows Answer updated with Undo, and Undo puts it back Verified by its verifier; one that reads the same shows Answer remains same, with no Undo, and stays Not yet verified, carried into legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line
```

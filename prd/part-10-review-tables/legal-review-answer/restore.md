---
id: legal-review-answer.restore
kind: action
thing: legal-review-answer
verb: update
title: Restore an earlier answer from History
feature: feat.review-table-review.scope.restore
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-side-panel.restore]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.edited-by-hand, legal-review-answer.f.reasoning, legal-review-answer.f.citations]
writes_history: [kind.legal-review-answer-event.restored]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Restore an earlier answer from History

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-restore.md](../../answers/legal-review-answer-restore.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In an answer's History (the Comments and History panel), Restore this answer sits under every earlier value that
differs from the current one, Clavia's first reading included, for who may review the row. Restoring puts that
value back as the answer, Not yet verified; when the value is one of Clavia's readings, its reasoning and
citations come back with it. "Restored <value>. It needs verifying again." shows with Undo, and History gets one
line. Answers that mention this column are then marked as for an edit (legal-review-answer.mark-a-mentioning-answer).
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.restore.r.history-restore-answer-sits-under-every · Restore sits under every earlier value that differs
**While** an answer's History is open, **the system shall** show Restore this answer under each earlier value that differs from the current answer, Clavia's first reading included, and under no line whose value is the current one.

```rule
id: legal-review-answer.restore.r.history-restore-answer-sits-under-every
ears: state
uses: [legal-review-answer.f.value, legal-review-answer.f.clavias-reading]
cases: [where-items-show]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.restore.x.grace-restores-clavias-reading]
sources:
  - pm:request-2026-11-30-review-tables.md "- In History, **Restore this answer** sits under every earlier value that differs from the current one (Clavia's first reading included), for who may edit."
```

#### legal-review-answer.restore.r.restore-sits-under-every-earlier-different-value · Restore shows only to who may edit the answer
**While** History is open for someone who may not review the row (View; Review on a row not their own; anyone while the table is Archived), **the system shall** show the earlier values with no Restore this answer under them; the server refuses a restore call from them (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer).

```rule
id: legal-review-answer.restore.r.restore-sits-under-every-earlier-different-value
ears: state
uses: [legal-review-table.c.may-review-the-row, legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.restore.x.sam-sees-no-restore, legal-review-answer.restore.x.grace-restores-clavias-reading]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Restore this answer** under earlier values (19.5), for who may edit."
```

#### legal-review-answer.restore.r.answer-goes-back-value-not-yet · The answer goes back to that value, Not yet verified
**When** a person who may review the row presses Restore this answer under an earlier value, **the system shall** make that value (or that empty kind) the answer, set it Not yet verified with no one recorded as having verified or flagged it, and, when the value is one of Clavia's readings, bring back that reading's reasoning and citations and clear the edited-by-hand mark; a person's earlier edit comes back still marked edited by hand, under the reasoning the answer has now; the unreadable mark stays as it is.

```rule
id: legal-review-answer.restore.r.answer-goes-back-value-not-yet
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.edited-by-hand, legal-review-answer.f.clavias-reading, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.restore.x.grace-restores-clavias-reading]
sources:
  - pm:request-2026-11-30-review-tables.md "- The answer goes back to that value, **Not yet verified**; Clavia's reasoning comes back when it is Clavia's reading."
```

#### legal-review-answer.restore.r.restored-value-needs-verifying-again-undo · Restored shows with Undo, and History gets one line
**When** an answer is restored, **the system shall** show the message legal-review-answer.restore.t.restored with Undo (legal-review-table.r.undo-stays-10-seconds) and write the History line legal-review-answer.restore.t.history-restored; Undo sends a second call that puts back only that answer as it was just before: its value, review state, who verified or flagged it, reasoning and edited-by-hand mark.

```rule
id: legal-review-answer.restore.r.restored-value-needs-verifying-again-undo
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.restore.x.grace-restores-clavias-reading, legal-review-answer.restore.x.grace-undoes-the-restore]
sources:
  - pm:request-2026-11-30-review-tables.md "- 30. Messages: Restore"
  - pm:request-2026-11-30-review-tables.md " with Undo. History: "
```

## 3. Examples

```example
id: legal-review-answer.restore.x.grace-restores-clavias-reading
rules: [legal-review-answer.restore.r.history-restore-answer-sits-under-every, legal-review-answer.restore.r.restore-sits-under-every-earlier-different-value, legal-review-answer.restore.r.answer-goes-back-value-not-yet, legal-review-answer.restore.r.restored-value-needs-verifying-again-undo]
case: happy path
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
given:
  - Pylon MSA's Notice period: Clavia found 60 days in clause 14.2; Matt edited it to 90 days, then Lena edited it to 45 days, Verified by Lena
  - Notice deadline mentions @Notice period; Pylon's Notice deadline is Not yet verified
when: Grace opens History and presses Restore this answer under Clavia's 60 days
then:
  - Restore this answer showed under 60 days and under Matt's 90 days, and not under Lena's current 45 days
  - the answer reads 60 days, Not yet verified, with Clavia's reasoning for 60 days and [1] to clause 14.2
  - the message Restored 60 days. It needs verifying again. shows with Undo; History's newest line reads You restored 60 days
  - Pylon's Notice deadline gets the Needs review mark
  - read back: Lena reloads the table; Pylon's Notice period cell shows 60 days with no Verified mark
proof: none
```

```example
id: legal-review-answer.restore.x.grace-undoes-the-restore
rules: [legal-review-answer.restore.r.restored-value-needs-verifying-again-undo]
case: time
states: [legal-review-answer.s.verified]
given:
  - Grace has just restored 60 days over Lena's verified 45 days
when: Grace presses Undo
then:
  - the answer reads 45 days again, Verified by Lena
  - read back: Grace reopens the card; it shows 45 days and Verified
proof: none
```

```example
id: legal-review-answer.restore.x.sam-sees-no-restore
rules: [legal-review-answer.restore.r.restore-sits-under-every-earlier-different-value]
case: who-may
states: []
given:
  - Sam has View on Supplier renewals; Pylon's Notice period has three earlier values
when: Sam opens the answer's History, and a restore call in his name reaches the server
then:
  - the earlier values show, with no Restore this answer under any of them
  - the call is refused, and the answer is unchanged
proof: none
```

## 4. Ripple
None: a restore changes only the answer's own fields and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.restore.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.restore.k.copy | copy | n/a: a restore copies an earlier value of the same answer into it; a duplicated table carries no History (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.restore.k.outside | outside | n/a: it changes one answer in the app; nothing is sent and no one is notified |
| legal-review-answer.restore.k.who-may | who-may | legal-review-answer.restore.r.restore-sits-under-every-earlier-different-value |
| legal-review-answer.restore.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.restore.k.time | time | legal-review-answer.restore.r.restored-value-needs-verifying-again-undo |
| legal-review-answer.restore.k.empty-input | empty-input | n/a: Restore takes no input; it shows only under a value that differs from the current one, and an earlier empty answer (Not found, Not applicable) is restored as that empty kind |
| legal-review-answer.restore.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.restore.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.restore.k.read-cap | read-cap | n/a: it reads one answer's History, which lists every line of that one answer; no list of rows is read |
| legal-review-answer.restore.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.restore.t.restored | screen.review-side-panel.restore | Restored <value>. It needs verifying again. | the earlier value is the answer again, Not yet verified, with Clavia's reasoning when it was Clavia's reading; Undo for 10 seconds puts back the answer it replaced | legal-review-answer.restore.r.restored-value-needs-verifying-again-undo | n/a: no code yet |
| legal-review-answer.restore.t.history-restored | screen.review-side-panel.tab-history | restored <value> | History's line, after the person's name, for a restore | legal-review-answer.restore.r.restored-value-needs-verifying-again-undo | n/a: no code yet |

## 8. Open questions
None on this page.

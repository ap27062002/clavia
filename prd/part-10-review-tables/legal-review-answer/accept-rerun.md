---
id: legal-review-answer.accept-rerun
kind: action
thing: legal-review-answer
verb: update
title: Accept a re-run's different answer
feature: feat.review-table-reading.scope.accept-and-reject
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.accept, screen.review-document-view.entry-accept]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.needs-review, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.edited-by-hand, legal-review-answer.f.clavias-reading, legal-review-answer.f.waiting-reading, legal-review-answer.f.rerun-outcome]
writes_history: [kind.legal-review-answer-event.accepted-rerun, kind.legal-review-answer-event.undid-rerun]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Accept a re-run's different answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-accept-rerun.md](../../answers/legal-review-answer-accept-rerun.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When a re-run read a verified or hand-edited answer differently, the new reading waits under the answer with
Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits). A person who may edit
the answer presses Accept, in the card, on the answer's entry in the document view or in review mode. The new
reading becomes the answer, with its own reasoning, Not yet verified, and "Answer updated" with Undo follows.
History says what was accepted in place of what. Clavia never accepts for a person. Rejecting is
legal-review-answer.reject-rerun. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer · Accept makes the new reading the answer, Not yet verified
**When** a person who may review the row presses Accept under a waiting re-run reading, **the system shall** make that reading the answer with its own reasoning, citations and Needs review mark, keep it as Clavia's reading, clear the edited-by-hand mark, set it Not yet verified with no one recorded as having verified it (a flag on it stays, legal-review-answer.reread.r.a-flag-survives-a-rerun), empty legal-review-answer.f.waiting-reading, set the outcome to updated, write the History line legal-review-answer.accept-rerun.t.history-accepted, and show legal-review-answer.reread.t.answer-updated with Undo; the unreadable mark stays as it is.

```rule
id: legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer
ears: event
uses: [legal-review-answer.f.waiting-reading, legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.needs-review, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.edited-by-hand, legal-review-answer.f.clavias-reading, legal-review-answer.f.rerun-outcome, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-answer.accept-rerun.x.grace-accepts-1-apr]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "a re-run that differs from a verified answer still offers Accept ✓ / Reject ✕"
  - pm:request-2026-11-30-review-tables.md "- **Accept** (who may edit the answer): the new reading becomes the answer, **Not yet verified**, with its own reasoning; "
  - pm:request-2026-11-30-review-tables.md " with Undo follows. **Reject**: the answer stays; the new reading is dropped."
```

#### legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer · Undo after an Accept goes back to the old answer
**When** a person presses Undo on the Answer updated message that follows an Accept, while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** put back only that answer as it was before the Accept, verified or edited as it was, with the new reading waiting under it again with Accept and Reject, and write the History line legal-review-answer.reread.t.history-undid-rerun.

```rule
id: legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.edited-by-hand, legal-review-answer.f.waiting-reading, legal-review-table.r.undo-stays-10-seconds]
cases: [time]
states: [legal-review-answer.s.verified]
level: edge
ours: yes
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.accept-rerun.x.grace-undoes-the-accept]
sources:
  - pm:request-2026-11-30-review-tables.md "- 20.3 History: Re-run outcomes"
  - pm:request-2026-11-30-review-tables.md "(puts the old answer back)"
```

That the new reading waits again after the Undo is this page's reading of puts the old answer back, so it is
marked `ours: yes`: the request gives no quote for it. The Undo takes back the Accept, not the re-run, and an Undo
in this product takes back only the one step it follows (legal-template.r.what-undo-takes-back).

## 3. Examples

```example
id: legal-review-answer.accept-rerun.x.grace-accepts-1-apr
rules: [legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer]
case: happy path
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
given:
  - Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace; a re-run's 1 Apr 2027 waits under it with Accept and Reject
  - Notice deadline mentions @Renewal date; Pylon's Notice deadline is Not yet verified
when: Grace presses Accept on the card
then:
  - the answer reads 1 Apr 2027 with the new reading's reasoning, Not yet verified; Accept and Reject are gone
  - Answer updated shows with Undo; History's newest line reads You accepted the re-run 1 Apr 2027 in place of 1 Mar 2027
  - Pylon's Notice deadline gets the Needs review mark
  - read back: Matt reloads the table; the cell shows 1 Apr 2027 with no Verified mark, and the footer counts one fewer verified
proof: none
```

```example
id: legal-review-answer.accept-rerun.x.grace-undoes-the-accept
rules: [legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer]
case: time
states: [legal-review-answer.s.verified]
given:
  - Grace has just accepted 1 Apr 2027 over her verified 1 Mar 2027
when: Grace presses Undo
then:
  - the answer reads 1 Mar 2027, Verified by Grace, and 1 Apr 2027 waits under it again with Accept and Reject
  - read back: Grace reopens the card; History's newest line reads You undid the re-run and went back to 1 Mar 2027
proof: none
```

## 4. Ripple
None: an Accept changes only the answer's own fields and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.accept-rerun.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.accept-rerun.k.copy | copy | n/a: it copies nothing; a waiting reading is never copied, and a duplicated table reads its answers from the start |
| legal-review-answer.accept-rerun.k.outside | outside | n/a: it changes one answer in the app; nothing is sent and no one is notified |
| legal-review-answer.accept-rerun.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.accept-rerun.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.accept-rerun.k.time | time | legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer |
| legal-review-answer.accept-rerun.k.empty-input | empty-input | n/a: Accept takes no input; it shows only under a waiting reading, an empty one (Not found, Not applicable) included |
| legal-review-answer.accept-rerun.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.accept-rerun.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.accept-rerun.k.read-cap | read-cap | n/a: it reads one answer and its one row; no list of rows is read |
| legal-review-answer.accept-rerun.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.accept-rerun.t.history-accepted | screen.review-side-panel.tab-history | accepted the re-run <new> in place of <old> | History's line for an Accept: the re-run's reading is the answer now, in place of the answer that had been verified or edited | legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer | n/a: no code yet |

## 8. Open questions
None on this page.

---
id: legal-review-answer.reject-rerun
kind: action
thing: legal-review-answer
verb: update
title: Reject a re-run's different answer
feature: feat.review-table-reading.scope.accept-and-reject
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.reject, screen.review-document-view.entry-reject]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.waiting-reading, legal-review-answer.f.rerun-outcome]
writes_history: [kind.legal-review-answer-event.kept-over-rerun]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Reject a re-run's different answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-reject-rerun.md](../../answers/legal-review-answer-reject-rerun.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Reject is the other choice under a re-run's different reading of a verified or hand-edited answer, offered to
the same people as Accept and in the same three places. The answer stays exactly as it
was, verified or edited, and the new reading is dropped. History says what was kept over what. Clavia never rejects
for a person. Accepting is legal-review-answer.accept-rerun. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading · Reject keeps the answer and drops the new reading
**When** a person who may review the row presses Reject under a waiting re-run reading, **the system shall** leave the answer, its value, review state, verification, flag, reasoning, citations, Needs review and unreadable marks as they were, empty legal-review-answer.f.waiting-reading so Accept and Reject go, and write the History line legal-review-answer.reject-rerun.t.history-kept.

```rule
id: legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading
ears: event
uses: [legal-review-answer.f.waiting-reading, legal-review-answer.f.rerun-outcome, legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.needs-review, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-answer.reject-rerun.x.grace-keeps-1-mar]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "a re-run that differs from a verified answer still offers Accept ✓ / Reject ✕"
  - pm:request-2026-11-30-review-tables.md " with Undo follows. **Reject**: the answer stays; the new reading is dropped."
  - pm:request-2026-11-30-review-tables.md "- 20.3 History: Re-run outcomes"
```

The request gives a Reject no message and no Undo; a dropped reading comes back only with another re-run
(legal-review-answer.reread.r.a-new-reading-only-comes-from-a-rerun). That is
legal-review-answer.reject-rerun.r.no-message-after-a-reject.

#### legal-review-answer.reject-rerun.r.no-message-after-a-reject · A Reject shows no message
**When** a Reject is done, **the system shall** show no message and offer no Undo: the reading is gone, and another re-run reads it again.

```rule
id: legal-review-answer.reject-rerun.r.no-message-after-a-reject
ears: event
uses: [legal-review-answer.f.waiting-reading]
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.reject-rerun.x.grace-keeps-1-mar]
sources:
  - pm:request-2026-11-30-review-tables.md " with Undo follows. **Reject**: the answer stays; the new reading is dropped."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

## 3. Examples

```example
id: legal-review-answer.reject-rerun.x.grace-keeps-1-mar
rules: [legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading, legal-review-answer.reject-rerun.r.no-message-after-a-reject]
case: happy path
states: [legal-review-answer.s.verified]
given:
  - Pylon MSA's Renewal date reads 1 Mar 2027, Verified by Grace; a re-run's 1 Apr 2027 waits under it
when: Grace presses Reject on its entry in the document view
then:
  - the answer still reads 1 Mar 2027, Verified by Grace; Accept, Reject and 1 Apr 2027 are gone; no message shows
  - read back: Matt reloads the table and opens the card; it shows 1 Mar 2027 with no waiting reading, and History's newest line reads Grace kept 1 Mar 2027 over the re-run 1 Apr 2027
proof: none
```

## 4. Ripple
None: a Reject changes only the answer's waiting reading and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.reject-rerun.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.reject-rerun.k.copy | copy | n/a: it copies nothing; a waiting reading is never copied |
| legal-review-answer.reject-rerun.k.outside | outside | n/a: it changes one answer in the app; nothing is sent and no one is notified |
| legal-review-answer.reject-rerun.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.reject-rerun.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.reject-rerun.k.time | time | legal-review-answer.reject-rerun.r.no-message-after-a-reject |
| legal-review-answer.reject-rerun.k.empty-input | empty-input | n/a: Reject takes no input; it shows only under a waiting reading |
| legal-review-answer.reject-rerun.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.reject-rerun.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.reject-rerun.k.read-cap | read-cap | n/a: it reads one answer and its one row; no list of rows is read |
| legal-review-answer.reject-rerun.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.reject-rerun.t.history-kept | screen.review-side-panel.tab-history | kept <old> over the re-run <new> | History's line for a Reject: the answer stayed as it was and the re-run's reading was dropped | legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-answer-reject-message
blocks: [legal-review-answer.reject-rerun.r.no-message-after-a-reject]
ask: After Reject under a re-run's different answer, does a message show, with an Undo that brings the new reading back to wait again? The request gives Accept a message with Undo and says nothing for Reject.
options: [no message and no Undo; the reading is gone, and another re-run reads it again (recommended) | a message Kept the answer, with Undo that puts the new reading back under it]
recommended: no message and no Undo; the reading is gone, and another re-run reads it again
default_if_no_answer: no message and no Undo; the reading is gone, and another re-run reads it again
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: no message and no Undo; the reading is gone, and another re-run reads it again, carried into legal-review-answer.reject-rerun.r.no-message-after-a-reject
```

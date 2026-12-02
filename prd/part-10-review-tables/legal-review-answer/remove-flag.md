---
id: legal-review-answer.remove-flag
kind: action
thing: legal-review-answer
verb: update
title: Remove the flag from an answer
feature: feat.review-table-review.scope.flag
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.flagged, screen.review-document-view.entry-flagged]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.review-state, legal-review-answer.f.flagged-by]
writes_history: [kind.legal-review-answer-event.removed-the-flag]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Remove the flag from an answer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-remove-flag.md](../../answers/legal-review-answer-remove-flag.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person who may review the row clicks Flagged on a Flagged answer ("Flagged · click to remove the flag"), in its
card or on its open entry in the answers panel. The answer goes back to Not yet verified, keeping its value, and
History gets one line. The threads on it, the one tagged Flagged included, stay. Flagged is the same place on
screen as Flag, in its pressed state, so it has its own control id (screen.review-cell-card.flagged). Nothing of
it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.remove-flag.r.back-to-not-yet-verified · Removing the flag sets Not yet verified
**When** a person who may review the row clicks Flagged on an answer, **the system shall** set its review state to Not yet verified, empty legal-review-answer.f.flagged-by, write the History line legal-review-answer.remove-flag.t.history-removed-the-flag, and leave its value, empty kind, reasoning, citations, unreadable mark and comments as they are; it does not verify the answer.

```rule
id: legal-review-answer.remove-flag.r.back-to-not-yet-verified
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.flagged-by, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.needs-review, legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.flagged, legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.remove-flag.x.grace-removes-matts-flag]
sources:
  - pm:request-2026-11-30-review-tables.md "**Remove the flag** (click Flagged): back to Not yet verified."
  - pm:request-2026-11-30-review-tables.md "**Flag** — or **Flagged** ("
```

A verification the flag removed does not come back (legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state).
A Needs review mark does not come back, as after an unverify
(legal-review-answer.unverify.r.the-needs-review-mark-after-an-unverify).

#### legal-review-answer.remove-flag.r.no-message-and-no-undo · Removing a flag shows no message
**When** a flag is removed, **the system shall** show no message and offer no Undo, as for a flag, the card showing Flag again at once; a Needs review mark Clavia had put on the answer does not show again, since a person has looked.

```rule
id: legal-review-answer.remove-flag.r.no-message-and-no-undo
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.needs-review]
cases: [time]
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.remove-flag.x.grace-removes-matts-flag]
sources:
  - pm:request-2026-11-30-review-tables.md "History: "
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

The request's message table has a row for Verify and Unverify and none for the flag, and section 19.3 says a
flag shows no message; it does not say so for removing one. Removing one shows none either, by the PM's answer for
group 1 to q.legal-review-answer-remove-flag-message.

## 3. Examples

```example
id: legal-review-answer.remove-flag.x.grace-removes-matts-flag
rules: [legal-review-answer.remove-flag.r.back-to-not-yet-verified, legal-review-answer.remove-flag.r.no-message-and-no-undo]
case: happy path
states: [legal-review-answer.s.flagged, legal-review-answer.s.not-yet-verified]
given:
  - Brightline's Liability cap is Flagged by Matt, with his thread the cap looks wrong tagged Flagged
when: Grace hovers Flagged on its card (Flagged · click to remove the flag) and clicks it
then:
  - the card shows Flag and Verify again; the answer reads as before; no message shows and no Needs review mark comes back
  - Matt's thread stays, with its tag
  - read back: Matt reloads the table; the cell shows the answer with no Flagged mark, History's newest line reads Grace removed the flag, and the progress line counts one fewer flagged
proof: none
```

## 4. Ripple
None: it changes only the answer's own review fields and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.remove-flag.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.remove-flag.k.copy | copy | n/a: it copies nothing, and a duplicated table copies no flags (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.remove-flag.k.outside | outside | n/a: it changes one answer in the app and notifies no one, the person who flagged it included |
| legal-review-answer.remove-flag.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.remove-flag.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.remove-flag.k.time | time | legal-review-answer.remove-flag.r.no-message-and-no-undo |
| legal-review-answer.remove-flag.k.empty-input | empty-input | n/a: it takes no input; it acts on the Flagged answer it is pressed on, and Flagged shows only on a Flagged answer |
| legal-review-answer.remove-flag.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.remove-flag.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.remove-flag.k.read-cap | read-cap | n/a: it reads one answer and its one row, to know who may act; no list of rows is read |
| legal-review-answer.remove-flag.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.remove-flag.t.click-to-remove-the-flag | screen.review-cell-card.flagged | Flagged · click to remove the flag | the answer is Flagged; clicking sets it back to Not yet verified, without verifying it | legal-review-answer.remove-flag.r.back-to-not-yet-verified | n/a: no code yet |
| legal-review-answer.remove-flag.t.history-removed-the-flag | screen.review-side-panel.tab-history | removed the flag | History's line, after the person's name, for taking a flag off | legal-review-answer.remove-flag.r.back-to-not-yet-verified | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-answer-remove-flag-message
blocks: [legal-review-answer.remove-flag.r.no-message-and-no-undo]
ask: When a person removes a flag (clicks Flagged), does a message show, and is there an Undo? A flag itself shows no message; the request's message list has no row for removing one.
options: [no message and no Undo, as for a flag; the card shows Flag again at once (recommended) | a message Flag removed, with Undo that puts the flag back]
recommended: no message and no Undo, as for a flag; the card shows Flag again at once
default_if_no_answer: no message and no Undo, as for a flag; the card shows Flag again at once
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: no message and no Undo, as for a flag; the card shows Flag again at once, carried into legal-review-answer.remove-flag.r.no-message-and-no-undo
```

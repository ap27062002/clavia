---
id: legal-review-answer.choose-an-answer
kind: action
thing: legal-review-answer
verb: update
title: Choose one of two possible answers
feature: feat.review-table-review.scope.two-possible-answers
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.use]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.value, legal-review-answer.f.two-answers, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review]
writes_history: [kind.legal-review-answer-event.chose-one-of-two]
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Choose one of two possible answers

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-choose-an-answer.md](../../answers/legal-review-answer-choose-an-answer.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When Clavia found two readings the document allows (legal-review-answer.f.two-answers), the card shows each with
its clause and page, and Use under each, and Verify is off (legal-review-answer.verify.r.off-on-two-possible-answers).
A person who may review the row presses Use on one: it becomes the answer and is verified by them, and the other
reading goes. "Answer chosen and verified." shows with Undo, which puts back only that answer with its two
choices. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.choose-an-answer.r.use-chooses-and-verifies · Use makes one reading the answer and verifies it
**When** a person who may review the row presses Use on one of two possible answers, **the system shall** make that reading the answer, empty legal-review-answer.f.two-answers, set it Verified by that person today, end its Needs review mark and remove any flag, keep Clavia's reasoning and citations and the unreadable mark as they are, show the message legal-review-answer.choose-an-answer.t.chosen with Undo, and write the History line legal-review-answer.choose-an-answer.t.history-chose.

```rule
id: legal-review-answer.choose-an-answer.r.use-chooses-and-verifies
ears: event
uses: [legal-review-answer.f.two-answers, legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.choose-an-answer.x.grace-uses-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Two possible answers:** each is shown with its clause and page, and **Use**: "
  - pm:request-2026-11-30-review-tables.md "- 30. Messages: Two answers"
```

Whether a later re-run treats the chosen answer as edited by hand is
legal-review-answer.choose-an-answer.r.a-chosen-answer-and-edited-by-hand. A flagged answer with two readings is
the one case where Use removes a flag; the request says Use verifies, and a Verified answer holds no flag
(legal-review-answer.r.one-review-state-at-a-time).

#### legal-review-answer.choose-an-answer.r.undo-puts-back-only-that-answer · Undo puts back only that answer, with its two choices
**When** a person presses Undo on the Answer chosen and verified message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that puts back only that answer as it was: both readings with Use, Not yet verified with its Needs review mark, and its flag if it had one; no other answer of the row changes.

```rule
id: legal-review-answer.choose-an-answer.r.undo-puts-back-only-that-answer
ears: event
uses: [legal-review-answer.f.two-answers, legal-review-answer.f.review-state, legal-review-answer.f.needs-review, legal-review-answer.f.flagged-by, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: [legal-review-answer.s.not-yet-verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.choose-an-answer.x.grace-undoes-the-use]
sources:
  - pm:request-2026-11-30-review-tables.md " with Undo, which puts back only that answer with its two choices. (Fixes the prototype, whose Undo after Use failed.)"
```

#### legal-review-answer.choose-an-answer.r.a-chosen-answer-and-edited-by-hand · Is a chosen answer edited by hand
**When** an answer is chosen with Use, **the system shall** leave legal-review-answer.f.edited-by-hand as it was, since Use keeps one of Clavia's readings and is no edit by hand; the answer is Verified, so a later re-run that reads differently waits for Accept or Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits).

```rule
id: legal-review-answer.choose-an-answer.r.a-chosen-answer-and-edited-by-hand
ears: event
uses: [legal-review-answer.f.edited-by-hand]
cases: []
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.choose-an-answer.x.grace-uses-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- 15.6 Re-run (column, row, answer): A different answer, and the answer was **verified or edited by hand**"
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

## 3. Examples

```example
id: legal-review-answer.choose-an-answer.x.grace-uses-90-days
rules: [legal-review-answer.choose-an-answer.r.use-chooses-and-verifies, legal-review-answer.choose-an-answer.r.a-chosen-answer-and-edited-by-hand, legal-review-answer.verify.r.off-on-two-possible-answers]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
given:
  - Brightline's Notice period holds two possible answers, 60 days (clause 9.1, page 4) and 90 days (Schedule 2, page 18), with Needs review; Verify is off
  - Notice deadline mentions @Notice period; Brightline's Notice deadline is Not yet verified
when: Grace presses Use under 90 days
then:
  - the answer reads 90 days, Verified by Grace; the two choices and the Needs review mark are gone
  - the message Answer chosen and verified. shows with Undo
  - History's newest line reads You chose 90 days from Schedule 2, and verified it
  - Brightline's Notice deadline gets the Needs review mark
  - read back: Matt reloads the table; Brightline's cell shows 90 days with the Verified mark, not 60 days or 90 days
proof: none
```

```example
id: legal-review-answer.choose-an-answer.x.grace-undoes-the-use
rules: [legal-review-answer.choose-an-answer.r.undo-puts-back-only-that-answer]
case: time
states: [legal-review-answer.s.not-yet-verified]
given:
  - Grace has just used 90 days on Brightline's Notice period; Brightline's Renewal date was verified earlier by Matt
when: Grace presses Undo
then:
  - the Notice period shows 60 days or 90 days again, each with Use, Not yet verified with Needs review
  - the Renewal date stays Verified by Matt
  - read back: Grace reopens the card; both readings and their Use buttons are there, and Verify is off
proof: none
```

## 4. Ripple
None: Use changes only the answer's own fields and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.choose-an-answer.k.same-time | same-time | legal-review-answer.r.two-review-acts-at-once |
| legal-review-answer.choose-an-answer.k.copy | copy | n/a: Use copies nothing; a duplicated table reads its answers again (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.choose-an-answer.k.outside | outside | n/a: it changes one answer in the app; nothing is sent and no one is notified |
| legal-review-answer.choose-an-answer.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.choose-an-answer.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.choose-an-answer.k.time | time | legal-review-answer.choose-an-answer.r.undo-puts-back-only-that-answer |
| legal-review-answer.choose-an-answer.k.empty-input | empty-input | n/a: Use takes no input; it shows only under one of two readings, and picks that one |
| legal-review-answer.choose-an-answer.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.choose-an-answer.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-answer.choose-an-answer.k.read-cap | read-cap | n/a: it reads one answer and its one row, to know who may act; no list of rows is read |
| legal-review-answer.choose-an-answer.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.choose-an-answer.t.chosen | screen.review-cell-card.use | Answer chosen and verified. | the reading under the Use pressed is now the answer, Verified by this person, and the other reading is gone; Undo for 10 seconds puts both back | legal-review-answer.choose-an-answer.r.use-chooses-and-verifies | n/a: no code yet |
| legal-review-answer.choose-an-answer.t.history-chose | screen.review-side-panel.tab-history | chose <X> from <clause>, and verified it | History's line for Use: which reading was kept, where in the document it was read, and that it was verified | legal-review-answer.choose-an-answer.r.use-chooses-and-verifies | n/a: no code yet |

## 8. Open questions
None on this page. Use is no edit by hand: group 3's answer to
q.legal-review-answer-use-counts-as-an-edit, on legal-review-answer/00-about.md.

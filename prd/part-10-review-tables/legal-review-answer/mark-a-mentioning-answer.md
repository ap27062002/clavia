---
id: legal-review-answer.mark-a-mentioning-answer
kind: action
thing: legal-review-answer
verb: domain
title: Mark an answer Needs review when an answer it mentions changes
feature: feat.review-table-columns.scope.mentions
who_may: [actor.clavia]
started_from: []
started_by: [legal-review-answer.edit, legal-review-answer.restore, legal-review-answer.reread, legal-review-answer.accept-rerun, legal-review-answer.choose-an-answer, legal-review-answer.change-from-chat]
touches: []
writes_fields: [legal-review-answer.f.needs-review]
writes_history: [kind.legal-review-answer-event.marked-needs-review-column-changed]
edits_kinds: []
reads: [legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Mark an answer Needs review when an answer it mentions changes

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-mark-a-mentioning-answer.md](../../answers/legal-review-answer-mark-a-mentioning-answer.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A column whose prompt mentions other columns (@Renewal date, @Notice period: legal-review-column.f.mentions) uses
those columns' answers from the same row. When one of those answers changes (an edit, a bulk edit by chat, a
restore, Use on one of two answers, a re-run that changes it, or an accepted re-run), the answer of the same row in
each mentioning column is marked Needs review if it is not verified. A verified answer stays verified. Nothing is
read again: the mark asks a person to look, and a re-run of the mentioning column reads it again. Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.mark-a-mentioning-answer.r.an-unverified-mentioning-answer-is-marked-needs-review · A Not yet verified mentioning answer is marked Needs review
**When** an answer changes and another column's prompt mentions its column, **the system shall** set legal-review-answer.f.needs-review on the same row's answer in each mentioning column that is Not yet verified, leave its value, reasoning and citations as they are, write the History line legal-review-answer.mark-a-mentioning-answer.t.history-column-changed on it, and read nothing again; a Flagged mentioning answer stays Flagged, its flag's mark already showing in place of Needs review.

```rule
id: legal-review-answer.mark-a-mentioning-answer.r.an-unverified-mentioning-answer-is-marked-needs-review
ears: event
uses: [legal-review-column.f.mentions, legal-review-answer.f.needs-review, legal-review-answer.f.review-state, legal-review-answer.f.value, conv.review-reading.r.needs-review-when-a-mentioned-answer-changed]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.mark-a-mentioning-answer.x.grace-edits-pylons-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- When a mentioned answer changes (edited, re-run, restored), that row's answer in the mentioning column is marked **Needs review** if it is not verified. **A verified answer stays verified.**"
  - pm:request-2026-11-30-review-tables.md "- 20.3 History: A mentioned answer changed"
```

A column read after the columns it mentions in the same reading is read with the new answers
(conv.review-reading.r.worked-answer-asked-prompt-mentions-depends), and needs no mark. A mention of a mentioning
column (Notice deadline mentioned by a third column) marks that third column's answer only when the Notice deadline
answer itself changes, which a mark does not do.

#### legal-review-answer.mark-a-mentioning-answer.r.a-verified-answer-stays-verified · A verified mentioning answer stays verified
**While** the same row's answer in a mentioning column is Verified, **when** an answer it mentions changes, **the system shall** leave it Verified, unmarked, with no History line.

```rule
id: legal-review-answer.mark-a-mentioning-answer.r.a-verified-answer-stays-verified
ears: complex
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.needs-review]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.mark-a-mentioning-answer.x.grace-edits-pylons-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md " **A verified answer stays verified.**"
```

## 3. Examples

```example
id: legal-review-answer.mark-a-mentioning-answer.x.grace-edits-pylons-notice-period
rules: [legal-review-answer.mark-a-mentioning-answer.r.an-unverified-mentioning-answer-is-marked-needs-review, legal-review-answer.mark-a-mentioning-answer.r.a-verified-answer-stays-verified]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
given:
  - Notice deadline's prompt is The last day to give notice: @Renewal date minus @Notice period
  - Pylon MSA's Notice deadline reads 1 Dec 2026, Not yet verified; Quill's reads 15 Feb 2027, Verified by Lena
when: Grace edits Pylon's Notice period from 90 days to 60 days, and Matt edits Quill's Notice period from 30 days to 60 days
then:
  - Pylon's Notice deadline still reads 1 Dec 2026 and now has the Needs review mark; History reads Clavia marked it Needs review: Notice period changed
  - Quill's Notice deadline stays Verified by Lena, with no mark and no new History line
  - read back: Lena opens review mode; Pylon's Notice deadline is in the queue (for those whose rows it is), Quill's is not
proof: none
```

## 4. Ripple
None: the mark changes one field of the mentioning answer and no link (legal-review-answer, section 6). The mention
itself is legal-review-column.l.mentions, which it only reads.

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.mark-a-mentioning-answer.k.same-time | same-time | n/a: setting the mark twice leaves it set; two changes of the mentioned answer each write their own History line |
| legal-review-answer.mark-a-mentioning-answer.k.copy | copy | n/a: a mark is never copied; a duplicated table reads its answers from the start |
| legal-review-answer.mark-a-mentioning-answer.k.outside | outside | n/a: it sets a mark in the app; nothing is sent and no one is notified |
| legal-review-answer.mark-a-mentioning-answer.k.who-may | who-may | n/a: no person calls it; the change that starts it checks who may make it (legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer) |
| legal-review-answer.mark-a-mentioning-answer.k.time | time | n/a: the mark is set when the mentioned answer changes, and ends when a person verifies, edits or flags the answer; no timer changes it |
| legal-review-answer.mark-a-mentioning-answer.k.empty-input | empty-input | n/a: it takes no input; a mentioned answer that changes to Not found or Not applicable marks the mentioning answer like any other change, and its next reading follows conv.review-reading.r.mentioned-answer-empty-answer-not-applicable |
| legal-review-answer.mark-a-mentioning-answer.k.deleted-link | deleted-link | legal-review-column.remove.r.a-mention-becomes-plain-text |
| legal-review-answer.mark-a-mentioning-answer.k.read-cap | read-cap | n/a: it reads the mentions of the table's columns, at most 100 (legal-review-table.r.at-most-100-columns), and one answer per mentioning column in one row |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.mark-a-mentioning-answer.t.history-column-changed | screen.review-side-panel.tab-history | marked it Needs review: <column> changed | History's line, under Clavia's quill, on a mentioning answer whose mentioned answer changed; the answer was not read again | legal-review-answer.mark-a-mentioning-answer.r.an-unverified-mentioning-answer-is-marked-needs-review | n/a: no code yet |

## 8. Open questions
None on this page.

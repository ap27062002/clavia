---
id: legal-review-view.set-wrap
kind: action
thing: legal-review-view
verb: update
title: Turn Wrap text on or off for a review table, for yourself
feature: feat.review-table-filters.scope.wrap
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-table.wrap-text]
started_by: []
touches: [legal-review-view.l.table]
writes_fields: [legal-review-view.f.wrap, legal-review-view.f.table, legal-review-view.f.person]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Turn Wrap text on or off for a review table, for yourself

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-view-set-wrap.md](../../answers/legal-review-view-set-wrap.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Wrap text**, in the toolbar's **View options** menu, turns wrapping of answers on or off in the person's own grid: on, every
answer shows in full; off, a long answer is cut at its last whole word with "…" and shows in full on
hover. It is kept per person per table. Before the first press it is off
(legal-review-view.r.the-plain-view-before-any-change). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them · On shows answers in full; off cuts them at a whole word
**When** a person presses Wrap text in the toolbar's View options menu, **the system shall** turn wrapping the other way in their grid: on, every answer shows in full; off, an answer too long for its cell is cut at its last whole word with … and shows in full on hover.

```rule
id: legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them
ears: event
uses: [legal-review-view.f.wrap]
cases: []
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-view.set-wrap.x.grace-wraps]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "View options (holding Wrap text)"
  - pm:request-2026-11-30-review-tables.md "On: answers show in full; off: an answer is cut at its last whole word with"
  - pm:request-2026-11-30-review-tables.md "and shows in full on hover. Kept per person per table"
```

#### legal-review-view.set-wrap.r.wrap-is-each-persons-own · Wrap text changes only the person's own grid
**If** Wrap text is changed in the name of someone who may not see the table, **then the system shall** refuse it; anyone on the table turns wrapping on or off in their own grid only, kept in their view, every role alike.

```rule
id: legal-review-view.set-wrap.r.wrap-is-each-persons-own
ears: unwanted
uses: [legal-review-table.c.may-change-their-own-view, legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.wrap, legal-review-view.f.sort, legal-review-view.f.filters, legal-review-view.f.hidden-columns, legal-review-view.f.widths]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.set-wrap.x.grace-wraps, legal-review-view.set-wrap.x.a-call-for-priya]
sources:
  - pm:request-2026-11-30-review-tables.md "Sort, filter, search, hide columns, wrap text (for themselves)"
```

## 3. Examples

```example
id: legal-review-view.set-wrap.x.grace-wraps
rules: [legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them, legal-review-view.set-wrap.r.wrap-is-each-persons-own]
case: happy path
states: []
given:
  - Liability cap reads "Capped at the fees paid in the 12 months before the claim, except for breach of confidentiality" on row 4; Grace's wrap is off and her grid shows "Capped at the fees paid in the 12…"
when: Grace opens View options and presses Wrap text
then:
  - row 4 shows the whole answer over several lines in her grid; Matt's grid still cuts it
  - pressing Wrap text again cuts it again at its last whole word, with the whole answer on hover
  - read back: Grace turns it on, opens the table the next day, and answers still show in full
proof: none
```

```example
id: legal-review-view.set-wrap.x.a-call-for-priya
rules: [legal-review-view.set-wrap.r.wrap-is-each-persons-own]
case: who-may
states: []
given:
  - Priya, a Legal Junior, is not on "Supplier renewals"
when: a wrap change is sent in her name
then:
  - the call is refused and no view is written
  - read back: Grace's view is as it was
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-view.set-wrap~legal-review-view.l.table | legal-review-view.l.table | keep | the table and its answers are not changed; only this person's view of it wraps or not | legal-review-view.set-wrap.r.wrap-is-each-persons-own | decided | see legal-review-view.set-wrap.r.wrap-is-each-persons-own |

## 5. People part way through
None: a person's view has no part-way state, and no reach row names one (legal-review-view, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-view.set-wrap.k.same-time | same-time | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.set-wrap.k.copy | copy | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-view.set-wrap.k.outside | outside | n/a: wrapping sends nothing out of the app |
| legal-review-view.set-wrap.k.who-may | who-may | legal-review-view.set-wrap.r.wrap-is-each-persons-own |
| legal-review-view.set-wrap.k.server-check | server-check | legal-review-view.set-wrap.r.wrap-is-each-persons-own |
| legal-review-view.set-wrap.k.time | time | n/a: the setting holds until the person presses Wrap text again |
| legal-review-view.set-wrap.k.changed-while-open | changed-while-open | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.set-wrap.k.empty-input | empty-input | legal-review-view.r.the-plain-view-before-any-change |
| legal-review-view.set-wrap.k.deleted-link | deleted-link | n/a: wrap names no column or row; a deleted table takes the view with it (legal-review-view.l.table) |
| legal-review-view.set-wrap.k.read-cap | read-cap | n/a: it reads only the table it is set on |
| legal-review-view.set-wrap.k.read-only | read-only | legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-view.set-wrap.t.wrap-text | screen.review-table.wrap-text | Wrap text | turns full answers on or off in this person's grid only; off cuts a long answer at its last whole word with … and shows it in full on hover | legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them | n/a: no code yet |

## 8. Open questions
None: what is open about a person's view is on legal-review-view/00-about.md.

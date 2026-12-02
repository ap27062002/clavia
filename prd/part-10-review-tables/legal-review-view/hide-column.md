---
id: legal-review-view.hide-column
kind: action
thing: legal-review-view
verb: update
title: Hide a column of a review table, for yourself
feature: feat.review-table-filters.scope.hide
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-menu.hide]
started_by: []
touches: [legal-review-view.l.hidden-columns]
writes_fields: [legal-review-view.f.hidden-columns, legal-review-view.f.table, legal-review-view.f.person]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Hide a column of a review table, for yourself

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-view-hide-column.md](../../answers/legal-review-view-hide-column.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Anyone who may see a table picks **Hide column** in a column's menu. The column leaves that person's grid
only; its answers are kept and everyone else still sees it. The toolbar then shows **N hidden
columns**, from which it is shown again (legal-review-view.show-column). "Column hidden. Show it again
from the toolbar." follows with Undo. Hiding by chat is legal-review-view.change-from-chat. Nothing of
it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-view.hide-column.r.hidden-for-this-person-only · Hide takes the column out of this person's grid only
**When** a person picks Hide column in a column's menu, **the system shall** take that column out of their grid only, keep its answers, show N hidden columns on their toolbar, and say legal-review-view.hide-column.t.column-hidden with Undo, which shows the column again.

```rule
id: legal-review-view.hide-column.r.hidden-for-this-person-only
ears: event
uses: [legal-review-view.f.hidden-columns]
cases: [time]
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-view.hide-column.x.grace-hides-governing-law]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Column menu: Edit question, Run again, Verify all in this column, Sort A to Z, Sort Z to A, Clear sort, Filter by this column, Hide column, Delete column."
  - pm:request-2026-11-30-review-tables.md "**Hide:** for this person only."
  - pm:request-2026-11-30-review-tables.md "Column hidden. Show it again from the toolbar."
```

Undo is a second call that shows the column (legal-review-view.show-column), as the chat's Undo for
Hide is (legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view).

#### legal-review-view.hide-column.r.a-hidden-column-is-left-out-of-counts-not-filters · A hidden column still filters, but leaves the counts and the export
**While** a column is hidden for a person, **the system shall** still offer it as a filter field and apply their rules on it, but leave its answers out of their Cell status matches, their footer's counts and their export.

```rule
id: legal-review-view.hide-column.r.a-hidden-column-is-left-out-of-counts-not-filters
ears: state
uses: [legal-review-view.f.hidden-columns, legal-review-view.f.filters, legal-review-answer.c.is-counted]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.hide-column.x.grace-hides-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "Every column (also hidden ones)"
  - pm:request-2026-11-30-review-tables.md "T counts every answer in the columns shown to that person, except unreadable cells, so these counts and review mode's queue (22.2) always agree."
  - pm:request-2026-11-30-review-tables.md "shown columns in shown order."
```

#### legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves · Every role hides columns for itself
**If** a hide request comes in for someone off the table, or who can no longer see it, **then the system shall** refuse it; the owner, Legal Admins, Edit, Review and View may each hide columns, and a hide is saved in that person's own view of the table alone.

```rule
id: legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves
ears: unwanted
uses: [legal-review-table.c.may-change-their-own-view, legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.hidden-columns, legal-review-view.f.sort, legal-review-view.f.filters, legal-review-view.f.wrap, legal-review-view.f.widths]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.hide-column.x.tom-hides-nina-still-sees, legal-review-view.hide-column.x.grace-hides-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "Sort, filter, search, hide columns, wrap text (for themselves)"
```

On an archived table the owner and Legal Admins may still hide columns in their own view
(legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table).

## 3. Examples

```example
id: legal-review-view.hide-column.x.grace-hides-governing-law
rules: [legal-review-view.hide-column.r.hidden-for-this-person-only, legal-review-view.hide-column.r.a-hidden-column-is-left-out-of-counts-not-filters, legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves]
case: time
states: []
given:
  - Grace's grid of "Supplier renewals" shows Renewal date, Notice period and Governing law; Governing law has 3 answers that need review
when: Grace picks Hide column in Governing law's menu
then:
  - Governing law leaves her grid; "Column hidden. Show it again from the toolbar." shows with Undo; the toolbar reads 1 hidden column
  - her footer no longer counts its answers; Governing law is still a field in her filter builder
  - Matt still sees Governing law
  - read back: Grace opens the table the next day and Governing law is still hidden for her; pressing Undo at once would have shown it again
proof: none
```

```example
id: legal-review-view.hide-column.x.tom-hides-nina-still-sees
rules: [legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves]
case: who-may
states: []
given:
  - Tom has View and Nina has Review on "Supplier renewals"; Priya, a Legal Junior, is not on it
when: Tom hides Notice period, and a hide is sent in Priya's name
then:
  - Tom's grid hides Notice period; Nina's does not
  - Priya's call is refused
  - read back: Nina reopens the table and sees Notice period
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-view.hide-column~legal-review-view.l.hidden-columns | legal-review-view.l.hidden-columns | keep | the column and its answers are not changed; the person's view stores its id as hidden | legal-review-view.hide-column.r.hidden-for-this-person-only | decided | see legal-review-view.hide-column.r.hidden-for-this-person-only |

## 5. People part way through
None: a person's view has no part-way state, and no reach row names one (legal-review-view, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-view.hide-column.k.same-time | same-time | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.hide-column.k.copy | copy | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-view.hide-column.k.outside | outside | n/a: hiding a column sends nothing out of the app |
| legal-review-view.hide-column.k.who-may | who-may | legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves |
| legal-review-view.hide-column.k.server-check | server-check | legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves |
| legal-review-view.hide-column.k.time | time | legal-review-view.hide-column.r.hidden-for-this-person-only |
| legal-review-view.hide-column.k.changed-while-open | changed-while-open | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.hide-column.k.empty-input | empty-input | n/a: Hide acts on the column whose menu is open and takes no input |
| legal-review-view.hide-column.k.deleted-link | deleted-link | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-view.hide-column.k.read-cap | read-cap | n/a: it reads only the table and the column it hides |
| legal-review-view.hide-column.k.read-only | read-only | legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-view.hide-column.t.column-hidden | screen.review-column-menu.hide | Column hidden. Show it again from the toolbar. Undo | the column is gone from this person's grid only, its answers kept; N hidden columns on the toolbar (screen.review-table.hidden-columns) shows it again, and Undo (screen.review-toast.undo) within 10 seconds does the same | legal-review-view.hide-column.r.hidden-for-this-person-only | n/a: no code yet |

## 8. Open questions
None: what is open about a person's view is on legal-review-view/00-about.md.

---
id: legal-review-view.filter
kind: action
thing: legal-review-view
verb: update
title: Filter a review table's rows, for yourself
feature: feat.review-table-filters.scope.apply
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-filter-builder.apply, screen.review-filter-builder.clear-all, screen.review-table.progress-need-review, screen.review-table.progress-verified, screen.review-table.progress-flagged, screen.review-table.progress-comments, screen.review-table.clear-the-filters]
started_by: []
touches: [legal-review-view.l.filter-columns, legal-review-view.l.filter-people]
writes_fields: [legal-review-view.f.filters, legal-review-view.f.table, legal-review-view.f.person]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column, legal-review-answer, legal-review-row]
ours: no-code-yet
status: draft
old_ids: [legal-review-view.filter.r.the-progress-line-buttons-filter -> legal-review-view.filter.r.the-footer-counts-filter, legal-review-view.filter.x.nina-clicks-assigned-to-you -> legal-review-view.filter.x.nina-clicks-need-review]
---

# Filter a review table's rows, for yourself

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-view-filter.md](../../answers/legal-review-view-filter.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Anyone who may see a table narrows its rows with the filter builder, opened from the toolbar's
**Filter** or from a column's menu › **Filter by this column**. Rules (a field, a condition, a value) and one level of
groups are set in the builder and take effect only on **Apply**. The full builder is kept, though the new design
does not draw it yet (dec.2026-12-02.review-tables-follow-the-new-design). The footer's counts (N need review,
N verified, N flagged, N comments) and the grid's Clear the filters set the filters in one click; the footer has
no N assigned to you any more (dec.2026-12-02.the-footer-shows-progress-and-count-filters).
The filters are the person's own and are kept for them on that table
(legal-review-view.r.settings-kept-per-person-per-table). Filters asked for in the chat are
legal-review-view.change-from-chat. Which conditions each kind of field offers is
kinds-legal-review-filter-condition. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

### Opening the builder

#### legal-review-view.filter.r.toolbar-filter-column-menu-filter-new · The builder opens from the toolbar, or from a column with a rule for it
**When** a person picks the toolbar's Filter, **the system shall** open the filter builder with their rules; **when** they pick Filter by this column in a column's menu, it shall open it with a new rule for that column already added.

```rule
id: legal-review-view.filter.r.toolbar-filter-column-menu-filter-new
ears: event
uses: [legal-review-view.f.filters]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "From the toolbar **Filter**, or from a column's menu › **Filter** (with a new rule for that column already added)."
  - pm:request-2026-12-02-review-tables-new-design.md "the full filter (And / Or, groups, Cell status, Assigned to);"
```

#### legal-review-view.filter.r.title-apply-filters-close-changes-apply · Changes in the builder apply only on Apply
**While** the builder titled Apply filters is open, **the system shall** change nothing in the grid until Apply is pressed, and × Close shall close it leaving the filters as they were.

```rule
id: legal-review-view.filter.r.title-apply-filters-close-changes-apply
ears: state
uses: [legal-review-view.f.filters]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-closes-without-applying]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes apply only on **Apply**."
```

#### legal-review-view.filter.r.no-rules-blank-rule-shown · With no rules, one blank rule shows
**While** the person has no filter rules, **the system shall** open the builder with one blank rule.

```rule
id: legal-review-view.filter.r.no-rules-blank-rule-shown
ears: state
uses: [legal-review-view.f.filters]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "With no rules, one blank rule is shown."
```

#### legal-review-view.filter.r.empty-no-filters-yet-add-narrow · The builder's empty state
**While** the builder holds no rule at all, after the last one is removed, **the system shall** show "No filters yet. Add one to narrow the rows."

```rule
id: legal-review-view.filter.r.empty-no-filters-yet-add-narrow
ears: state
uses: [legal-review-view.f.filters]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-removes-every-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "No filters yet. Add one to narrow the rows."
```

#### legal-review-view.filter.r.filters-person-own-never-change-others · Filters are the person's own
**If** someone who may not see the table tries to filter it, **then the system shall** refuse; for everyone who may see it, whatever their role, filters change only their own grid and are kept for them on that table, never what others see.

```rule
id: legal-review-view.filter.r.filters-person-own-never-change-others
ears: unwanted
uses: [legal-review-table.c.may-change-their-own-view, legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.filters, legal-review-view.f.sort, legal-review-view.f.wrap, legal-review-view.f.widths, legal-review-view.f.hidden-columns]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.nina-filters-grace-does-not-see-it, legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "Filters are the person's own (12): they never change what others see."
```

The person's other settings are left as they are. On an archived table the owner and Legal
Admins may still filter their own view (legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table).

### Rules and groups

#### legal-review-view.filter.r.rule-lead-word-first-after-set · A rule's lead word: Where, then And or Or for all
**The system shall** give each rule a lead word, Field, Condition, Value, Turn into a group and Remove, where the first rule reads Where and the rules after it all read the And or Or picked on the second row.

```rule
id: legal-review-view.filter.r.rule-lead-word-first-after-set
ears: ubiquitous
uses: [legal-review-view.f.filters]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.either-party-or-us-only]
sources:
  - pm:request-2026-11-30-review-tables.md "A rule: the lead word ("
  - pm:request-2026-11-30-review-tables.md "after it, set once for all on the second row), **Field**, **Condition**, **Value**, **Turn into a group**, and **Remove**."
```

#### legal-review-view.filter.r.group-holds-rules-own-default-add · A group holds rules with its own lead word, one level deep
**The system shall** let a group hold rules with their own Where, And or Or, Or by default, with Add filter to group and Remove group, allow no group inside a group, and turn a group left with one rule back into a rule.

```rule
id: legal-review-view.filter.r.group-holds-rules-own-default-add
ears: ubiquitous
uses: [legal-review-view.f.filters]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.either-party-or-us-only]
sources:
  - pm:request-2026-11-30-review-tables.md "(default **Or**), **Add filter to group** and **Remove group**. One level only; a group of one rule becomes a rule again."
```

#### legal-review-view.filter.r.footer-new-filter-reuses-empty-row · The footer: New filter reuses an empty row first
**When** the person presses + New filter, **the system shall** fill in an empty rule already in the builder before it adds a new one; the footer also holds + New group, Clear all and Apply.

```rule
id: legal-review-view.filter.r.footer-new-filter-reuses-empty-row
ears: event
uses: [legal-review-view.f.filters]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "(reuses an empty row first), **+ New group**, **Clear all**, **Apply**."
```

#### legal-review-view.filter.r.clear-all-empties-the-builder · Clear all empties the builder; Apply then clears the filters
**When** the person presses Clear all, **the system shall** take every rule and group out of the builder, and on Apply clear the person's filters and say legal-review-view.filter.t.filters-cleared.

```rule
id: legal-review-view.filter.r.clear-all-empties-the-builder
ears: event
uses: [legal-review-view.f.filters]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-removes-every-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes apply only on **Apply**."
  - pm:request-2026-11-30-review-tables.md "New one replaces"
```

### Fields and conditions

#### legal-review-view.filter.r.the-fields · The fields: Document, every column, Cell status, Assigned to
**The system shall** offer as a rule's field the Document (the document's name, as text), every column of the table, hidden ones too, Cell status (a state) and Assigned to (a pick).

```rule
id: legal-review-view.filter.r.the-fields
ears: ubiquitous
uses: [legal-review-row.f.name, legal-review-column.f.name, legal-review-row.f.assignee, legal-review-view.f.hidden-columns]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "#13 Filter over every column by type, Cell status, Assigned to and the document's name."
  - pm:request-2026-11-30-review-tables.md "Every column (also hidden ones)"
```

#### legal-review-view.filter.r.a-columns-kind-follows-its-type · A column's field kind follows its answer type
**The system shall** treat a Free text column as text, a Date column as a date, a Number or Currency column as a number, and a Single select, Multi-select or Yes / No column as a pick (a Yes / No column with Is and Is not), each with the conditions of kinds-legal-review-filter-condition for its kind; there is no Clause text column.

```rule
id: legal-review-view.filter.r.a-columns-kind-follows-its-type
ears: ubiquitous
uses: [legal-review-column.f.answer-type, legal-review-column.f.options]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period, legal-review-view.filter.x.either-party-or-us-only]
sources:
  - pm:request-2026-11-30-review-tables.md "By its type: Free text and Clause text → text; Date → date; Number and Currency → number; Pick list → pick"
  - pm:request-2026-12-02-review-tables-new-design.md "Free text, Single select, Multi-select, Yes / No, Date, Number and Currency."
```

Each condition of each kind is a row of kinds-legal-review-filter-condition (wave 3): text Contains,
Does not contain, Is empty, Is not empty, matched with upper and lower case the same; pick Is, Is not,
Is empty, Is not empty, where Is matches a Multi-select answer that includes the option and a Yes / No
column's values are Yes and No; date Is
before, Is after, Is empty, Is not empty, with the native date picker; number and currency More than,
Less than, Equals, Is empty, Is not empty, periods in days and amounts within one currency, a rule in
words never matching a number; state Is and Is not.

#### legal-review-view.filter.r.how-values-compare · How a rule's value is compared
**When** a filter rule is applied, **the system shall** compare text with upper and lower case the same, a Multi-select answer with Is as matching when it includes the option, a number with periods in days (a week 7, a month 30, a year 365), and a currency only with amounts in the same currency, a rule in words never matching a number.

```rule
id: legal-review-view.filter.r.how-values-compare
ears: event
uses: [legal-review-view.f.filters, legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period, legal-review-view.filter.x.either-party-or-us-only]
sources:
  - pm:request-2026-11-30-review-tables.md "Typed; upper and lower case the same"
  - pm:request-2026-11-30-review-tables.md "matches when the answer includes the option)"
  - pm:request-2026-11-30-review-tables.md "Typed. Periods compare in days (a week is 7 days, a month 30, a year 365)"
  - pm:request-2026-11-30-review-tables.md "Typed amount, compared in the same currency only; a rule in words ("
```

#### legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people · Assigned to offers Me, No one, then the people on the table
**The system shall** offer as an Assigned to value Me, No one, then the people on the table.

```rule
id: legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people
ears: ubiquitous
uses: [legal-review-row.f.assignee, legal-review-table.f.people]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.nina-filters-grace-does-not-see-it]
sources:
  - pm:request-2026-11-30-review-tables.md "Pick ("
  - pm:request-2026-11-30-review-tables.md "then the people on the table)"
```

Me is the person filtering, so the same saved rule shows each person their own rows.

#### legal-review-view.filter.r.cell-status-matches-row-shown-cell · Cell status matches a row by any shown cell
**When** a Cell status rule is applied, **the system shall** match a row when any cell of it in a shown column has that state (Is), or when any shown cell lacks it (Is not), the states being those of kinds-legal-review-cell-status; an empty answer (Not found or Not applicable) that a person verified or flagged has both states, and matches for either.

```rule
id: legal-review-view.filter.r.cell-status-matches-row-shown-cell
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.needs-review, legal-review-answer.f.empty-kind, legal-review-answer.f.unreadable, legal-review-view.f.hidden-columns]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.flagged-in-a-shown-column]
sources:
  - pm:request-2026-11-30-review-tables.md "**Cell status** matches a row when **any shown cell** in it has that state;"
  - pm:request-2026-11-30-review-tables.md "Both (Rec.)"
```

#### legal-review-view.filter.r.empty-answers-not-found-not-applicable · Not found, Not applicable and Unreadable count as empty
**When** a text, date, number or currency rule is applied, **the system shall** count a Not found, Not applicable or Unreadable answer as empty, so Is empty matches it and no other condition does.

```rule
id: legal-review-view.filter.r.empty-answers-not-found-not-applicable
ears: event
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.unreadable]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "Empty answers (Not found, Not applicable, Unreadable) count as empty for text, date, number and currency."
```

### Apply

#### legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes · Apply drops unfinished rules, applies the rest and says how many match
**When** the person presses Apply, **the system shall** drop each rule that lacks a field, a condition or a needed value, save and apply the rest to their grid, close the builder, and say legal-review-view.filter.t.n-of-m-match, or legal-review-view.filter.t.filters-cleared when no rule is left.

```rule
id: legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes
ears: event
uses: [legal-review-view.f.filters]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period, legal-review-view.filter.x.matt-removes-every-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "Drops unfinished rules, applies the rest, closes, and says"
  - pm:request-2026-11-30-review-tables.md "N of M documents match."
```

#### legal-review-view.filter.r.ticked-rows-hidden-filter-unticked · Ticked rows a filter hides are unticked
**When** filters are applied, **the system shall** untick every ticked row the filters hide.

```rule
id: legal-review-view.filter.r.ticked-rows-hidden-filter-unticked
ears: event
uses: [legal-review-view.f.filters]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "Ticked rows hidden by a filter are unticked."
```

#### legal-review-view.filter.r.filtered-column-shows-filter-mark-header · A filtered column is marked; the toolbar counts the rules
**While** a rule of the person's filters uses a column, **the system shall** show a filter mark in that column's header and On beside Filter by this column in its menu, and read the toolbar's button Filter · N, highlighted, where N counts the rules in use.

```rule
id: legal-review-view.filter.r.filtered-column-shows-filter-mark-header
ears: state
uses: [legal-review-view.f.filters]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.matt-filters-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "A filtered column shows a filter mark in its header."
  - pm:request-2026-11-30-review-tables.md "when a rule uses this column (14.1)."
  - pm:request-2026-11-30-review-tables.md "N counts the rules in use. Highlighted when N > 0"
```

#### legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches · When nothing matches, the grid says so with a way out
**While** no row matches the person's filters, **the system shall** show in the grid "Nothing matches these filters." with Clear the filters, which clears their filters.

```rule
id: legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches
ears: state
uses: [legal-review-view.f.filters]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.filter.x.nothing-over-a-million]
sources:
  - pm:request-2026-11-30-review-tables.md "Nothing matches these filters. **Clear the filters**"
```

### One-click filters

#### legal-review-view.filter.r.the-footer-counts-filter · The footer's counts filter to their rows, and a second click takes it off
**When** a person clicks N need review, N verified, N flagged or N comments in the table's footer, **the system shall** replace their filter rules with that count's filter, so their rows are those it counts (N need review: Cell status Needs review; N verified: Cell status Verified; N flagged: Cell status Flagged; N comments: the rows legal-review-answer.r.the-footer-documents-columns-and-comments counts), and a second click takes it off, leaving no filter. The footer has no N assigned to you.

```rule
id: legal-review-view.filter.r.the-footer-counts-filter
ears: event
uses: [legal-review-view.f.filters, legal-review-answer.f.needs-review, legal-review-answer.f.review-state]
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-footer-shows-progress-and-count-filters
questions: []
examples: [legal-review-view.filter.x.nina-clicks-need-review]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "clickable counts that filter the rows: N need review, N verified, N flagged, N comments."
  - pm:request-2026-12-02-review-tables-new-design.md "goes from the footer."
  - pm:request-2026-11-30-review-tables.md "are buttons that filter the rows to them (for that person); clicking again takes the filter off."
  - pm:request-2026-11-30-review-tables.md "New one replaces"
```

The counts are the footer's (legal-review-answer.r.counts-every-answer-columns-shown-person). Until 2026-12-02 the line had N assigned to you in place of N verified and N comments.
The click replaces the person's other rules, as a filter asked of the chat does
(legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set): the PM's answer for group 5
(q.legal-review-view-progress-buttons-and-other-rules), New one replaces.

#### legal-review-view.filter.r.assigned-to-me-is-a-filter · Assigned to: Me is a filter like any other
**The system shall** treat Assigned to: Me as an ordinary filter rule, set in the builder; the footer no longer has N assigned to you to set it in one click.

```rule
id: legal-review-view.filter.r.assigned-to-me-is-a-filter
ears: ubiquitous
uses: [legal-review-view.f.filters, legal-review-row.f.assignee]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-12-02.the-footer-shows-progress-and-count-filters
questions: []
examples: [legal-review-view.filter.x.nina-clicks-need-review]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "goes from the footer."
  - pm:request-2026-12-02-review-tables-new-design.md "the full filter (And / Or, groups, Cell status, Assigned to);"
  - pm:request-2026-11-30-review-tables.md "is a filter (14.3), and"
  - pm:request-2026-11-30-review-tables.md "on the progress line filters to them (23)."
```

## 3. Examples

```example
id: legal-review-view.filter.x.matt-filters-notice-period
rules: [legal-review-view.filter.r.toolbar-filter-column-menu-filter-new, legal-review-view.filter.r.no-rules-blank-rule-shown, legal-review-view.filter.r.footer-new-filter-reuses-empty-row, legal-review-view.filter.r.the-fields, legal-review-view.filter.r.a-columns-kind-follows-its-type, legal-review-view.filter.r.how-values-compare, legal-review-view.filter.r.empty-answers-not-found-not-applicable, legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes, legal-review-view.filter.r.ticked-rows-hidden-filter-unticked, legal-review-view.filter.r.filtered-column-shows-filter-mark-header, legal-review-view.filter.r.filters-person-own-never-change-others]
case: happy path
states: []
given:
  - "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days
when: Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply
then:
  - the builder opened with a Notice period rule; + New filter used the blank row instead of adding one
  - the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not
  - "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted
  - read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1
proof: none
```

```example
id: legal-review-view.filter.x.matt-closes-without-applying
rules: [legal-review-view.filter.r.title-apply-filters-close-changes-apply]
case: n/a: Close without Apply
states: []
given:
  - Matt's grid is filtered to Notice period More than 45
when: he opens the builder, removes that rule and presses × Close
then:
  - his grid is still filtered
  - read back: Matt reopens the builder and the rule is still there
proof: none
```

```example
id: legal-review-view.filter.x.matt-removes-every-rule
rules: [legal-review-view.filter.r.empty-no-filters-yet-add-narrow, legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes, legal-review-view.filter.r.clear-all-empties-the-builder]
case: empty-input
states: []
given:
  - Matt's grid has two filter rules
when: he presses Clear all, sees "No filters yet. Add one to narrow the rows.", and presses Apply
then:
  - "Filters cleared" shows and every row is back
  - read back: Matt reloads the table and the toolbar reads Filter, with no count
proof: none
```

```example
id: legal-review-view.filter.x.either-party-or-us-only
rules: [legal-review-view.filter.r.rule-lead-word-first-after-set, legal-review-view.filter.r.group-holds-rules-own-default-add, legal-review-view.filter.r.a-columns-kind-follows-its-type, legal-review-view.filter.r.how-values-compare]
case: n/a: a group
states: []
given:
  - Termination rights is a Multi-select with Us only, Either party and Neither; Governing law is Free text
when: Grace adds Where Governing law Contains england, then And a group of Termination rights Is Either party Or Termination rights Is Us only, and presses Apply
then:
  - the second row reads And; the group reads Where, then Or
  - rows whose law holds England or ENGLAND and whose Termination rights include Either party or Us only show
  - the builder offers no + New group inside the group; removing one of its rules turns it back into a rule
  - read back: Grace reopens the builder and sees the rule and the group as she left them
proof: none
```

```example
id: legal-review-view.filter.x.nina-filters-grace-does-not-see-it
rules: [legal-review-view.filter.r.filters-person-own-never-change-others, legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people]
case: who-may
states: []
given:
  - Nina has Review and Grace owns "Supplier renewals"; Priya, a Legal Junior, is not on it
when: Nina adds Assigned to Is, sees Me, No one, Grace, Matt, Nina and Tom offered, picks Me and presses Apply; a filter call is sent in Priya's name
then:
  - Nina's grid shows her rows only; Grace's grid is unchanged
  - Priya's call is refused
  - read back: Grace reopens the table and sees every row
proof: none
```

```example
id: legal-review-view.filter.x.flagged-in-a-shown-column
rules: [legal-review-view.filter.r.cell-status-matches-row-shown-cell]
case: n/a: a hidden column
states: []
given:
  - row 3 has a Flagged answer in Governing law, which Matt has hidden; row 4 has a Flagged answer in Notice period, which he shows
when: Matt applies Cell status Is Flagged
then:
  - row 4 shows and row 3 does not
  - read back: Matt shows Governing law again, reapplies, and row 3 shows too
proof: none
```

```example
id: legal-review-view.filter.x.nothing-over-a-million
rules: [legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches]
case: empty-input
states: []
given:
  - no Cap amount is more than USD 1,000,000
when: Grace applies Cap amount More than 1000000
then:
  - the grid says "Nothing matches these filters." with Clear the filters
  - she clicks Clear the filters and every row is back, with "Filters cleared"
  - read back: Grace reloads the table and has no filters
proof: none
```

```example
id: legal-review-view.filter.x.nina-clicks-need-review
rules: [legal-review-view.filter.r.the-footer-counts-filter, legal-review-view.filter.r.assigned-to-me-is-a-filter]
case: happy path
states: []
given:
  - Nina has Review and 4 rows, with all 7 columns shown to her; her footer counts only those rows: "12 of 28 answers verified", then 6 need review · 12 verified, with no assigned to you
  - her view already has one filter rule, Notice period Equals 30
when: she clicks 6 need review, then clicks it again, then sets Assigned to Is Me in the builder and presses Apply
then:
  - first her grid shows the rows with an answer that needs review, and the builder holds only Cell status Is Needs review: Notice period Equals 30 is gone
  - the second click takes that filter off, her view has no filter, and every row is back
  - Assigned to Is Me then shows her 4 rows, as any rule does
  - read back: Nina reloads the table and still sees only her 4 rows
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-view.filter~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | the columns are not changed; the person's view stores the ids of the columns its rules use | legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes | decided | see legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes |
| legal-review-view.filter~legal-review-view.l.filter-people | legal-review-view.l.filter-people | keep | the people's user records are not touched; an Assigned to rule stores the person picked, or Me for whoever filters | legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people | decided | see legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people |

## 5. People part way through
None: a person's view has no part-way state, and no reach row names one (legal-review-view, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-view.filter.k.same-time | same-time | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.filter.k.copy | copy | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-view.filter.k.outside | outside | n/a: a filter sends nothing out of the app |
| legal-review-view.filter.k.who-may | who-may | legal-review-view.filter.r.filters-person-own-never-change-others |
| legal-review-view.filter.k.server-check | server-check | legal-review-view.filter.r.filters-person-own-never-change-others |
| legal-review-view.filter.k.time | time | n/a: a date rule compares the answers' dates with the date picked; no rule is relative to today, and filters hold until the person changes them |
| legal-review-view.filter.k.changed-while-open | changed-while-open | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.filter.k.empty-input | empty-input | legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches |
| legal-review-view.filter.k.bad-input | bad-input | legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes |
| legal-review-view.filter.k.deleted-link | deleted-link | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-view.filter.k.read-cap | read-cap | n/a: the filter runs over every row of the table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and N of M counts them all, not only the rows drawn |
| legal-review-view.filter.k.read-only | read-only | legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-view.filter.t.n-of-m-match | screen.review-filter-builder.apply | N of M documents match. | the person's grid shows the N rows that match their rules out of the table's M; nobody else's grid changes | legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes | n/a: no code yet |
| legal-review-view.filter.t.filters-cleared | screen.review-filter-builder.apply | Filters cleared | the person has no filter rules left and every row shows again | legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes | n/a: no code yet |
| legal-review-view.filter.t.title | screen.review-filter-builder.apply | Apply filters | the builder's rules change nothing until Apply; × Close leaves the filters as they were | legal-review-view.filter.r.title-apply-filters-close-changes-apply | n/a: no code yet |
| legal-review-view.filter.t.no-filters-yet | screen.review-filter-builder.clear-all | No filters yet. Add one to narrow the rows. | the builder holds no rule; + New filter (screen.review-filter-builder.new-filter) adds one | legal-review-view.filter.r.empty-no-filters-yet-add-narrow | n/a: no code yet |
| legal-review-view.filter.t.nothing-matches | screen.review-table.clear-the-filters | Nothing matches these filters. Clear the filters | no row matches the person's rules; Clear the filters takes them all off | legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches | n/a: no code yet |
| legal-review-view.filter.t.filter-count | screen.review-filter-builder.apply | Filter · N | N is the number of rules in the person's filters; the button is highlighted while N is above 0 | legal-review-view.filter.r.filtered-column-shows-filter-mark-header | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-view-clear-all-applies-at-once
blocks: [legal-review-view.filter.r.clear-all-empties-the-builder]
ask: Clear all in the filter builder: does it clear the filters at once, or only empty the builder until Apply?
options: [it empties the builder; Apply then clears the filters and says Filters cleared | it clears the filters at once and closes the builder]
recommended: it empties the builder; Apply then clears the filters and says Filters cleared
default_if_no_answer: it empties the builder; Apply then clears the filters and says Filters cleared
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "New one replaces": Hitansh Chandra, 2026-11-30, his answer for group 5 of the open-question groups, given for every question of the group (owner rule: a new filter from a progress-line button or the chat replaces the person's filter rules; the plain view has no wrap, sort, filter or hidden column and standard widths; Clear all empties the builder until Apply; a view is the person's own on any table they can open, archived included); for this question it means the recommended option: it empties the builder; Apply then clears the filters and says Filters cleared, carried into legal-review-view.filter.r.clear-all-empties-the-builder
```

```question
id: q.legal-review-view-progress-buttons-and-other-rules
blocks: [legal-review-view.filter.r.the-footer-counts-filter]
ask: A person with filter rules clicks N need review (or N flagged, N assigned to you) on the progress line. Does the click replace their rules, or join them?
options: [it joins them as one more rule, and a second click takes only that rule off | it replaces their rules, and a second click clears every filter]
recommended: it joins them as one more rule, and a second click takes only that rule off
default_if_no_answer: it joins them as one more rule, and a second click takes only that rule off
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "New one replaces": Hitansh Chandra, 2026-11-30, his answer for group 5 of the open-question groups, given for every question of the group (owner rule: a new filter from a progress-line button or the chat replaces the person's filter rules; the plain view has no wrap, sort, filter or hidden column and standard widths; Clear all empties the builder until Apply; a view is the person's own on any table they can open, archived included); for this question it means his own case of the group: a filter from N need review, N flagged or N assigned to you replaces the person's filter rules, and a second click takes it off, which leaves no filter (the second option), carried into legal-review-view.filter.r.the-footer-counts-filter
```

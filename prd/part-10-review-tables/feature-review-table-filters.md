---
id: feat.review-table-filters
kind: feature
title: Filter, sort, hide and wrap
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer]
load: [q.feat-review-table-filters-load-and-cost]
cost: [q.feat-review-table-filters-load-and-cost]
---

# Filter, sort, hide and wrap

## 1. Job
When a table holds hundreds of documents, I want to narrow the rows by any column's answer, its review state or who it is assigned to, sort by one column, hide columns and wrap long answers, for myself only, so I see the documents that matter to me now without changing anyone else's view.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-filters.scope.filter-builder | in | the filter builder, from the toolbar's Filter or a column's menu: Apply filters, rules with a lead word, Field, Condition, Value, Turn into a group and Remove; groups one level deep; + New filter, + New group, Clear all, Apply; changes apply only on Apply; filters are the person's own | a person narrows the table their own way | pm:request-2026-11-30-review-tables.md "Filters are the person's own (12): they never change what others see." |
| feat.review-table-filters.scope.fields-and-conditions | in | the fields (Document, every column also hidden ones by its type, Cell status, Assigned to) and the conditions and values of each kind: text, pick, date, number with periods in days, currency in the same currency only, state; Cell status matches when any shown cell has that state; empty answers count as empty (kinds-legal-review-filter-condition) | an answer is filtered as what it is | pm:request-2026-11-30-review-tables.md "matches a row when **any shown cell** in it has that state" |
| feat.review-table-filters.scope.apply | in | Apply drops unfinished rules, applies the rest, closes and says how many documents match; ticked rows hidden by a filter are unticked; a filtered column shows a mark; nothing matching says so with Clear the filters; the progress line's buttons and Assigned to: Me filter the same way, a button's filter replacing the person's rules as a chat filter does | the person sees what the filter did | pm:request-2026-11-30-review-tables.md "Drops unfinished rules, applies the rest, closes" · pm:request-2026-11-30-review-tables.md "is a filter (14.3)" |
| feat.review-table-filters.scope.sort | in | one sort at a time, only from the column menu (clicking a header never sorts); empty answers always last; each type sorts as what it is | sorting a date column by date is what a reviewer expects | pm:request-2026-11-30-review-tables.md "one sort at a time; only from the menu (clicking a header never sorts)." |
| feat.review-table-filters.scope.hide | in | Hide a column for this person only, with Undo; N hidden columns on the toolbar shows one again or all; Show hidden columns in the column menu opens the same list | a person reads only the columns they need | pm:request-2026-11-30-review-tables.md "**Hide:** for this person only." |
| feat.review-table-filters.scope.wrap | in | Wrap text: on, answers show in full; off, an answer is cut at its last whole word and shows in full on hover; kept per person per table | long answers either fit or wrap | pm:request-2026-11-30-review-tables.md "On: answers show in full; off: an answer is cut at its last whole word" |
| feat.review-table-filters.scope.widths | in | column widths, the Name column's too, are dragged and kept per person per table, no narrower than the header's type icon and three letters of its name and no wider than the grid | a person sets the table to their screen | pm:request-2026-11-30-review-tables.md "Widths are kept per person per table." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-filters.step.open-the-builder | open the filter builder from the toolbar | screen.review-table.filter | n/a: it opens the builder |
| feat.review-table-filters.step.apply | apply the rules | screen.review-filter-builder.apply | legal-review-view.filter |
| feat.review-table-filters.step.clear-all | clear every rule | screen.review-filter-builder.clear-all | legal-review-view.filter |
| feat.review-table-filters.step.assigned-to-you | filter to the rows assigned to you from the progress line | screen.review-table.progress-assigned-to-you | legal-review-view.filter |
| feat.review-table-filters.step.sort | sort a column descending from its menu | screen.review-column-menu.sort-descending | legal-review-view.sort |
| feat.review-table-filters.step.hide | hide a column from its menu | screen.review-column-menu.hide | legal-review-view.hide-column |
| feat.review-table-filters.step.show | show a hidden column from the toolbar | screen.review-table.hidden-column-item | legal-review-view.show-column |
| feat.review-table-filters.step.wrap | turn Wrap text on | screen.review-table.wrap-text | legal-review-view.set-wrap |
| feat.review-table-filters.step.resize | drag a column wider | screen.review-table.column-resize | legal-review-view.resize-column |

## 4. Work with no screen
None: a person's view changes only from their own controls, or by asking in the chat (feat.review-table-chat.scope.view-changes).

## 5. Targets
None: no target is set yet; the load and cost are asked in q.feat-review-table-filters-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-filters-load-and-cost
blocks: [feat.review-table-filters]
ask: How many view changes at once and a day, how fast must a filter or a sort apply on a large table, and what may one cost? A filter, sort, hide, wrap or width writes the person's own view and re-reads the rows in view; none calls a model. The request gives no number.
options: [30 people at once, 3000 view changes a day, a filter or sort on a 2000-document table shown in under 2 seconds, a change under 0.05 cent; 100 people at once, 20,000 view changes a day, a filter or sort on a 10,000-document table shown in under 2 seconds, a change under 0.2 cent]
recommended: 30 people at once, 3000 view changes a day, a filter or sort on a 2000-document table shown in under 2 seconds, a change under 0.05 cent
default_if_no_answer: 30 people at once, 3000 view changes a day, a filter or sort on a 2000-document table shown in under 2 seconds, a change under 0.05 cent
door: two-way
level: main
who: [engineering]
status: open
```

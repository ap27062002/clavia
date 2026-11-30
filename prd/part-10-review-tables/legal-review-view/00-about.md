---
id: legal-review-view
kind: thing
title: A person's view of a review table
part: part-10-review-tables
features: [feat.review-table-filters, feat.review-table-screen]
stored_as: planned, one per person per table (q.legal-review-view-where-kept)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# A person's view of a review table

## 1. What it is
How one person sees one review table: whether answers wrap, the width of each column (the Name
column's too), the columns they hid, their sort and their filters. These are kept per person per
table and change only that person's view (legal-review-view.r.settings-kept-per-person-per-table):
when Grace hides a column or filters to her rows, nobody else's grid changes. Everyone who may see a
table may change their own view of it (legal-review-table.c.may-change-their-own-view), by the
column menu, the toolbar, the filter builder, the progress line or the chat.

The search box of the table is not part of it. Whether the view is kept in the browser or on the
server is q.legal-review-view-where-kept. **Nothing of it is built**: its rules come from the request,
and every action page is `ours: no-code-yet`.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-view.f.table | table | planned `tableId` | id | yes | no | legal-review-view.l.table | the table this view is of. Written when the person first changes a setting of the table, and never changed | pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**:" |
| legal-review-view.f.person | person | planned `personId` | id | yes | yes | legal-review-view.l.person | whose view it is. Written with the table, and never changed: no one but that person reads or writes it (legal-review-view.r.settings-kept-per-person-per-table). Marked personal: it names a person | pm:request-2026-11-30-review-tables.md "They change only that person's view." |
| legal-review-view.f.wrap | Wrap text | planned `wrap` | bool | no | no | n/a: a yes or no, not an id | on: answers show in full; off: an answer is cut at its last whole word with "…" and shows in full on hover. Written by legal-review-view.set-wrap. What it is before the first change is q.legal-review-view-defaults | pm:request-2026-11-30-review-tables.md "On: answers show in full; off: an answer is cut at its last whole word with" |
| legal-review-view.f.widths | column widths | planned `widths` | json | no | no | legal-review-view.l.width-columns | a width for each column the person resized, and for the Name column, keyed by the column's id (the Name column by its own key). Written by legal-review-view.resize-column | pm:request-2026-11-30-review-tables.md "column widths (the Name column's too)" |
| legal-review-view.f.hidden-columns | hidden columns | planned `hiddenColumns` | list | no | no | n/a: each item is a column id of the table; the ids are the link legal-review-view.l.hidden-columns | the columns hidden for this person only, counted on the toolbar as "N hidden columns". Written by legal-review-view.hide-column (adds one), legal-review-view.show-column (takes one or all off) and legal-review-view.change-from-chat | pm:request-2026-11-30-review-tables.md "**Hide:** for this person only." |
| legal-review-view.f.sort | sort | planned `sort` | json | no | no | legal-review-view.l.sort-column | one sort at a time: the column (or the Document name) and its direction. Written by legal-review-view.sort (Sort ascending, Sort descending, Clear sort) and legal-review-view.change-from-chat. With none, the rows keep the table's own order (legal-review-row.f.position) | pm:request-2026-11-30-review-tables.md "**Sort:** one sort at a time; only from the menu (clicking a header never sorts)." |
| legal-review-view.f.filters | filters | planned `filters` | json | no | yes | legal-review-view.l.filter-columns, legal-review-view.l.filter-people | the person's filter rules and groups (one level only): each rule's lead word, field (Document, a column, Cell status or Assigned to), condition (kinds-legal-review-filter-condition.md) and value. Written by legal-review-view.filter (Apply, Clear all, the progress line's buttons, Clear the filters) and legal-review-view.change-from-chat. Marked personal: an Assigned to rule's value names a person | pm:request-2026-11-30-review-tables.md "Filters are the person's own (12): they never change what others see." · pm:request-2026-11-30-review-tables.md "then the people on the table)" |

## 3. States
None: a view has no status; each setting is on or off, set or empty.

## 4. Part-way states
None: a view holds nobody part way through anything; each change applies at once to that person's grid.

## 5. Part-way things that reach it
None: no part-way state is reached through a person's view.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-view.l.table | legal-review-table | `tableId` | one | nothing | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-view.r.settings-kept-per-person-per-table | n/a: tables are never merged | unknown q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**:" |
| legal-review-view.l.person | n/a: a platform user of the tenant, which is not a record of this app and has no page | `personId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a person removed from the table or leaving the company erases their view (legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them) | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | unknown q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "They change only that person's view." |
| legal-review-view.l.width-columns | legal-review-column | `widths` keys | many | nothing | id only | unknown q.legal-review-view-a-removed-column | n/a: a column has no archive | n/a: columns are never merged | unknown q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "Widths are kept per person per table." |
| legal-review-view.l.hidden-columns | legal-review-column | `hiddenColumns[]` | many | nothing | id only | unknown q.legal-review-view-a-removed-column | n/a: a column has no archive | n/a: columns are never merged | unknown q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "**Hide:** for this person only." |
| legal-review-view.l.sort-column | legal-review-column | `sort.column` | one | nothing | legal-review-column.f.answer-type | unknown q.legal-review-view-a-removed-column | n/a: a column has no archive | n/a: columns are never merged | unknown q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "Dates compare as dates; Number as amounts (periods in days)" |
| legal-review-view.l.filter-columns | legal-review-column | `filters[].field` | many | nothing | legal-review-column.f.answer-type | unknown q.legal-review-view-a-removed-column | n/a: a column has no archive | n/a: columns are never merged | unknown q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "By its type: Free text and Clause text → text; Date → date; Number and Currency → number; Pick list → pick" |
| legal-review-view.l.filter-people | n/a: a platform user of the tenant, which is not a record of this app and has no page | `filters[].value` when the field is Assigned to | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a person removed from the table or leaving the company is taken out of every Assigned to rule that names them (legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them) | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | unknown q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "then the people on the table)" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Sort, filter, hide or show a review table's columns by asking Clavia](../../answers/legal-review-view-change-from-chat.md), [Filter a review table's rows, for yourself](../../answers/legal-review-view-filter.md), [Hide a column of a review table, for yourself](../../answers/legal-review-view-hide-column.md), [Resize a column of a review table, for yourself](../../answers/legal-review-view-resize-column.md), [Turn Wrap text on or off for a review table, for yourself](../../answers/legal-review-view-set-wrap.md), [Show a hidden column of a review table again](../../answers/legal-review-view-show-column.md), [Sort a review table by a column, for yourself](../../answers/legal-review-view-sort.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.filter-columns | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.filter-columns | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.hidden-columns | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.hidden-columns | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.sort-column | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.sort-column | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-table.archive (Archive a review table) | legal-review-view.l.table | keep | Settings are kept per person per table | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-view.l.table | cascade | What else goes with a deleted table | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.width-columns | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.width-columns | unknown | A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-column.add-first-columns-from-the-card (Ask for a new table's first columns with the question card) | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| legal-review-column.add-first-columns-from-the-card (Ask for a new table's first columns with the question card) | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| legal-review-column.add-first-columns-from-the-request (Add a new table's first columns when the request says what to find) | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| legal-review-column.add-first-columns-from-the-request (Add a new table's first columns when the request says what to find) | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| legal-review-column.add-from-chat (Add columns asked for by name in the table's chat) | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-from-chat.md) |
| legal-review-column.add-from-chat (Add columns asked for by name in the table's chat) | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-from-chat.md) |
| legal-review-column.add-from-templates (Add a review-table template's columns to a table) | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-from-templates.md) |
| legal-review-column.add-from-templates (Add a review-table template's columns to a table) | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-from-templates.md) |
| legal-review-column.add-several (Add several columns at once from the Add columns dialog) | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-several.md) |
| legal-review-column.add-several (Add several columns at once from the Add columns dialog) | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add-several.md) |
| legal-review-column.add (Add one column with + Add column, and read every document for it) | legal-review-view.l.filter-columns | keep | no person's filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add.md) |
| legal-review-column.add (Add one column with + Add column, and read every document for it) | legal-review-view.l.sort-column | keep | no person's sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-add.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.filter-columns | unknown | a person's filter rule on the preview column | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.hidden-columns | unknown | a person who hid the preview column | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.sort-column | unknown | a person sorted by the preview column | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-view.l.width-columns | unknown | a width a person kept for the preview column | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.edit (Edit a column's prompt, type or options, and re-run it) | legal-review-view.l.filter-columns | unknown | a person's filter rule on the column when its answer type changes: the rule's conditions follow the type | q.legal-review-column-a-type-change-and-views | [open](../../answers/legal-review-column-edit.md) |
| legal-review-column.edit (Edit a column's prompt, type or options, and re-run it) | legal-review-view.l.sort-column | unknown | a person sorted by the column when its answer type changes: the sort compares by type (Dates as dates, Number as amounts) | q.legal-review-column-a-type-change-and-views | [open](../../answers/legal-review-column-edit.md) |
| legal-review-column.offer-from-a-question (Offer a column for a typed question, and add it on Add column) | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| legal-review-column.offer-from-a-question (Offer a column for a typed question, and add it on Add column) | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| legal-review-column.preview-again (Change a preview column and read the same 5 documents again) | legal-review-view.l.filter-columns | unknown | a person's filter rule on the preview column when its answer type changes | q.legal-review-column-a-type-change-and-views | [open](../../answers/legal-review-column-preview-again.md) |
| legal-review-column.preview-again (Change a preview column and read the same 5 documents again) | legal-review-view.l.sort-column | unknown | a person sorted by the preview column when its answer type changes | q.legal-review-column-a-type-change-and-views | [open](../../answers/legal-review-column-preview-again.md) |
| legal-review-column.preview (Preview a new column on the first 5 documents) | legal-review-view.l.filter-columns | keep | no filter names the column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-column-preview.md) |
| legal-review-column.preview (Preview a new column on the first 5 documents) | legal-review-view.l.sort-column | keep | no sort names the column before it is added; the person's sort decides which 5 rows are read | legal-review-table.r.preview-reads-the-first-5-in-the-current-order | [open](../../answers/legal-review-column-preview.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.filter-columns | unknown | a person's filter rule on the removed column | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.hidden-columns | unknown | a person who hid the removed column, and their count of hidden columns | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.sort-column | unknown | a person sorted by the removed column | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-column.remove (Remove a column and its answers, after asking) | legal-review-view.l.width-columns | unknown | a width a person kept for the removed column | q.legal-review-view-a-removed-column | [open](../../answers/legal-review-column-remove.md) |
| legal-review-table.archive (Archive a review table) | legal-review-view.l.table | keep | each person's sort, filters, hidden columns, wrap and widths are kept for when the table is back | legal-review-view.r.settings-kept-per-person-per-table | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-view.l.table | cascade | each person's view of the table goes at once and for good | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-view.l.filter-columns | unknown | a filter on a column of the original: whether the copy's view filters on the copy's matching column, whose answer type is the same | q.legal-review-view-on-duplicate | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-view.l.sort-column | unknown | a sort on a column of the original: whether the copy's view sorts on the copy's matching column, whose answer type is the same | q.legal-review-view-on-duplicate | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-view.l.table | unknown | whether each person's view of the original carries to the copy | q.legal-review-view-on-duplicate | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.share (Share a review table and set who may do what) | legal-review-view.l.filter-people | clear | each Assigned to rule naming the removed person is taken out of every other person's view of the table; their other rules stay | legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them | [open](../../answers/legal-review-table-share.md) |
| legal-review-table.share (Share a review table and set who may do what) | legal-review-view.l.person | cascade | a removed person's own view of the table (wrap, widths, hidden columns, sort, filters) is erased at once | legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them | [open](../../answers/legal-review-table-share.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.currency-conditions`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.date-conditions`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.number-conditions`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.pick-conditions`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the State: Is, Is not; the value is one of the seven statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable (kind.legal-review-cell-status). For the Cell status field only kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.state-conditions`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.state-is`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document, Free text and Clause text kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.text-conditions`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.view-only`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the 2. A view change: sort, filter, show only, show all, hide or show a column kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.view-change`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the action Answer a which ones question, and list or filter the documents that match (`legal-review-chat.answer-which-ones`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the action Answer questions about dates, order and date windows, and sort the table (`legal-review-chat.answer-dates-and-order`) | legal-review-view.change-from-chat | [open](../../answers/legal-review-view-change-from-chat.md) |
| the Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.currency-conditions`) | legal-review-view.filter | [open](../../answers/legal-review-view-filter.md) |
| the Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.date-conditions`) | legal-review-view.filter | [open](../../answers/legal-review-view-filter.md) |
| the Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.number-conditions`) | legal-review-view.filter | [open](../../answers/legal-review-view-filter.md) |
| the Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.pick-conditions`) | legal-review-view.filter | [open](../../answers/legal-review-view-filter.md) |
| the State: Is, Is not; the value is one of the seven statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable (kind.legal-review-cell-status). For the Cell status field only kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.state-conditions`) | legal-review-view.filter | [open](../../answers/legal-review-view-filter.md) |
| the Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.state-is`) | legal-review-view.filter | [open](../../answers/legal-review-view-filter.md) |
| the Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document, Free text and Clause text kind on Filter conditions of a review table, by field kind (`kind.legal-review-filter-condition.text-conditions`) | legal-review-view.filter | [open](../../answers/legal-review-view-filter.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may change a view is the table's legal-review-table.c.may-change-their-own-view, and it is
always the person's own.

## 9. Always-true rules

#### legal-review-view.r.settings-kept-per-person-per-table · Settings are kept per person per table
**The system shall** keep wrap, column widths (the Name column's too), hidden columns, sort and filters per person per table, and a change to any of them shall change only that person's view, never what anyone else sees.

```rule
id: legal-review-view.r.settings-kept-per-person-per-table
ears: ubiquitous
uses: [legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.wrap, legal-review-view.f.widths, legal-review-view.f.hidden-columns, legal-review-view.f.sort, legal-review-view.f.filters, legal-review-table.c.may-change-their-own-view]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.x.grace-hides-nina-does-not]
sources:
  - pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**: wrap, column widths (the Name column's too), hidden columns, sort and filters. They change only that person's view."
  - pm:request-2026-11-30-review-tables.md "Filters are the person's own (12): they never change what others see."
```

```example
id: legal-review-view.x.grace-hides-nina-does-not
rules: [legal-review-view.r.settings-kept-per-person-per-table]
case: who-may
states: []
given:
  - Grace and Nina both have "Supplier renewals" open, each with every column shown
when: Grace hides Governing law, sorts by Renewal date and turns Wrap text on
then:
  - Grace's grid hides Governing law, is sorted by Renewal date and wraps
  - Nina's grid is unchanged
  - when Grace opens the table again tomorrow, her settings are as she left them
proof: none
```

#### legal-review-view.r.the-latest-change-of-a-setting-holds · The latest change of a setting holds
**When** a person changes the same setting of their view of a table in two places close together (two browser tabs, or the toolbar and the chat), **the system shall** keep the change made last, and show it wherever the table is open for them.

```rule
id: legal-review-view.r.the-latest-change-of-a-setting-holds
ears: event
uses: [legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.wrap, legal-review-view.f.widths, legal-review-view.f.hidden-columns, legal-review-view.f.sort, legal-review-view.f.filters]
cases: [same-time, changed-while-open]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-view-two-places-at-once]
examples: [legal-review-view.x.two-tabs]
sources:
  - pm:request-2026-11-30-review-tables.md "They change only that person's view."
```

```example
id: legal-review-view.x.two-tabs
rules: [legal-review-view.r.the-latest-change-of-a-setting-holds]
case: same-time
states: []
given:
  - Grace has "Supplier renewals" open in two browser tabs
when: she sorts by Renewal date in one tab and, a moment later, asks the chat in the other to sort by Notice period
then:
  - her view is sorted by Notice period, in both tabs
  - read back: Grace opens the table again tomorrow and it is sorted by Notice period
proof: none
```

#### legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them · A person who leaves the table takes their view, and the filter rules naming them
**When** a person is removed from a table (legal-review-table.share) or leaves the company, **the system shall** erase their own view of that table at once, and take out of every other person's view of it each Assigned to filter rule that names them, leaving that person's other rules as they were.

```rule
id: legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them
ears: event
uses: [legal-review-view.f.person, legal-review-view.f.filters, legal-review-view.l.person, legal-review-view.l.filter-people, legal-review-table.f.people]
cases: [erase, deleted-link]
states: []
level: main
status: decided
decision: dec.2026-11-30.a-person-who-leaves-a-table-takes-their-view-and-the-filters-naming-them
questions: []
examples: [legal-review-view.x.omar-is-removed]
sources:
  - pm:request-2026-11-30-review-tables.md "Erase both"
  - pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**: wrap, column widths (the Name column's too), hidden columns, sort and filters. They change only that person's view."
```

The PM picked Erase both for q.legal-review-view-when-a-person-leaves-the-table, over the
recommended option, which kept others' Assigned to rules naming the person, to match no row. A person added back
later starts from the defaults (q.legal-review-view-defaults). A group left with no rule by it goes too, as Apply
drops an unfinished rule (legal-review-view.filter). How the app learns that a person left the company is the
platform's: the book has no action that deletes a platform user.

```example
id: legal-review-view.x.omar-is-removed
rules: [legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them]
case: erase
states: []
given:
  - Omar has Review on "Supplier renewals", with his own sort and two hidden columns; Grace's view filters Assigned to: Omar, and also Renewal date is before 1 Jan 2027
when: Matt removes Omar from the table in Share and presses Done
then:
  - Omar's view of the table is erased at once
  - Grace's filter loses its Assigned to: Omar rule; her Renewal date rule stays and still applies
  - read back: Grace reloads the table and her filter shows only the Renewal date rule; Matt adds Omar back and Omar's grid shows the defaults, nothing hidden
proof: none
```

## 10. Actions
Not one of these is built (`ours: no-code-yet`); each is decided from the request. A view needs no
create of its own: the person's first change makes it, and until then the defaults show
(q.legal-review-view-defaults).

| verb | action | source |
|---|---|---|
| create | n/a: a person's view is made by their first change, one of the updates below | pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**:" |
| update | legal-review-view.sort | pm:request-2026-11-30-review-tables.md "**Sort ascending**, **Sort descending**, and **Clear sort** when sorted by this column." |
| update | legal-review-view.filter | pm:request-2026-11-30-review-tables.md "Drops unfinished rules, applies the rest, closes, and says" |
| update | legal-review-view.hide-column | pm:request-2026-11-30-review-tables.md "**Hide:** for this person only." |
| update | legal-review-view.show-column | pm:request-2026-11-30-review-tables.md "A menu with one row per hidden column; clicking one shows it; **Show all** when more than one" |
| update | legal-review-view.set-wrap | pm:request-2026-11-30-review-tables.md "On: answers show in full; off: an answer is cut at its last whole word with" |
| update | legal-review-view.resize-column | pm:request-2026-11-30-review-tables.md "**Resize** by dragging its right edge. Widths are kept per person per table." |
| update | legal-review-view.change-from-chat | pm:request-2026-11-30-review-tables.md "### B6.2 View changes" |
| delete | n/a: a person does not delete their view; it is erased when they are removed from the table or leave the company (legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them) | pm:request-2026-11-30-review-tables.md "They change only that person's view." |
| archive | n/a: a view has no archive | pm:request-2026-11-30-review-tables.md "They change only that person's view." |
| restore | n/a: nothing to restore | pm:request-2026-11-30-review-tables.md "They change only that person's view." |
| move | n/a: a view belongs to one person and one table | pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**:" |
| copy | n/a: whether a duplicate carries views is q.legal-review-view-on-duplicate | pm:request-2026-11-30-review-tables.md "Not copied: verifications, edits, flags, comments, assignments, sharing, history." |
| merge | n/a: views are never merged | pm:request-2026-11-30-review-tables.md "They change only that person's view." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-view.history.none | legal-review-view.sort, legal-review-view.filter, legal-review-view.hide-column, legal-review-view.show-column, legal-review-view.set-wrap, legal-review-view.resize-column, legal-review-view.change-from-chat | none: a change to a person's view writes no history, audit, activity or log row, and nobody else is told | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | pm:request-2026-11-30-review-tables.md "They change only that person's view." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-view.keep.with-the-person-and-the-table | A view is kept for as long as its person may see its table, and goes with the table at once and for good (legal-review-table.delete.r.what-else-goes-with-the-table). Its personal fields are its person and the people named in its Assigned to filters: when the person is removed from the table or leaves the company their view is erased at once, and each Assigned to rule naming them is taken out of others' views (legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them) | n/a: no duty on the goals page names a person's view | pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**:" |

## 13. Conflicts
None: no two sources disagree on a person's view.

## 14. Open questions

```question
id: q.legal-review-view-where-kept
blocks: [legal-review-view.f.wrap, legal-review-view.f.widths, legal-review-view.f.hidden-columns, legal-review-view.f.sort, legal-review-view.f.filters]
ask: Wrap, widths, hidden columns, sort and filters per person per table: in the browser or on the server?
options: [on the server, so they follow the person | in the browser, per device]
recommended: on the server, so they follow the person
default_if_no_answer: on the server, so they follow the person
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

```question
id: q.legal-review-view-defaults
blocks: [legal-review-view.f.wrap]
ask: What does a person's view show before they change anything?
options: [wrap off, no sort (the table's own order), no filters, no hidden columns and the standard widths | wrap on, the rest as the first option]
recommended: wrap off, no sort (the table's own order), no filters, no hidden columns and the standard widths
default_if_no_answer: wrap off, no sort (the table's own order), no filters, no hidden columns and the standard widths
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-review-view-a-removed-column
blocks: [legal-review-view.l.width-columns, legal-review-view.l.hidden-columns, legal-review-view.l.sort-column, legal-review-view.l.filter-columns]
ask: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
options: [the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped | the views keep the old settings, which do nothing]
recommended: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped
default_if_no_answer: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-review-view-on-duplicate
blocks: [legal-review-view.l.table, legal-review-view.l.person, legal-review-view.l.width-columns, legal-review-view.l.hidden-columns, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-view.l.filter-people]
ask: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
options: [no: the copy starts with the defaults for everyone | yes: the duplicator's own view is copied onto the copy, pointing at the copy's columns]
recommended: no: the copy starts with the defaults for everyone
default_if_no_answer: no: the copy starts with the defaults for everyone
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-review-view-on-an-archived-table
blocks: [legal-review-table.c.may-change-their-own-view]
ask: An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves?
options: [yes: a person's view changes nothing anyone else sees, so it stays open on an archived table | no: the view is frozen while the table is archived]
recommended: yes: a person's view changes nothing anyone else sees, so it stays open on an archived table
default_if_no_answer: yes: a person's view changes nothing anyone else sees, so it stays open on an archived table
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.legal-review-view-when-a-person-leaves-the-table
blocks: [legal-review-view.l.person, legal-review-view.keep.with-the-person-and-the-table, legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them]
ask: A person is removed from a table (or leaves the company). What happens to their view of it, and to filters of others that name them in Assigned to?
options: [their own view is erased at once; others' Assigned to rules that name them stay and match no row | their view is kept in case they are added back | both are erased]
recommended: their own view is erased at once; others' Assigned to rules that name them stay and match no row
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Erase both": Hitansh Chandra, 2026-11-30, the third option, not the recommended one; both are erased: the person's own view at once, and every Assigned to rule in others' views that names them. Carried by dec.2026-11-30.a-person-who-leaves-a-table-takes-their-view-and-the-filters-naming-them
```

```question
id: q.legal-review-view-two-places-at-once
blocks: [legal-review-view.r.the-latest-change-of-a-setting-holds]
ask: A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds?
options: [the one made last, shown in both places | each tab keeps its own until it reloads]
recommended: the one made last, shown in both places
default_if_no_answer: the one made last, shown in both places
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

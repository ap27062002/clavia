---
id: book.answer-legal-review-view-sort
kind: generated
title: What happens when someone does this: Sort a review table by a column, for yourself
status: generated
---

# What happens when: Sort a review table by a column, for yourself

Action `legal-review-view.sort`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-view/sort.md](../part-10-review-tables/legal-review-view/sort.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Clear sort" on Column menu (ours: the column menu, after Sort Z to A, when the grid is sorted by this column); "Sort A to Z" on Column menu (ours: the column menu, after Verify all in this column); "Sort Z to A" on Column menu (ours: the column menu, after Sort A to Z).
- **Where the code starts it:** `screen.review-column-menu.sort-ascending`, `screen.review-column-menu.sort-descending`, `screen.review-column-menu.clear-sort`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Anyone who may see a table sorts it from a column's menu: **Sort A to Z**, **Sort Z to A**, and
**Clear sort** when it is sorted by that column (Clear sort is kept, though the new design does not draw it yet). One sort at a time; clicking a header never sorts.
Each person sorts for themselves alone, and their sort comes back each time they open the table
(legal-review-view.r.settings-kept-per-person-per-table). A sort asked for in the chat is
legal-review-view.change-from-chat. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-view/sort.md](../part-10-review-tables/legal-review-view/sort.md))

## 2. Rules it follows

#### legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu · One sort at a time, only from the column menu
**When** a person picks Sort A to Z or Sort Z to A in a column's menu, **the system shall** sort their grid by that column in that direction, in place of any sort they had, mark the direction in that column's header, and offer Clear sort in that column's menu, which puts back the table's own order; clicking a header never sorts.
- Status: decided.
- Example legal-review-view.sort.x.grace-sorts-by-renewal-date: Given Grace's grid of "Supplier renewals" is sorted by Notice period; Renewal date reads 31 Jan 2027 for Kestrel, 30 Jun 2026 for Ridge and Not found for Gale. When Grace opens Renewal date's menu and picks Sort A to Z. Then the grid reads Ridge, Kestrel, Gale; the Notice period sort is gone; Renewal date's header shows the ascending mark and its menu now offers Clear sort; clicking the Renewal date header opens its menu and does not sort; read back: Grace opens the table again the next day and it is still sorted by Renewal date, soonest first.

#### legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares · Empty answers go last; each type compares its own way
**While** a person's grid is sorted by a column, **the system shall** put empty answers last in either direction, and compare dates as dates, Number as amounts with periods in days, Currency as amounts within one currency, grouped by currency with the most common currency first, each group sorted by amount, then rules in words, then empty answers, text A to Z ignoring case, Single select and Multi-select in the order of their options, and Yes / No as Yes, then No.
- Status: decided.
- Example legal-review-view.sort.x.grace-sorts-by-renewal-date: Given Grace's grid of "Supplier renewals" is sorted by Notice period; Renewal date reads 31 Jan 2027 for Kestrel, 30 Jun 2026 for Ridge and Not found for Gale. When Grace opens Renewal date's menu and picks Sort A to Z. Then the grid reads Ridge, Kestrel, Gale; the Notice period sort is gone; Renewal date's header shows the ascending mark and its menu now offers Clear sort; clicking the Renewal date header opens its menu and does not sort; read back: Grace opens the table again the next day and it is still sorted by Renewal date, soonest first.
- Example legal-review-view.sort.x.caps-in-two-currencies: Given Cap amount reads USD 250,000, USD 1,000,000, 12 months of fees and Not applicable on four rows. When Matt sorts Cap amount descending. Then USD 1,000,000, then USD 250,000, then 12 months of fees, then Not applicable; read back: Matt reloads the table and the order is the same.

#### legal-review-view.sort.r.a-sort-is-the-persons-own · A sort changes only the sorter's grid
**If** a sort comes from someone not on the table, or no longer able to see it, **then the system shall** refuse it; any role that may see the table sorts, and the sort reorders that person's grid alone, saved for them on that table.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). It holds on an archived table too, for the owner and Legal Admins who see it (legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table)
- Example legal-review-view.sort.x.tom-sorts-nina-does-not-see-it: Given Tom has View and Nina has Review on "Supplier renewals"; Priya, a Legal Junior, is not on it. When Tom sorts by Notice period descending, and a sort call is sent in Priya's name. Then Tom's grid is sorted; Nina's is not; Priya's call is refused; read back: Nina reopens the table and it is in the table's own order.
- Example legal-review-view.sort.x.grace-sorts-by-renewal-date: Given Grace's grid of "Supplier renewals" is sorted by Notice period; Renewal date reads 31 Jan 2027 for Kestrel, 30 Jun 2026 for Ridge and Not found for Gale. When Grace opens Renewal date's menu and picks Sort A to Z. Then the grid reads Ridge, Kestrel, Gale; the Notice period sort is gone; Renewal date's header shows the ascending mark and its menu now offers Clear sort; clicking the Renewal date header opens its menu and does not sort; read back: Grace opens the table again the next day and it is still sorted by Renewal date, soonest first.

## 3. What happens to linked things

### Links this action changes

- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. The column is not changed; the person's view stores its id as their sort, until they sort another way or clear it.
  - Rule [legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu](../part-10-review-tables/legal-review-view/sort.md) · One sort at a time, only from the column menu (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-review-view.history.none](../part-10-review-tables/legal-review-view/00-about.md): none: a change to a person's view writes no history, audit, activity or log row, and nobody else is told. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **copy**: [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (decided).
- **deleted-link**: [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (decided).
- **empty-input**: [legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares](../part-10-review-tables/legal-review-view/sort.md) · Empty answers go last; each type compares its own way (decided).
- **outside**: n/a, a sort sends nothing out of the app.
- **read-cap**: n/a, the sort orders every row of the table, at most 10,000 (legal-review-table.r.at-most-10000-documents), not only the rows drawn (legal-review-row.r.only-the-rows-in-view-are-drawn).
- **read-only**: [legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) · A view stays the person's own on an archived table (decided).
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.sort.r.a-sort-is-the-persons-own](../part-10-review-tables/legal-review-view/sort.md) · A sort changes only the sorter's grid (decided).
- **time**: n/a, a sort holds until the person changes it; dates sort as dates, with no time zone in a date answer.
- **who-may**: [legal-review-view.sort.r.a-sort-is-the-persons-own](../part-10-review-tables/legal-review-view/sort.md) · A sort changes only the sorter's grid (decided).

## 8. Where the screen says something else

- screen.review-column-menu.sort-ascending shows: Sort A to Z. What really happens: sorts this person's grid by the column, lowest, earliest or A first, empty answers last; nobody else's grid changes (rule [legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu](../part-10-review-tables/legal-review-view/sort.md)).
- screen.review-column-menu.sort-descending shows: Sort Z to A. What really happens: sorts this person's grid by the column, highest, latest or Z first, empty answers still last (rule [legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares](../part-10-review-tables/legal-review-view/sort.md)).
- screen.review-column-menu.clear-sort shows: Clear sort. What really happens: puts this person's grid back in the table's own order; shown only on the column the grid is sorted by (rule [legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu](../part-10-review-tables/legal-review-view/sort.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (decided).
- [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-row.r.only-the-rows-in-view-are-drawn](../part-10-review-tables/legal-review-row/00-about.md) · Only the rows in view are drawn (decided).
- [legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) · A view stays the person's own on an archived table (decided).

## 10. Open questions on the way

- [q.legal-review-view-sort-several-currencies](../part-10-review-tables/legal-review-view/sort.md) (two-way door, answered): A Currency column holds amounts in more than one currency. Amounts compare within one currency; in what order do the currencies come? If no answer: grouped by currency, the most common currency first, each group sorted by amount, then rules in words, then empty answers.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: book.answer-legal-review-view-filter
kind: generated
title: What happens when someone does this: Filter a review table's rows, for yourself
status: generated
---

# What happens when: Filter a review table's rows, for yourself

Action `legal-review-view.filter`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-view/filter.md](../part-10-review-tables/legal-review-view/filter.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Apply" on Filter builder (Apply filters) (ours: the builder's footer, last); "Clear all" on Filter builder (Apply filters) (ours: the builder's footer, third); "Clear the filters, in Nothing matches these filters." on The review table (ours: the grid, when the person's filters leave no row); "N comments, counting answers with open threads" on The review table (ours: the table's footer, after N flagged, when not zero); "N flagged" on The review table (ours: the table's footer, after N verified, when not zero); "N need review" on The review table (ours: the table's footer, among the counts after N documents · N columns, when not zero); "N verified" on The review table (ours: the table's footer, after N need review, when not zero); the Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns kind on Filter conditions of a review table, by field kind; the Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns kind on Filter conditions of a review table, by field kind; the Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns kind on Filter conditions of a review table, by field kind; the Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) kind on Filter conditions of a review table, by field kind; the State: Is, Is not; the value is one of the eight statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable, Not run (kind.legal-review-cell-status). For the Cell status field only kind on Filter conditions of a review table, by field kind; the Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Filter conditions of a review table, by field kind; the Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document and Free text kind on Filter conditions of a review table, by field kind.
- **Where the code starts it:** `screen.review-filter-builder.apply`, `screen.review-filter-builder.clear-all`, `screen.review-table.progress-need-review`, `screen.review-table.progress-verified`, `screen.review-table.progress-flagged`, `screen.review-table.progress-comments`, `screen.review-table.clear-the-filters`.
- **Its own rules:** 21 (21 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.filter-columns → keep; legal-review-view.l.filter-people → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-10-review-tables/legal-review-view/filter.md](../part-10-review-tables/legal-review-view/filter.md))

## 2. Rules it follows

#### legal-review-view.filter.r.toolbar-filter-column-menu-filter-new · The builder opens from the toolbar, or from a column with a rule for it
**When** a person picks the toolbar's Filter, **the system shall** open the filter builder with their rules; **when** they pick Filter by this column in a column's menu, it shall open it with a new rule for that column already added.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.title-apply-filters-close-changes-apply · Changes in the builder apply only on Apply
**While** the builder titled Apply filters is open, **the system shall** change nothing in the grid until Apply is pressed, and × Close shall close it leaving the filters as they were.
- Status: decided.
- Example legal-review-view.filter.x.matt-closes-without-applying: Given Matt's grid is filtered to Notice period More than 45. When he opens the builder, removes that rule and presses × Close. Then his grid is still filtered; read back: Matt reopens the builder and the rule is still there.

#### legal-review-view.filter.r.no-rules-blank-rule-shown · With no rules, one blank rule shows
**While** the person has no filter rules, **the system shall** open the builder with one blank rule.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.empty-no-filters-yet-add-narrow · The builder's empty state
**While** the builder holds no rule at all, after the last one is removed, **the system shall** show "No filters yet. Add one to narrow the rows."
- Status: decided.
- Example legal-review-view.filter.x.matt-removes-every-rule: Given Matt's grid has two filter rules. When he presses Clear all, sees "No filters yet. Add one to narrow the rows.", and presses Apply. Then "Filters cleared" shows and every row is back; read back: Matt reloads the table and the toolbar reads Filter, with no count.

#### legal-review-view.filter.r.filters-person-own-never-change-others · Filters are the person's own
**If** someone who may not see the table tries to filter it, **then the system shall** refuse; for everyone who may see it, whatever their role, filters change only their own grid and are kept for them on that table, never what others see.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). It holds on an archived table too, for the owner and Legal Admins who see it (legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table)
- Example legal-review-view.filter.x.nina-filters-grace-does-not-see-it: Given Nina has Review and Grace owns "Supplier renewals"; Priya, a Legal Junior, is not on it. When Nina adds Assigned to Is, sees Me, No one, Grace, Matt, Nina and Tom offered, picks Me and presses Apply; a filter call is sent in Priya's name. Then Nina's grid shows her rows only; Grace's grid is unchanged; Priya's call is refused; read back: Grace reopens the table and sees every row.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.rule-lead-word-first-after-set · A rule's lead word: Where, then And or Or for all
**The system shall** give each rule a lead word, Field, Condition, Value, Turn into a group and Remove, where the first rule reads Where and the rules after it all read the And or Or picked on the second row.
- Status: decided.
- Example legal-review-view.filter.x.either-party-or-us-only: Given Termination rights is a Multi-select with Us only, Either party and Neither; Governing law is Free text. When Grace adds Where Governing law Contains england, then And a group of Termination rights Is Either party Or Termination rights Is Us only, and presses Apply. Then the second row reads And; the group reads Where, then Or; rows whose law holds England or ENGLAND and whose Termination rights include Either party or Us only show; the builder offers no + New group inside the group; removing one of its rules turns it back into a rule; read back: Grace reopens the builder and sees the rule and the group as she left them.

#### legal-review-view.filter.r.group-holds-rules-own-default-add · A group holds rules with its own lead word, one level deep
**The system shall** let a group hold rules with their own Where, And or Or, Or by default, with Add filter to group and Remove group, allow no group inside a group, and turn a group left with one rule back into a rule.
- Status: decided.
- Example legal-review-view.filter.x.either-party-or-us-only: Given Termination rights is a Multi-select with Us only, Either party and Neither; Governing law is Free text. When Grace adds Where Governing law Contains england, then And a group of Termination rights Is Either party Or Termination rights Is Us only, and presses Apply. Then the second row reads And; the group reads Where, then Or; rows whose law holds England or ENGLAND and whose Termination rights include Either party or Us only show; the builder offers no + New group inside the group; removing one of its rules turns it back into a rule; read back: Grace reopens the builder and sees the rule and the group as she left them.

#### legal-review-view.filter.r.footer-new-filter-reuses-empty-row · The footer: New filter reuses an empty row first
**When** the person presses + New filter, **the system shall** fill in an empty rule already in the builder before it adds a new one; the footer also holds + New group, Clear all and Apply.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.clear-all-empties-the-builder · Clear all empties the builder; Apply then clears the filters
**When** the person presses Clear all, **the system shall** take every rule and group out of the builder, and on Apply clear the person's filters and say legal-review-view.filter.t.filters-cleared.
- Status: decided.
- Example legal-review-view.filter.x.matt-removes-every-rule: Given Matt's grid has two filter rules. When he presses Clear all, sees "No filters yet. Add one to narrow the rows.", and presses Apply. Then "Filters cleared" shows and every row is back; read back: Matt reloads the table and the toolbar reads Filter, with no count.

#### legal-review-view.filter.r.the-fields · The fields: Document, every column, Cell status, Assigned to
**The system shall** offer as a rule's field the Document (the document's name, as text), every column of the table, hidden ones too, Cell status (a state) and Assigned to (a pick).
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.a-columns-kind-follows-its-type · A column's field kind follows its answer type
**The system shall** treat a Free text column as text, a Date column as a date, a Number or Currency column as a number, and a Single select, Multi-select or Yes / No column as a pick (a Yes / No column with Is and Is not), each with the conditions of kinds-legal-review-filter-condition for its kind; there is no Clause text column.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.
- Example legal-review-view.filter.x.either-party-or-us-only: Given Termination rights is a Multi-select with Us only, Either party and Neither; Governing law is Free text. When Grace adds Where Governing law Contains england, then And a group of Termination rights Is Either party Or Termination rights Is Us only, and presses Apply. Then the second row reads And; the group reads Where, then Or; rows whose law holds England or ENGLAND and whose Termination rights include Either party or Us only show; the builder offers no + New group inside the group; removing one of its rules turns it back into a rule; read back: Grace reopens the builder and sees the rule and the group as she left them.

#### legal-review-view.filter.r.how-values-compare · How a rule's value is compared
**When** a filter rule is applied, **the system shall** compare text with upper and lower case the same, a Multi-select answer with Is as matching when it includes the option, a number with periods in days (a week 7, a month 30, a year 365), and a currency only with amounts in the same currency, a rule in words never matching a number.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.
- Example legal-review-view.filter.x.either-party-or-us-only: Given Termination rights is a Multi-select with Us only, Either party and Neither; Governing law is Free text. When Grace adds Where Governing law Contains england, then And a group of Termination rights Is Either party Or Termination rights Is Us only, and presses Apply. Then the second row reads And; the group reads Where, then Or; rows whose law holds England or ENGLAND and whose Termination rights include Either party or Us only show; the builder offers no + New group inside the group; removing one of its rules turns it back into a rule; read back: Grace reopens the builder and sees the rule and the group as she left them.

#### legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people · Assigned to offers Me, No one, then the people on the table
**The system shall** offer as an Assigned to value Me, No one, then the people on the table.
- Status: decided.
- Example legal-review-view.filter.x.nina-filters-grace-does-not-see-it: Given Nina has Review and Grace owns "Supplier renewals"; Priya, a Legal Junior, is not on it. When Nina adds Assigned to Is, sees Me, No one, Grace, Matt, Nina and Tom offered, picks Me and presses Apply; a filter call is sent in Priya's name. Then Nina's grid shows her rows only; Grace's grid is unchanged; Priya's call is refused; read back: Grace reopens the table and sees every row.

#### legal-review-view.filter.r.cell-status-matches-row-shown-cell · Cell status matches a row by any shown cell
**When** a Cell status rule is applied, **the system shall** match a row when any cell of it in a shown column has that state (Is), or when any shown cell lacks it (Is not), the states being those of kinds-legal-review-cell-status; an empty answer (Not found or Not applicable) that a person verified or flagged has both states, and matches for either.
- Status: decided.
- Example legal-review-view.filter.x.flagged-in-a-shown-column: Given row 3 has a Flagged answer in Governing law, which Matt has hidden; row 4 has a Flagged answer in Notice period, which he shows. When Matt applies Cell status Is Flagged. Then row 4 shows and row 3 does not; read back: Matt shows Governing law again, reapplies, and row 3 shows too.

#### legal-review-view.filter.r.empty-answers-not-found-not-applicable · Not found, Not applicable and Unreadable count as empty
**When** a text, date, number or currency rule is applied, **the system shall** count a Not found, Not applicable or Unreadable answer as empty, so Is empty matches it and no other condition does.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes · Apply drops unfinished rules, applies the rest and says how many match
**When** the person presses Apply, **the system shall** drop each rule that lacks a field, a condition or a needed value, save and apply the rest to their grid, close the builder, and say legal-review-view.filter.t.n-of-m-match, or legal-review-view.filter.t.filters-cleared when no rule is left.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.
- Example legal-review-view.filter.x.matt-removes-every-rule: Given Matt's grid has two filter rules. When he presses Clear all, sees "No filters yet. Add one to narrow the rows.", and presses Apply. Then "Filters cleared" shows and every row is back; read back: Matt reloads the table and the toolbar reads Filter, with no count.

#### legal-review-view.filter.r.ticked-rows-hidden-filter-unticked · Ticked rows a filter hides are unticked
**When** filters are applied, **the system shall** untick every ticked row the filters hide.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.filtered-column-shows-filter-mark-header · A filtered column is marked; the toolbar counts the rules
**While** a rule of the person's filters uses a column, **the system shall** show a filter mark in that column's header and On beside Filter by this column in its menu, and read the toolbar's button Filter · N, highlighted, where N counts the rules in use.
- Status: decided.
- Example legal-review-view.filter.x.matt-filters-notice-period: Given "Supplier renewals" has 27 rows; Notice period, a Number column, reads 30 days on 7, 2 months on 4, Not found on 6; Matt has no filters and rows 1 and 9 ticked, row 9 at 90 days. When Matt picks Filter by this column in Notice period's menu, sets the rule to More than 45, presses + New filter, leaves that row empty and presses Apply. Then the builder opened with a Notice period rule; + New filter used the blank row instead of adding one; the empty rule is dropped; the 4 rows at 2 months (60 days) and the 90-day row show; Not found rows do not; "5 of 27 documents match." shows; row 1 is unticked; Notice period shows a filter mark and the toolbar reads Filter · 1, highlighted; read back: Matt opens the table again the next day and his grid still shows the 5 rows with Filter · 1.

#### legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches · When nothing matches, the grid says so with a way out
**While** no row matches the person's filters, **the system shall** show in the grid "Nothing matches these filters." with Clear the filters, which clears their filters.
- Status: decided.
- Example legal-review-view.filter.x.nothing-over-a-million: Given no Cap amount is more than USD 1,000,000. When Grace applies Cap amount More than 1000000. Then the grid says "Nothing matches these filters." with Clear the filters; she clicks Clear the filters and every row is back, with "Filters cleared"; read back: Grace reloads the table and has no filters.

#### legal-review-view.filter.r.the-footer-counts-filter · The footer's counts filter to their rows, and a second click takes it off
**When** a person clicks N need review, N verified, N flagged or N comments in the table's footer, **the system shall** replace their filter rules with that count's filter, so their rows are those it counts (N need review: Cell status Needs review; N verified: Cell status Verified; N flagged: Cell status Flagged; N comments: the rows legal-review-answer.r.the-footer-documents-columns-and-comments counts), and a second click takes it off, leaving no filter. The footer has no N assigned to you.
- Status: decided.
- Example legal-review-view.filter.x.nina-clicks-need-review: Given Nina has Review and 4 rows, with all 7 columns shown to her; her footer counts only those rows: "12 of 28 answers verified", then 6 need review · 12 verified, with no assigned to you; her view already has one filter rule, Notice period Equals 30. When she clicks 6 need review, then clicks it again, then sets Assigned to Is Me in the builder and presses Apply. Then first her grid shows the rows with an answer that needs review, and the builder holds only Cell status Is Needs review: Notice period Equals 30 is gone; the second click takes that filter off, her view has no filter, and every row is back; Assigned to Is Me then shows her 4 rows, as any rule does; read back: Nina reloads the table and still sees only her 4 rows.

#### legal-review-view.filter.r.assigned-to-me-is-a-filter · Assigned to: Me is a filter like any other
**The system shall** treat Assigned to: Me as an ordinary filter rule, set in the builder; the footer no longer has N assigned to you to set it in one click.
- Status: decided.
- Example legal-review-view.filter.x.nina-clicks-need-review: Given Nina has Review and 4 rows, with all 7 columns shown to her; her footer counts only those rows: "12 of 28 answers verified", then 6 need review · 12 verified, with no assigned to you; her view already has one filter rule, Notice period Equals 30. When she clicks 6 need review, then clicks it again, then sets Assigned to Is Me in the builder and presses Apply. Then first her grid shows the rows with an answer that needs review, and the builder holds only Cell status Is Needs review: Notice period Equals 30 is gone; the second click takes that filter off, her view has no filter, and every row is back; Assigned to Is Me then shows her 4 rows, as any rule does; read back: Nina reloads the table and still sees only her 4 rows.

## 3. What happens to linked things

### Links this action changes

- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **keep**. The columns are not changed; the person's view stores the ids of the columns its rules use.
  - Rule [legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes](../part-10-review-tables/legal-review-view/filter.md) · Apply drops unfinished rules, applies the rest and says how many match (its words are above).
- **legal-review-view.l.filter-people** (legal-review-view → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The people's user records are not touched; an Assigned to rule stores the person picked, or Me for whoever filters.
  - Rule [legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people](../part-10-review-tables/legal-review-view/filter.md) · Assigned to offers Me, No one, then the people on the table (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns (kind.legal-review-filter-condition.currency-conditions): the Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.currency-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns (kind.legal-review-filter-condition.date-conditions): the Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.date-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns (kind.legal-review-filter-condition.number-conditions): the Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.number-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions): the Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.pick-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- State: Is, Is not; the value is one of the eight statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable, Not run (kind.legal-review-cell-status). For the Cell status field only (kind.legal-review-filter-condition.state-conditions): the State: Is, Is not; the value is one of the eight statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable, Not run (kind.legal-review-cell-status). For the Cell status field only kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.state-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) (kind.legal-review-filter-condition.state-is): the Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.state-is](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document and Free text (kind.legal-review-filter-condition.text-conditions): the Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document and Free text kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.text-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).
- legal-review-view.l.filter-people: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

- [legal-review-view.history.none](../part-10-review-tables/legal-review-view/00-about.md): none: a change to a person's view writes no history, audit, activity or log row, and nobody else is told. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **bad-input**: [legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes](../part-10-review-tables/legal-review-view/filter.md) · Apply drops unfinished rules, applies the rest and says how many match (decided).
- **changed-while-open**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **copy**: [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (decided).
- **deleted-link**: [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (decided).
- **empty-input**: [legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches](../part-10-review-tables/legal-review-view/filter.md) · When nothing matches, the grid says so with a way out (decided).
- **outside**: n/a, a filter sends nothing out of the app.
- **read-cap**: n/a, the filter runs over every row of the table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and N of M counts them all, not only the rows drawn.
- **read-only**: [legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) · A view stays the person's own on an archived table (decided).
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.filter.r.filters-person-own-never-change-others](../part-10-review-tables/legal-review-view/filter.md) · Filters are the person's own (decided).
- **time**: n/a, a date rule compares the answers' dates with the date picked; no rule is relative to today, and filters hold until the person changes them.
- **who-may**: [legal-review-view.filter.r.filters-person-own-never-change-others](../part-10-review-tables/legal-review-view/filter.md) · Filters are the person's own (decided).

## 8. Where the screen says something else

- screen.review-filter-builder.apply shows: N of M documents match.. What really happens: the person's grid shows the N rows that match their rules out of the table's M; nobody else's grid changes (rule [legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes](../part-10-review-tables/legal-review-view/filter.md)).
- screen.review-filter-builder.apply shows: Filters cleared. What really happens: the person has no filter rules left and every row shows again (rule [legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes](../part-10-review-tables/legal-review-view/filter.md)).
- screen.review-filter-builder.apply shows: Apply filters. What really happens: the builder's rules change nothing until Apply; × Close leaves the filters as they were (rule [legal-review-view.filter.r.title-apply-filters-close-changes-apply](../part-10-review-tables/legal-review-view/filter.md)).
- screen.review-filter-builder.clear-all shows: No filters yet. Add one to narrow the rows.. What really happens: the builder holds no rule; + New filter (screen.review-filter-builder.new-filter) adds one (rule [legal-review-view.filter.r.empty-no-filters-yet-add-narrow](../part-10-review-tables/legal-review-view/filter.md)).
- screen.review-table.clear-the-filters shows: Nothing matches these filters. Clear the filters. What really happens: no row matches the person's rules; Clear the filters takes them all off (rule [legal-review-view.filter.r.nothing-matches-grid-says-nothing-matches](../part-10-review-tables/legal-review-view/filter.md)).
- screen.review-filter-builder.apply shows: Filter · N. What really happens: N is the number of rules in the person's filters; the button is highlighted while N is above 0 (rule [legal-review-view.filter.r.filtered-column-shows-filter-mark-header](../part-10-review-tables/legal-review-view/filter.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (decided).
- [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) · A view stays the person's own on an archived table (decided).

## 10. Open questions on the way

- [q.legal-review-view-clear-all-applies-at-once](../part-10-review-tables/legal-review-view/filter.md) (two-way door, answered): Clear all in the filter builder: does it clear the filters at once, or only empty the builder until Apply? If no answer: it empties the builder; Apply then clears the filters and says Filters cleared.
- [q.legal-review-view-progress-buttons-and-other-rules](../part-10-review-tables/legal-review-view/filter.md) (two-way door, answered): A person with filter rules clicks N need review (or N flagged, N assigned to you) on the progress line. Does the click replace their rules, or join them? If no answer: it joins them as one more rule, and a second click takes only that rule off.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

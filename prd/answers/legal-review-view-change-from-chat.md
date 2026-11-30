---
id: book.answer-legal-review-view-change-from-chat
kind: generated
title: What happens when someone does this: Sort, filter, hide or show a review table's columns by asking Clavia
status: generated
---

# What happens when: Sort, filter, hide or show a review table's columns by asking Clavia

Action `legal-review-view.change-from-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-view/change-from-chat.md](../part-10-review-tables/legal-review-view/change-from-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns kind on Filter conditions of a review table, by field kind; the Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns kind on Filter conditions of a review table, by field kind; the Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns kind on Filter conditions of a review table, by field kind; the Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) kind on Filter conditions of a review table, by field kind; the State: Is, Is not; the value is one of the seven statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable (kind.legal-review-cell-status). For the Cell status field only kind on Filter conditions of a review table, by field kind; the Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Filter conditions of a review table, by field kind; the Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document, Free text and Clause text kind on Filter conditions of a review table, by field kind; the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card; the 2. A view change: sort, filter, show only, show all, hide or show a column kind on What Clavia does with each kind of message beside a table; the action Answer a which ones question, and list or filter the documents that match; the action Answer questions about dates, order and date windows, and sort the table.
- **Where the code starts it:** `screen.composer.send`, `screen.question-card.option`.
- **Its own rules:** 10 (9 decided, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.filter-columns → keep; legal-review-view.l.hidden-columns → keep; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In the table's chat, anyone with a chat asks Clavia to sort the table, filter it by a value or to named
documents, clear the filters, hide a column or show one again. Each change is made at once, to the
asker's own view only, and always carries Undo. An answer that sorts or filters the table (B7.2,
B7.3: legal-review-chat.answer-which-ones, legal-review-chat.answer-dates-and-order) changes the view
through this action too, and says so. View has no chat. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-view/change-from-chat.md](../part-10-review-tables/legal-review-view/change-from-chat.md))

## 2. Rules it follows

#### legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view · A view change by chat is the asker's own, at once, with Undo
**If** a person with no chat on the table (View, or someone not on it) asks for a view change, **then the system shall** refuse it; for the owner, Legal Admins, Edit and Review it shall make the change at once, to the asker's view only, with Undo, where the Undo of a hide does what Show it does.
- Status: decided.
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). Whether it holds on an archived table is q.legal-review-view-on-an-archived-table
- Example legal-review-view.change-from-chat.x.nina-sorts-grace-does-not-see-it: Given Nina has Review and Tom has View on "Supplier renewals"; Grace has it open too. When Nina types "sort by cap amount highest first", and a view change by chat is sent in Tom's name. Then Nina's view is sorted by Cap amount, highest first; Grace's grid does not change; Tom's call is refused: he has no chat; read back: Grace reopens the table and her sort is as it was.
- Example legal-review-view.change-from-chat.x.grace-sorts-by-notice-deadline: Given Grace's view of "Supplier renewals" is sorted by Renewal date; the table has a Notice deadline column. When Grace types "sort by notice deadline", then presses Undo within 10 seconds, then asks "which come first?". Then Clavia says "Sorted by Notice deadline, soonest first." with Undo; after Undo it says "Undone." and her sort is Renewal date again; the answer to "which come first?" sorts her view by Notice deadline and says so, with Undo; read back: Grace opens the table the next day and it is sorted by Notice deadline.

#### legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest · Sort by chat sorts the column and says how
**When** a person asks to sort by a column, **the system shall** sort their view by it in the direction asked or the type's first one (dates soonest first, numbers and amounts lowest first, text A to Z), say legal-review-view.change-from-chat.t.sorted-by with Undo, and on Undo put back their earlier sort and say legal-review-view.change-from-chat.t.undone; with no such column, it shall say legal-review-view.change-from-chat.t.no-column-to-sort-by and change nothing.
- Status: decided.
- Example legal-review-view.change-from-chat.x.grace-sorts-by-notice-deadline: Given Grace's view of "Supplier renewals" is sorted by Renewal date; the table has a Notice deadline column. When Grace types "sort by notice deadline", then presses Undo within 10 seconds, then asks "which come first?". Then Clavia says "Sorted by Notice deadline, soonest first." with Undo; after Undo it says "Undone." and her sort is Renewal date again; the answer to "which come first?" sorts her view by Notice deadline and says so, with Undo; read back: Grace opens the table the next day and it is sorted by Notice deadline.
- Example legal-review-view.change-from-chat.x.no-exit-fee-column: Given "Supplier renewals" has no Exit fee column. When Matt types "sort by exit fee", then "hide exit fee". Then Clavia says "This table has no exit fee column to sort by.", then "I can’t find a column called “exit fee”."; read back: Matt's view is as it was when he reloads the table.

#### legal-review-view.change-from-chat.r.filter-value-show-only-ones-days · Filter by value filters the view and says how many
**When** a person asks to see only the rows whose answer has a value ("show only the ones with 30 days' notice", "filter to Either party"), **the system shall** filter their view by that rule and say legal-review-view.change-from-chat.t.filtered-to, naming the rule, with Show all and Undo; what becomes of filter rules they already had is legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set.
- Status: decided.
- Example legal-review-view.change-from-chat.x.thirty-days-notice: Given 7 of the 27 rows have a Notice period of 30 days; Grace has no filter rules. When Grace types "show only the ones with 30 days' notice". Then Clavia says "Filtered the table to the 7: Notice period is 30 days. Show all 27" with Undo, and her grid shows 7 rows; read back: Grace opens the filter builder and sees the rule Notice period Equals 30.

#### legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set · A chat filter and the filter rules already set
**When** a person who already has filter rules asks the chat to filter by a value or to named documents, **the system shall** replace their rules with the chat's rule, and Undo in the message shall put their old rules back.
- Status: unknown; open: q.legal-review-view-chat-filter-replaces.
- Example legal-review-view.change-from-chat.x.grace-already-filters-to-flagged: Given Grace's view has one filter rule, Review state is Flagged; 7 of the 27 rows have a Notice period of 30 days. When Grace types "show only the ones with 30 days' notice". Then waits on q.legal-review-view-chat-filter-replaces; with the recommended answer her filters hold only Notice period Equals 30, and Undo puts Review state is Flagged back; read back: with the recommended answer, Grace opens the filter builder and sees only the rule Notice period Equals 30.

#### legal-review-view.change-from-chat.r.show-only-named-documents-show-only · Show only named documents filters to them
**When** a person asks to see only named documents ("show only Brightline and Kestrel"), **the system shall** filter their view to those documents' rows and say legal-review-view.change-from-chat.t.filtered-to with Show all and Undo; filter rules they already had are legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set, and a name not in the table is said by legal-review-chat.say-who-is-not-in-the-table.
- Status: decided.
- Example legal-review-view.change-from-chat.x.brightline-and-kestrel: Given "Supplier renewals" has 27 rows, one Brightline Hosting and one Kestrel Freight. When Matt types "show only Brightline and Kestrel", then "show all". Then first Clavia says "Filtered the table to the 2. Show all 27" and his grid shows the 2 rows; then Clavia says "Cleared the filters. All 27 rows are back."; read back: Matt reloads the table and every row shows.

#### legal-review-view.change-from-chat.r.show-all-clear-filters-cleared-filters · Show all clears the filters
**When** a person asks to show all or clear the filters, or clicks Show all in a filter message, **the system shall** clear their filters and say legal-review-view.change-from-chat.t.cleared-the-filters.
- Status: decided.
- Example legal-review-view.change-from-chat.x.brightline-and-kestrel: Given "Supplier renewals" has 27 rows, one Brightline Hosting and one Kestrel Freight. When Matt types "show only Brightline and Kestrel", then "show all". Then first Clavia says "Filtered the table to the 2. Show all 27" and his grid shows the 2 rows; then Clavia says "Cleared the filters. All 27 rows are back."; read back: Matt reloads the table and every row shows.

#### legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers · Hide by chat hides the column and says how to show it again
**When** a person asks to hide a column, **the system shall** hide it in their view and say legal-review-view.change-from-chat.t.hid with Undo, which shows it again and says legal-review-view.change-from-chat.t.showing-again.
- Status: decided.
- Example legal-review-view.change-from-chat.x.matt-hides-governing-law: Given Matt hides no column. When he types "hide governing law", and later "show the governing law column". Then Clavia says "Hid Governing law. Its answers are kept; show it again from 1 hidden columns in the toolbar." with Undo; later Clavia says "Governing law is showing again."; read back: Matt reloads the table and Governing law shows.

#### legal-review-view.change-from-chat.r.show-hidden-column-show-column-column · Show a hidden column by chat
**When** a person asks to show a column hidden for them, **the system shall** show it in their view and say legal-review-view.change-from-chat.t.showing-again.
- Status: decided.
- Example legal-review-view.change-from-chat.x.matt-hides-governing-law: Given Matt hides no column. When he types "hide governing law", and later "show the governing law column". Then Clavia says "Hid Governing law. Its answers are kept; show it again from 1 hidden columns in the toolbar." with Undo; later Clavia says "Governing law is showing again."; read back: Matt reloads the table and Governing law shows.

#### legal-review-view.change-from-chat.r.an-unknown-column-is-said · A column the table does not have is said
**If** a person asks to hide, show or filter on a column the table does not have, **then the system shall** change nothing and say "I can’t find a column called “<words>”."
- Status: decided.
- Example legal-review-view.change-from-chat.x.no-exit-fee-column: Given "Supplier renewals" has no Exit fee column. When Matt types "sort by exit fee", then "hide exit fee". Then Clavia says "This table has no exit fee column to sort by.", then "I can’t find a column called “exit fee”."; read back: Matt's view is as it was when he reloads the table.

#### legal-review-view.change-from-chat.r.answer-sorts-filters-table-says-carries · An answer that sorts or filters the table says so, with Undo
**When** Clavia's answer to a question sorts or filters the asker's view (Filter the table on a list card, or the sort of a date question), **the system shall** say so in the answer and give it Undo, which puts back the asker's earlier sort or filters.
- Status: decided.
- Example legal-review-view.change-from-chat.x.grace-sorts-by-notice-deadline: Given Grace's view of "Supplier renewals" is sorted by Renewal date; the table has a Notice deadline column. When Grace types "sort by notice deadline", then presses Undo within 10 seconds, then asks "which come first?". Then Clavia says "Sorted by Notice deadline, soonest first." with Undo; after Undo it says "Undone." and her sort is Renewal date again; the answer to "which come first?" sorts her view by Notice deadline and says so, with Undo; read back: Grace opens the table the next day and it is sorted by Notice deadline.

## 3. What happens to linked things

### Links this action changes

- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **keep**. The columns are not changed; the asker's view stores the ones its rule uses.
  - Rule [legal-review-view.change-from-chat.r.filter-value-show-only-ones-days](../part-10-review-tables/legal-review-view/change-from-chat.md) · Filter by value filters the view and says how many (its words are above).
- **legal-review-view.l.hidden-columns** (legal-review-view → legal-review-column): **keep**. The column and its answers are not changed; the asker's view lists it as hidden or not.
  - Rule [legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers](../part-10-review-tables/legal-review-view/change-from-chat.md) · Hide by chat hides the column and says how to show it again (its words are above).
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. The column is not changed; the asker's view stores it as their sort.
  - Rule [legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest](../part-10-review-tables/legal-review-view/change-from-chat.md) · Sort by chat sorts the column and says how (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns (kind.legal-review-filter-condition.currency-conditions): the Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.currency-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns (kind.legal-review-filter-condition.date-conditions): the Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.date-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns (kind.legal-review-filter-condition.number-conditions): the Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.number-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions): the Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.pick-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- State: Is, Is not; the value is one of the seven statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable (kind.legal-review-cell-status). For the Cell status field only (kind.legal-review-filter-condition.state-conditions): the State: Is, Is not; the value is one of the seven statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable (kind.legal-review-cell-status). For the Cell status field only kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.state-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) (kind.legal-review-filter-condition.state-is): the Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.state-is](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document, Free text and Clause text (kind.legal-review-filter-condition.text-conditions): the Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document, Free text and Clause text kind on Filter conditions of a review table, by field kind. Home: [kind.legal-review-filter-condition.text-conditions](../part-10-review-tables/kinds-legal-review-filter-condition.md).
- Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo (kind.review-chat-change.view-only): the Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.view-only](../part-10-review-tables/kinds-review-chat-change.md).
- 2. A view change: sort, filter, show only, show all, hide or show a column (kind.review-table-message.view-change): the 2. A view change: sort, filter, show only, show all, hide or show a column kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.view-change](../part-10-review-tables/kinds-review-table-message.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

- [legal-review-view.history.none](../part-10-review-tables/legal-review-view/00-about.md): none: a change to a person's view writes no history, audit, activity or log row, and nobody else is told. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **bad-input**: [legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest](../part-10-review-tables/legal-review-view/change-from-chat.md) · Sort by chat sorts the column and says how (decided).
- **changed-while-open**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **copy**: [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md). Open question: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
- **deleted-link**: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **empty-input**: [legal-review-view.change-from-chat.r.an-unknown-column-is-said](../part-10-review-tables/legal-review-view/change-from-chat.md) · A column the table does not have is said (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: n/a, the view change sends nothing out; Clavia reads the ask as every chat turn does.
- **read-cap**: n/a, the sort and filter run over every row of the table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and the counts in the message count them all.
- **read-only**: [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md). Open question: An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves?
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view](../part-10-review-tables/legal-review-view/change-from-chat.md) · A view change by chat is the asker's own, at once, with Undo (decided).
- **time**: [legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view](../part-10-review-tables/legal-review-view/change-from-chat.md) · A view change by chat is the asker's own, at once, with Undo (decided).
- **who-may**: [legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view](../part-10-review-tables/legal-review-view/change-from-chat.md) · A view change by chat is the asker's own, at once, with Undo (decided).

## 8. Where the screen says something else

- screen.composer.send shows: Sorted by <Column>, soonest first. Undo. What really happens: the asker's view only is sorted by the column; the direction words follow the type (soonest or latest, lowest or highest, A to Z or Z to A) (rule [legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest](../part-10-review-tables/legal-review-view/change-from-chat.md)).
- screen.review-toast.undo shows: Undone.. What really happens: the asker's earlier sort is back (rule [legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest](../part-10-review-tables/legal-review-view/change-from-chat.md)).
- screen.composer.send shows: This table has no <words> column to sort by.. What really happens: nothing changed; the table has no such column (rule [legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest](../part-10-review-tables/legal-review-view/change-from-chat.md)).
- screen.composer.send shows: Filtered the table to the 7: Notice period is 30 days. Show all 27 (or Filtered the table to the 2. Show all 27) Undo. What really happens: the asker's view shows only those rows; Show all clears the filters; nobody else's grid changes (rule [legal-review-view.change-from-chat.r.filter-value-show-only-ones-days](../part-10-review-tables/legal-review-view/change-from-chat.md)).
- screen.composer.send shows: Cleared the filters. All N rows are back.. What really happens: the asker has no filter rules left (rule [legal-review-view.change-from-chat.r.show-all-clear-filters-cleared-filters](../part-10-review-tables/legal-review-view/change-from-chat.md)).
- screen.composer.send shows: Hid <Column>. Its answers are kept; show it again from N hidden columns in the toolbar. Undo. What really happens: the column is hidden for the asker only; N hidden columns on the toolbar (screen.review-table.hidden-columns) shows it again, and so does Undo (rule [legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers](../part-10-review-tables/legal-review-view/change-from-chat.md)).
- screen.composer.send shows: <Column> is showing again.. What really happens: the column is back in the asker's grid (rule [legal-review-view.change-from-chat.r.show-hidden-column-show-column-column](../part-10-review-tables/legal-review-view/change-from-chat.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? If no answer: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped.
- [q.legal-review-view-chat-filter-replaces](../part-10-review-tables/legal-review-view/change-from-chat.md) (two-way door, open): A person with filter rules asks the chat to filter by a value or to named documents. Does the chat's rule replace their rules, or join them? If no answer: it replaces them, and Undo puts the old rules back.
- [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves? If no answer: yes: a person's view changes nothing anyone else sees, so it stays open on an archived table.
- [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A table is duplicated. Does the person who duplicates it get their view of the original on the copy? If no answer: no: the copy starts with the defaults for everyone.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

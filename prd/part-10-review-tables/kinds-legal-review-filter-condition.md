---
id: kind.legal-review-filter-condition
kind: kinds
title: Filter conditions of a review table, by field kind
of: legal-review-view.f.filters (the condition of each rule, picked by the kind of its field)
closed: yes
status: draft
---

# Filter conditions of a review table, by field kind

## 1. What the list is
The conditions a rule of the table's filter builder can use. Each rule names a field, a condition and a
value, and is kept in the person's own view (legal-review-view.f.filters): filters never change what others
see (legal-review-view.filter.r.filters-person-own-never-change-others). The conditions a rule offers follow
the kind of its field: the Document field (the document's name) is text; Assigned to is a pick (Me, No one,
then the people on the table: legal-review-view.filter.r.assigned-to-offers-me-no-one-then-the-people);
Cell status is a state; and every column, hidden ones too, takes the kind of its answer type
(legal-review-view.filter.r.a-columns-kind-follows-its-type, kind.legal-review-answer-type). The field table
puts Number and Currency columns under number; a Currency column's value is compared as the Currency row
says, within one currency, with the same five conditions. Which cells Is empty matches is
legal-review-view.filter.r.empty-answers-not-found-not-applicable.

One row per field kind, holding its conditions in the order the builder lists them, and one row for the
Cell status field itself. The list is closed: the request's table names six kinds. The request of 2026-12-02
changed the answer types (dec.2026-12-02.seven-answer-types-with-yes-no): Single select, Multi-select and Yes / No
are picks, and there is no Clause text; and it added the cell status Not run (dec.2026-12-02.a-cell-can-be-not-run). A rule is applied by
Apply in the builder (legal-review-view.filter) or by a view change asked in the chat
(legal-review-view.change-from-chat); a condition calls nothing of its own and reaches nothing outside the
app. Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-filter-condition.text-conditions | `text`: `contains`, `does-not-contain`, `is-empty`, `is-not-empty` | Text: Contains, Does not contain, Is empty, Is not empty; the value is typed, upper and lower case the same. For Document and Free text | planned | n/a: a condition calls nothing; rules are applied by legal-review-view.filter or legal-review-view.change-from-chat | n/a: a typed value, not an id | no | n/a: a condition is not a trigger | pm:request-2026-11-30-review-tables.md "Free text and Clause text → text" · pm:request-2026-11-30-review-tables.md "Typed; upper and lower case the same" · pm:request-2026-12-02-review-tables-new-design.md "Clause text goes." |
| kind.legal-review-filter-condition.pick-conditions | `pick`: `is`, `is-not`, `is-empty`, `is-not-empty` | Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) | planned | n/a: a condition calls nothing; rules are applied by legal-review-view.filter or legal-review-view.change-from-chat | legal-review-view.l.filter-people, for an Assigned to value that names a person; an option is a word of the column (legal-review-view.l.filter-columns) | no | n/a: a condition is not a trigger | pm:request-2026-11-30-review-tables.md "Pick list → pick" · pm:request-2026-11-30-review-tables.md "The column's options (for Pick list (many)," · pm:request-2026-11-30-review-tables.md "**Assigned to**" · pm:request-2026-12-02-review-tables-new-design.md "Free text, Single select, Multi-select, Yes / No, Date, Number and Currency." |
| kind.legal-review-filter-condition.date-conditions | `date`: `is-before`, `is-after`, `is-empty`, `is-not-empty` | Date: Is before, Is after, Is empty, Is not empty; the value is picked with the native date picker. For Date columns | planned | n/a: a condition calls nothing; rules are applied by legal-review-view.filter or legal-review-view.change-from-chat | n/a: a date, not an id | no | n/a: a condition is not a trigger | pm:request-2026-11-30-review-tables.md "Date → date" · pm:request-2026-11-30-review-tables.md "The native date picker" |
| kind.legal-review-filter-condition.number-conditions | `number`: `more-than`, `less-than`, `equals`, `is-empty`, `is-not-empty` | Number: More than, Less than, Equals, Is empty, Is not empty; the value is typed, and periods compare in days (a week is 7 days, a month 30, a year 365). For Number columns | planned | n/a: a condition calls nothing; rules are applied by legal-review-view.filter or legal-review-view.change-from-chat | n/a: a typed value, not an id | no | n/a: a condition is not a trigger | pm:request-2026-11-30-review-tables.md "Number and Currency → number" · pm:request-2026-11-30-review-tables.md "Typed. Periods compare in days (a week is 7 days, a month 30, a year 365)" |
| kind.legal-review-filter-condition.currency-conditions | `currency`: `more-than`, `less-than`, `equals`, `is-empty`, `is-not-empty` | Currency: More than, Less than, Equals, Is empty, Is not empty; the value is a typed amount, compared in the same currency only, and an answer that is a rule in words (12 months of fees) never matches a number. For Currency columns | planned | n/a: a condition calls nothing; rules are applied by legal-review-view.filter or legal-review-view.change-from-chat | n/a: a typed amount, not an id | no | n/a: a condition is not a trigger | pm:request-2026-11-30-review-tables.md "Typed amount, compared in the same currency only; a rule in words (" · pm:request-2026-11-30-review-tables.md "never matches a number" |
| kind.legal-review-filter-condition.state-conditions | `state`: `is`, `is-not` | State: Is, Is not; the value is one of the eight statuses of a cell: Needs review, Flagged, Not yet verified, Verified, Not found, Not applicable, Unreadable, Not run (kind.legal-review-cell-status). For the Cell status field only | planned | n/a: a condition calls nothing; rules are applied by legal-review-view.filter or legal-review-view.change-from-chat | n/a: a status, not an id | no | n/a: a condition is not a trigger | pm:request-2026-11-30-review-tables.md "when any shown cell lacks it" · pm:request-2026-11-30-review-tables.md "its **Status** (Verified, Needs review, Flagged, Not yet verified, Not found, Not applicable, Unreadable)" · pm:request-2026-12-02-review-tables-new-design.md "A cell can be **Not run**" |
| kind.legal-review-filter-condition.state-is | `cell-status`, the field of a rule | Cell status, the field whose kind is State: a rule with Is matches a row when any shown cell in it has that status, and with Is not when any shown cell lacks it (legal-review-view.filter.r.cell-status-matches-row-shown-cell) | planned | n/a: a field calls nothing; rules are applied by legal-review-view.filter or legal-review-view.change-from-chat | n/a: a field of the rule, not an id | no | n/a: a field is not a trigger | pm:request-2026-11-30-review-tables.md "**Cell status**" · pm:request-2026-11-30-review-tables.md "matches a row when **any shown cell** in it has that state;" |

## 3. Open questions
None of its own: the request's table gives every kind, its conditions and its value. A rule on a
removed column is dropped (legal-review-view.r.a-removed-column-leaves-every-view); a rule whose condition a column's new type lacks is dropped too (legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit).

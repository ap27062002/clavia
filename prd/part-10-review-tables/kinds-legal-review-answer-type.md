---
id: kind.legal-review-answer-type
kind: kinds
title: Answer types of a review-table column
of: legal-review-column.f.answer-type
closed: yes
status: draft
---

# Answer types of a review-table column

## 1. What the list is
The seven answer types a column of a review table can have, stored on the column in `answer_type`
(legal-review-column.f.answer-type). The type says what one answer holds, how a person edits it, which
filter conditions its column takes (kind.legal-review-filter-condition) and how a sort compares it
(legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares). It is picked on the column card
and in the Add columns dialog, or by Clavia, when the column is made (legal-review-column.add,
legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat,
legal-review-column.offer-from-a-question, legal-review-column.add-from-templates, legal-review-column.preview),
copied by legal-review-table.duplicate, and changed by legal-review-column.edit and
legal-review-column.preview-again, a change of type being a re-run of the column.

The list is closed: the request names seven types (D1). There is no Yes/No type: a yes-or-no question is a
Pick list (one) with the options Yes and No. No type is worked out or taken from the Repository: a
notice deadline, say, is a prompt Clavia reads (feat.review-table-columns.scope.calculated-columns). What a typed answer must hold is on
legal-review-answer.edit (17.4). A type is a value on the column: it starts nothing, stores no id and reaches
nothing outside the app. Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-answer-type.free-text | `free-text` | Free text — holds a short answer in words; edited as text; filtered as text; sorted A–Z, upper and lower case the same | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "A short answer in words" · pm:request-2026-11-30-review-tables.md "Free text and Clause text → text" · pm:request-2026-11-30-review-tables.md "text A–Z ignoring case" |
| kind.legal-review-answer-type.date | `date` | Date — holds one date, written 30 Jun 2027 (D Mon YYYY); edited with the native date picker or as typed text; filtered as a date; sorted as dates | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "One date, written" · pm:request-2026-11-30-review-tables.md "The native date picker, or typed text (17.4)" · pm:request-2026-11-30-review-tables.md "Date → date" · pm:request-2026-11-30-review-tables.md "Dates compare as dates" |
| kind.legal-review-answer-type.number | `number` | Number — holds a number with its unit (60 days, 3 years, 12); edited as typed text; filtered as a number, periods in days; sorted as amounts, periods in days | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "A number with its unit" · pm:request-2026-11-30-review-tables.md "Number and Currency → number" · pm:request-2026-11-30-review-tables.md "Number as amounts (periods in days)" |
| kind.legal-review-answer-type.currency | `currency` | Currency — holds an amount and its currency (USD 2,000,000), or a rule in words when the document gives one (12 months of fees); edited as typed text; filtered with the Currency conditions, within one currency; sorted as amounts within one currency, rules in words after amounts | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "An amount and its currency" · pm:request-2026-11-30-review-tables.md "or a rule in words when the document gives one" · pm:request-2026-11-30-review-tables.md "Currency as amounts within one currency, with rules in words after amounts" |
| kind.legal-review-answer-type.pick-one | `pick-one` | Pick list (one) — holds one of the column's options, shown as a tag in its option's colour; edited as a list of the options; filtered as a pick; sorted in the order of the options. A yes-or-no question is this type with Yes and No | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; an option is a word of the column, not a record | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "One of the column's options" · pm:request-2026-11-30-review-tables.md "There is no Yes/No type: a yes-or-no question is a Pick list (one) with the options Yes and No." · pm:request-2026-11-30-review-tables.md "Pick lists in the order of their options" |
| kind.legal-review-answer-type.pick-many | `pick-many` | Pick list (many) — holds one or more of the column's options, each a tag in its option's colour; edited as a list of the options with ticks; filtered as a pick, Is matching when the answer includes the option; sorted in the order of the options | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; an option is a word of the column, not a record | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "One or more of the column's options" · pm:request-2026-11-30-review-tables.md "A list of the options with ticks" · pm:request-2026-11-30-review-tables.md "Pick list → pick" |
| kind.legal-review-answer-type.clause-text | `clause-text` | Clause text — holds the clause's own words, as written; edited as text; filtered as text; sorted A–Z, upper and lower case the same | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "The clause's own words, as written" · pm:request-2026-11-30-review-tables.md "D1 Types: Free text, Date, Number, Currency, Pick list (one), Pick list (many), Clause text." |

## 3. Open questions
None of its own: the request names the seven types and how each is edited, filtered and sorted. A sort
groups amounts in several currencies by currency, never converting them
(legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares).

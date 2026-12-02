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
and in Add columns › With AI or Manually, or by Clavia, when the column is made (legal-review-column.add,
legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat,
legal-review-column.offer-from-a-question, legal-review-column.add-from-templates, legal-review-column.preview),
copied by legal-review-table.duplicate, and changed by legal-review-column.edit and
legal-review-column.preview-again, a change of type being a re-run of the column.

The list is closed: the request of 2 Dec 2026 names seven types, in this order: Free text, Single select,
Multi-select, Yes / No, Date, Number and Currency (dec.2026-12-02.seven-answer-types-with-yes-no). Single select
and Multi-select are the old Pick list (one) and Pick list (many), with the same stored values. Yes / No is a type
of its own, which reverses the 30 Nov "no Yes/No type". Clause text is no longer a type; its row stays as removed.
A Yes / No answer shows as a Yes or No chip, is edited by picking Yes or No, is filtered with Is and Is not, sorts Yes before No with empty answers last, and can be Not found or Not applicable like every type (q.legal-review-answer-type-yes-no-details, answered). No type is worked out or taken from the Repository: a
notice deadline, say, is a prompt Clavia reads (feat.review-table-columns.scope.calculated-columns). What a typed answer must hold is on
legal-review-answer.edit (17.4). A type is a value on the column: it starts nothing, stores no id and reaches
nothing outside the app. Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-answer-type.free-text | `free-text` | Free text — holds a short answer in words; edited as text; filtered as text; sorted A–Z, upper and lower case the same | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "A short answer in words" · pm:request-2026-11-30-review-tables.md "Free text and Clause text → text" · pm:request-2026-11-30-review-tables.md "text A–Z ignoring case" · pm:request-2026-12-02-review-tables-new-design.md "**Answer types:** Free text, Single select, Multi-select, Yes / No, Date, Number and Currency." |
| kind.legal-review-answer-type.pick-one | `pick-one` | Single select (was Pick list (one)) — holds one of the column's options, shown as a chip in its option's colour; edited as a list of the options; filtered as a pick; sorted in the order of the options | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; an option is a word of the column, not a record | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "One of the column's options" · pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)." · pm:request-2026-11-30-review-tables.md "Pick lists in the order of their options" |
| kind.legal-review-answer-type.pick-many | `pick-many` | Multi-select (was Pick list (many)) — holds one or more of the column's options, each a chip in its option's colour; edited as a list of the options with ticks; filtered as a pick, Is matching when the answer includes the option; sorted in the order of the options | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; an option is a word of the column, not a record | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "One or more of the column's options" · pm:request-2026-11-30-review-tables.md "A list of the options with ticks" · pm:request-2026-11-30-review-tables.md "Pick list → pick" · pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)." |
| kind.legal-review-answer-type.yes-no | `yes-no` | Yes / No — holds Yes or No, shown as a Yes or No chip; edited by picking Yes or No; filtered as a pick with Is and Is not; sorted Yes before No, empty answers last; Not found and Not applicable as for every type | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "**Answer types:** Free text, Single select, Multi-select, Yes / No, Date, Number and Currency." · pm:request-2026-12-02-review-tables-new-design.md "Yes / No is added; this reverses the earlier" · pm:request-2026-12-02-review-tables-new-design.md "It shows as a Yes or No chip, is edited by picking, is filtered with Is / Is not, sorts Yes before No with empty answers last, and can still be Not found or Not applicable." |
| kind.legal-review-answer-type.date | `date` | Date — holds one date, written 30 Jun 2027 (D Mon YYYY); edited with the native date picker or as typed text; filtered as a date; sorted as dates | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "One date, written" · pm:request-2026-11-30-review-tables.md "The native date picker, or typed text (17.4)" · pm:request-2026-11-30-review-tables.md "Date → date" · pm:request-2026-11-30-review-tables.md "Dates compare as dates" |
| kind.legal-review-answer-type.number | `number` | Number — holds a number with its unit (60 days, 3 years, 12); edited as typed text; filtered as a number, periods in days; sorted as amounts, periods in days | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "A number with its unit" · pm:request-2026-11-30-review-tables.md "Number and Currency → number" · pm:request-2026-11-30-review-tables.md "Number as amounts (periods in days)" |
| kind.legal-review-answer-type.currency | `currency` | Currency — holds an amount and its currency (USD 2,000,000), or a rule in words when the document gives one (12 months of fees); edited as typed text; filtered with the Currency conditions, within one currency; sorted as amounts within one currency, rules in words after amounts | planned | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "An amount and its currency" · pm:request-2026-11-30-review-tables.md "or a rule in words when the document gives one" · pm:request-2026-11-30-review-tables.md "Currency as amounts within one currency, with rules in words after amounts" |
| kind.legal-review-answer-type.clause-text | `clause-text` | Clause text (removed: no longer a type; dec.2026-12-02.seven-answer-types-with-yes-no) — held the clause's own words, as written | removed | n/a: a type calls nothing; it is set when a column is made and changed by legal-review-column.edit | n/a: a value on the column; it stores no id | no | n/a: a type is not a trigger | pm:request-2026-11-30-review-tables.md "The clause's own words, as written" · pm:request-2026-11-30-review-tables.md "D1 Types: Free text, Date, Number, Currency, Pick list (one), Pick list (many), Clause text." · pm:request-2026-12-02-review-tables-new-design.md "Clause text goes." |

## 3. Open questions
The request names the seven types. How six of them are edited, filtered and sorted comes from the 30 Nov
request; a sort groups amounts in several currencies by currency, never converting them
(legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares). Yes / No is new; the PM settled how it behaves in round 2:

```question
id: q.legal-review-answer-type-yes-no-details
blocks: [kind.legal-review-answer-type.yes-no, conv.review-reading.r.how-a-yes-no-answer-is-written]
ask: Yes / No is a new answer type (request 2 Dec 2026, item 15). How is its answer shown, edited, filtered and sorted, and can Clavia leave it Not found or Not applicable?
options: [shown as a Yes or No chip; edited by picking Yes or No; filtered with Is and Is not, as a Single select with the two options Yes and No; sorted Yes before No, empty answers last; Not found and Not applicable stay as for every type | shown as plain Yes or No words, edited as text, filtered and sorted as Free text | as a Single select with the fixed options Yes and No, whose colours the person may change]
recommended: shown as a Yes or No chip; edited by picking Yes or No; filtered with Is and Is not, as a Single select with the two options Yes and No; sorted Yes before No, empty answers last; Not found and Not applicable stay as for every type
default_if_no_answer: shown as a Yes or No chip; edited by picking Yes or No; filtered with Is and Is not, as a Single select with the two options Yes and No; sorted Yes before No, empty answers last; Not found and Not applicable stay as for every type
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "It shows as a Yes or No chip, is edited by picking, is filtered with Is / Is not, sorts Yes before No with empty answers last, and can still be Not found or Not applicable.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option (the PM had no preference), carried into kind.legal-review-answer-type.yes-no, conv.review-reading.r.how-a-yes-no-answer-is-written, legal-review-view.filter and legal-review-view.sort
```

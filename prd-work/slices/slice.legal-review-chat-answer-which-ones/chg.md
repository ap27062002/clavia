---
id: chg.2026-12-03.lb-1854-answer-which-ones
kind: change
title: A which ones question is answered from the cells, and the documents that match are listed or filtered
slice: slice.legal-review-chat-answer-which-ones
status: open
---

# A which ones question is answered from the cells, and the documents that match are listed or filtered

## 1. Why
Atlas LB-1854 (parent LB-1855) builds the which ones answer in a review table's chat on the merged LB-1986
list and LB-1989 chat column. The book already names every rule of it, its screen text and its two answers
(legal-review-chat.answer-which-ones, decided by dec.2026-10-27.pm-is-the-reference and
dec.2026-12-02.seven-answer-types-with-yes-no), and the app has none of it: the chat answers from a fixed
sample answer and nothing counts the cells. So this is a code error: the book's rows keep their text and the
code follows them (d.01 to d.10). The worked examples the ticket asks for are already on the page
(legal-review-chat.answer-which-ones.x.four-with-30-days and its six siblings, each `proof: none`), so no book
page changes here. The sample store standing in for the backend is a fact of the build and has no book row
(d.09). No stored field, automation or object changes: the Review Tables backend is hard coded in the app
(the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: 5 or fewer matches are listed in the chat and more ask first with the card; why: d.01, d.09, t.01 |
| legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: These N: with a chip per document carrying its value; why: d.02, t.02 |
| legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: the count, then the card List them here, or filter the table? with Filter the table recommended and Undo; why: d.03, d.04, d.10, t.03, t.04, t.11 |
| legal-review-chat.answer-which-ones.r.none-none-documents-column-value | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: None of the M documents has a <Column> that is <value>; why: t.01 |
| legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: amounts compared as numbers in one currency, words answers and another currency left out and said; why: d.05, t.05 |
| legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: Single select, Multi-select and Yes / No counted by option, the option asked about first; why: d.06, t.06 |
| legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: N of the M documents have an answer for a column, the rest counted as not mentioning it; why: d.07, t.07 |
| legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | changed | part-10-review-tables/legal-review-chat/answer-which-ones.md | target text kept; the code must follow it: up to 3 most common answers with counts, the Not found count and and N others, for example:; why: d.08, t.08 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-1854-answer-which-ones
why: a which ones question is answered from the cells, and the documents that match are listed or filtered, as the book's own rules already say
decisions: []
added: []
changed: [legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed, legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips, legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter, legal-review-chat.answer-which-ones.r.none-none-documents-column-value, legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days, legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option, legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer, legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across]
removed: []
```

### part-10-review-tables/legal-review-chat/answer-which-ones.md, 2. Rules

#### legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed · Five or fewer are listed in the chat; more ask first
**When** a which ones answer matches documents, **the system shall** list them in the chat when they are 5 or fewer (legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips), and ask with the card List them here, or filter the table? when they are more (legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter).

#### legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips · Five or fewer: These N, as chips with their values
**When** 5 or fewer documents match, **the system shall** reply with legal-review-chat.answer-which-ones.t.these-n, each document a chip with its value.

#### legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter · More than five: the count, then List them or Filter the table
**When** more than 5 documents match, **the system shall** say legal-review-chat.answer-which-ones.t.column-is-value-for-n-of-m, then ask with the card List them here, or filter the table? (kind.review-table-card.list-them-or-filter), Filter the table recommended; List them gives legal-review-chat.answer-which-ones.t.these-n-numbered, up to 50 matches numbered with their values, then and N more in the table with Filter the table; Filter the table filters the asker's view to them (legal-review-view.change-from-chat) and says legal-review-chat.answer-which-ones.t.filtered-to-n, with Undo.

#### legal-review-chat.answer-which-ones.r.none-none-documents-column-value · None match: said with the column and the value
**When** no document matches, **the system shall** reply with legal-review-chat.answer-which-ones.t.none-of-the, naming the column and the value asked for.

#### legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days · Amounts are compared as numbers, and words that cannot be compared are said
**When** the question compares amounts ("a cap over $1m", "more than 60 days' notice", "at least 12 months"), **the system shall** compare the answers as numbers in the same currency or unit, and say legal-review-chat.answer-which-ones.t.left-out-in-words for the answers given as a rule in words, with chips to them; amounts in another currency are never converted: they are left out and said in the same way.

#### legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option · Single select, Multi-select and Yes / No are counted by option
**When** the question is about a Single select, Multi-select or Yes / No column, **the system shall** count the answers by option (Yes and No for a Yes / No column), the option asked about first (legal-review-chat.answer-which-ones.t.counted-by-option).

#### legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer · Presence: how many have an answer, and how many do not mention it
**When** the question asks which documents have a clause at all ("which have a non-solicit clause"), **the system shall** reply with legal-review-chat.answer-which-ones.t.presence, the documents with an answer as chips, and the rest counted as not mentioning it.

#### legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across · A column's answers across the table: up to 3 common answers, then the rest
**When** the question asks what a column's answers are across the table ("what are the notice periods?"), **the system shall** reply with legal-review-chat.answer-which-ones.t.column-across: up to 3 most common answers with their counts, the count Not found, and, when there are other answers, and N others, for example: with 5 chips.

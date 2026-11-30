---
id: book.answer-legal-review-column-add-first-columns
kind: generated
title: What happens when someone does this: Add a new table's first columns, from the request or the question card
status: generated
---

# What happens when: Add a new table's first columns, from the request or the question card

Action `legal-review-column.add-first-columns`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/add-first-columns.md](../part-10-review-tables/legal-review-column/add-first-columns.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Make a review table from documents sent in the chat; the action Search the Repository and put what is found in a review table; the action Start a review table from one or more templates.
- **Where the code starts it:** `screen.question-card.option`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Removed on 2026-11-30 (chg.2026-11-30.split-add-first-columns). It held 16 main rules, and one ticket may
reach at most 10 (check R39). It is split along the two scope rows of feat.review-table-start, which are also
its triggers: the three table starts run the first page when the request says what to find, and the second when
it does not, where each pick on the question card (screen.question-card.option) starts it again. Every rule,
example, case row, ripple row, part-way row, screen text row and question moved to one of these, under the new
action's id:

- legal-review-column.add-first-columns-from-the-request: When the request says what to find (feat.review-table-start.scope.first-columns).
- legal-review-column.add-first-columns-from-the-card: When it does not, and Which suggestions (feat.review-table-start.scope.first-columns-card).

What the page said before it was split:

A new table's rows are made from the documents (legal-review-table.start-from-sent-documents,
legal-review-table.start-from-a-search, legal-review-table.start-from-a-template). Then Clavia gives it
its first columns. **When the request says what to find** (topics, or a question), Clavia adds those
columns and reads them at once, with no card and no preview. **When it does not**, the table opens with
rows and no columns, and Clavia always asks with the existing question card of part 1
(conv.review-table-chat.r.every-choice-uses-the-existing-question-card): "What should I look for in these
documents?", with 1 to 3 suggested columns, Something else and Skip, again and again until Skip or 3
added in a row. Which columns a topic or question needs is kinds-review-column-topic; a column the table
already has is used, never added twice. After a template, its columns come first
(legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first). Clavia makes these
columns, so each is kept as made by Clavia. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/add-first-columns.md](../part-10-review-tables/legal-review-column/add-first-columns.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

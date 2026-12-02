---
id: book.answer-legal-review-table-start-from-a-search
kind: generated
title: What happens when someone does this: Search the Repository and put what is found in a review table
status: generated
---

# What happens when: Search the Repository and put what is found in a review table

Action `legal-review-table.start-from-a-search`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/start-from-a-search.md](../part-10-review-tables/legal-review-table/start-from-a-search.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Send from the Create page, which opens a new chat for the table.
- **Where the code starts it:** `screen.question-card.option`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Removed on 2026-11-30 (chg.2026-11-30.split-start-from-a-search). It held 15 main rules, and one ticket may reach at
most 10 (check R39). It is split along its two triggers: the send of words with no documents attached
(legal-review-chat.send-from-the-create-page), which runs the search and its reply, and the question card's option
(screen.question-card.option), which runs the card's answers and makes the table. Every rule, example, case row,
ripple row, part-way row, screen text row and question moved to one of these, under the new action's id:

- legal-review-table.search-for-documents: how the words are read as a search, the search over signed documents, the chat's name, the reply I found N…, nothing found, and over 10,000 found; started by legal-review-chat.send-from-the-create-page.
- legal-review-table.start-from-found-documents: the question card Put these documents in a review table? (kind.review-table-card.put-these-documents-in-a-review-table), Use these documents and Choose other documents, the table made, and a named SharePoint or Google Drive folder; started from screen.question-card.option.

What the page said before it was split:

A Legal person asks Clavia for documents across the Repository in words, with no documents attached: on
Home ("Which supplier contracts renew in the next 90 days?"), in a chat, or from the Create page's Start
in chat with words only. Clavia reads the words as a search (a type, counterparties, a date window,
clause topics), searches the Repository, which holds signed documents only, says what it found, and asks
on the question card whether to put them in a review table. On Use these documents it makes the table
with the found documents as rows, as a table made from documents sent is made
(legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens). A named
SharePoint or Google Drive folder is opened and its matching files kept. A Non-legal person is never
asked and never given a table (legal-review-chat.answer-a-non-legal-person). Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/start-from-a-search.md](../part-10-review-tables/legal-review-table/start-from-a-search.md))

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


See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

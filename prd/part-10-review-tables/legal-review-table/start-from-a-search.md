---
id: legal-review-table.start-from-a-search
kind: action
thing: legal-review-table
verb: create
title: Search the Repository and put what is found in a review table
feature: feat.review-table-start.scope.search-the-repository
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.question-card.option]
started_by: [legal-review-chat.send-from-the-create-page]
touches: [legal-review-table.l.chat]
writes_fields: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.created-on, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: removed
old_ids: []
---

# Search the Repository and put what is found in a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-start-from-a-search.md](../../answers/legal-review-table-start-from-a-search.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its row moved to legal-review-table.start-from-found-documents.

## 5. People part way through
None: the page is removed. Its row moved to legal-review-table.start-from-found-documents.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None: its questions moved to legal-review-table.search-for-documents and legal-review-table.start-from-found-documents.

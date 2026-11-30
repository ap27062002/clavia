---
id: feat.review-table-start
kind: feature
title: Start a review table
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.clavia]
load: [q.feat-review-table-start-load-and-cost]
cost: [q.feat-review-table-start-load-and-cost]
---

# Start a review table

## 1. Job
When I have a question to ask of many contracts, I want to say what I need, on Home or on the Create page, from documents I send, a Repository search or a team template, and have Clavia make the table, name it and add the first columns, so I start from answers and not from an empty grid.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-start.scope.create-page | in | the Create page each way of New Review Table ends on: a back link, Clavia's quill, Create New Review Table, an ask box with chips (one per template, N documents from the Repository, and documents added), its + menu (Upload files, Repository, SharePoint, Google Drive) and drag onto the box, Send on once there is text or a chip; anything typed is kept as a draft for that person until sent or cleared | one place to start a table, however it was begun | pm:request-2026-11-30-review-tables.md "Each way of New Review Table (section 5) ends on the **Create** page" · pm:request-2026-11-30-review-tables.md "Anything typed is kept as a draft for that person until sent or cleared." |
| feat.review-table-start.scope.send | in | Send opens a new chat with the person's words as its first message; with chips only, the words are made for them; with documents Clavia makes and names the table and opens it beside the chat; with words only Clavia finds the documents in the Repository and asks first | the chat is where the table is built (dec.2026-11-30.review-table-chat-lives-in-part-10) | pm:request-2026-11-30-review-tables.md "Send opens a **new chat** with the person's words as the first message." |
| feat.review-table-start.scope.from-the-create-page | in | each of the three ways ends in a chat: Start in chat as documents sent or a search, Start from a template with the templates' columns first and the request's own topics after them, Start from the Repository with the chosen documents as rows; a template named in the words is used the same way | the three ways meet in one flow | pm:request-2026-11-30-review-tables.md "Send opens a new chat (A9.2):" · pm:request-2026-11-30-review-tables.md "A template named in the words (" |
| feat.review-table-start.scope.home-messages | in | a message on Home is typo-fixed, then tested in the twelve kinds of B2.1, in order, beside Home's own chat jobs: a greeting, an open ask, thanks, ok, a question about one document, a summary or comparison, a draft, a company with no documents, a search across documents, a review with nothing to search, documents sent, anything else; the can't-help line only when nothing else fits (dec.2026-11-30.home-adds-the-review-table-paths) | Home adds the review-table paths and keeps its other jobs | pm:request-2026-11-30-review-tables.md "Every message is typo-fixed first. Then, in this order:" · pm:request-2026-11-30-review-tables.md "Add, don't replace (Recommended)" |
| feat.review-table-start.scope.search-the-repository | in | how a search is read (document type, counterparty, date window, clause topics kept as what to find, signed only, a named SharePoint or Google Drive folder, the chat's name); the reply I found N…; the question card Put these documents in a review table?, with Use these documents (Recommended) and Choose other documents; nothing found; over 10,000 found | a search is the usual way to gather documents | pm:request-2026-11-30-review-tables.md "Then, for a Legal person, the question card (B4) asks:" · pm:request-2026-11-30-review-tables.md "Every topic in the request is kept." |
| feat.review-table-start.scope.non-legal | in | a Non-legal person is never offered, shown or built a review table; asked to compare or analyse documents, Clavia answers in the chat itself, and says review tables are for the Legal team only when asked | review tables are for the Legal team only (dec.2026-11-30.review-table-roles) | pm:request-2026-11-30-review-tables.md "Clavia never offers a review table, never shows the card of B2.3 and never builds a table for them." |
| feat.review-table-start.scope.home-answers | in | one-document and one-counterparty questions, summaries and compares on Home are answered in the chat from the documents, each with its clause, and no table; a counterparty named but not found is said | a question about one contract needs no table | pm:request-2026-11-30-review-tables.md "Read from the document; no column, no table." · pm:request-2026-11-30-review-tables.md "never dropped silently. (Fixes the prototype.)" |
| feat.review-table-start.scope.documents-sent | in | documents sent from the ask box's + or dragged onto it show as cards; sent on Home they make a table at once, in a new chat; in a chat that already has a table, the card Add these to <table>, or start a new table?; words sent with them are read as what to find when they ask something; Home's box takes any type, and only PDF, DOC and DOCX become rows (dec.2026-11-30.only-pdf-doc-and-docx-become-rows) | sending documents is the shortest way in | pm:request-2026-11-30-review-tables.md "The table is made at once (B2.7)" · pm:request-2026-11-30-review-tables.md "Rows only (Recommended)" |
| feat.review-table-start.scope.making-the-table | in | Thoughts say the documents read and one row per document; the table opens beside the chat with the navigation as it was; the chat shows the table card; the person who asked owns the table | a table is made the same way whichever start it came from | pm:request-2026-11-30-review-tables.md "The person who asked owns it." |
| feat.review-table-start.scope.naming | in | the table is named, in order, from the chat's search name, one counterparty, one type, else the request; a chat with no name takes the table's name; a name the person already has gets a number | a table is found again by its name | pm:request-2026-11-30-review-tables.md "A chat with no name takes the table's name." |
| feat.review-table-start.scope.other-chat-jobs | in | the Chat part's renewal calendar and issues list stay their own jobs: Clavia never turns either into a review table, and a review table never replaces them | Home keeps its other jobs (dec.2026-11-30.home-adds-the-review-table-paths) | pm:request-2026-11-30-review-tables.md "Clavia never turns either into a review table, and a review table never replaces them." |
| feat.review-table-start.scope.first-columns | in | when the request names what to find, Clavia adds those columns and reads them at once, with Undo, then answers a question from the new answers; a topic or question gets its columns from the eighteen rows of B3.3, a column the table already has being used | the person asked for these answers | pm:request-2026-11-30-review-tables.md "Clavia **adds those columns and reads them at once**." |
| feat.review-table-start.scope.first-columns-card | in | when the request does not say exactly what to find, the table opens with rows and no columns and Clavia asks with the question card What should I look for in these documents?, 1 to 3 suggested columns, Something else and Skip, again after each pick until Skip or 3 in a row | Clavia never guesses columns nobody asked for | pm:request-2026-11-30-review-tables.md "the table opens with **rows and no columns**, and Clavia **always** asks with the **question card** (B4):" |
| feat.review-table-start.scope.review-a-vault | out | Review a Vault as a way to start, a table made from a whole vault and watching it | later: section 31 of the request, once the Vault exists (dec.2026-11-30.vault-reads-as-the-repository) | pm:request-2026-11-30-review-tables.md "as a way to start, a table made from a whole vault and watching it" · pm:request-2026-11-30-review-tables.md "is the planned Vault feature and is not in this version, 31.)" |
| feat.review-table-start.scope.review-in-a-table-from-the-repository-list | out | Review in a table from the Repository list: documents ticked there start a new table | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "from the Repository list (documents ticked there start a new table)." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-start.step.start-in-chat | pick Start in chat in New Review Table's menu | screen.review-tables-list.new-start-in-chat | n/a: it opens the Create page |
| feat.review-table-start.step.start-from-a-template | pick Start from a template and tick templates | screen.review-tables-list.new-start-from-a-template | n/a: it opens the template picker |
| feat.review-table-start.step.start-from-the-repository | pick Start from the Repository and tick documents | screen.review-tables-list.new-start-from-the-repository | n/a: it opens the Repository picker |
| feat.review-table-start.step.send-from-the-create-page | send the Create page's words and chips | screen.review-create-page.send | legal-review-chat.send-from-the-create-page |
| feat.review-table-start.step.send-documents | send documents on Home, with or without words | screen.composer.send | legal-review-table.start-from-sent-documents |
| feat.review-table-start.step.search | ask on Home for documents across the Repository | screen.composer.send | legal-review-chat.ask-for-documents |
| feat.review-table-start.step.use-these-documents | answer Use these documents on the card | screen.question-card.option | legal-review-table.start-from-found-documents |
| feat.review-table-start.step.pick-a-first-column | pick a suggested column on What should I look for in these documents? | screen.question-card.option | legal-review-column.add-first-columns-from-the-card |
| feat.review-table-start.step.ask-one-document | ask on Home about one counterparty's agreement | screen.composer.send | legal-review-chat.answer-on-home |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-start.work.first-reading | the first columns are read for every document of the new table | actor.clavia | legal-review-answer.read |
| feat.review-table-start.work.a-non-legal-ask | a Non-legal person's ask to compare documents is answered in the chat, with no table | actor.clavia | legal-review-chat.answer-a-non-legal-person |

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-documents-limit | a search that finds more than a table can hold is refused with the limit, and no card |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-start-load-and-cost
blocks: [feat.review-table-start]
ask: How many tables are started at once, how many starts a day, and what may one start cost? A start is a model call that reads the ask, searches the Repository or reads the documents sent, makes the table and its first columns; reading those columns is the reading feature's cost (q.feat-review-table-reading-load-and-cost). The request gives no number.
options: [10 starts at once, 100 starts a day, a start under 10 cents before its reading; 50 starts at once, 500 starts a day, a start under 25 cents before its reading]
recommended: 10 starts at once, 100 starts a day, a start under 10 cents before its reading
default_if_no_answer: 10 starts at once, 100 starts a day, a start under 10 cents before its reading
door: two-way
level: main
who: [engineering]
status: open
```

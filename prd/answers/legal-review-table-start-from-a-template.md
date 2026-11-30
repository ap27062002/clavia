---
id: book.answer-legal-review-table-start-from-a-template
kind: generated
title: What happens when someone does this: Start a review table from one or more templates
status: generated
---

# What happens when: Start a review table from one or more templates

Action `legal-review-table.start-from-a-template`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/start-from-a-template.md](../part-10-review-tables/legal-review-table/start-from-a-template.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send, on once there is text or a chip" on Create New Review Table page (ours: the ask box's corner); the action Send from the Create page, which opens a new chat for the table.
- **Where the code starts it:** `screen.review-create-page.send`.
- **Its own rules:** 4 (3 decided, 1 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-table.l.chat → keep; legal-review-table.l.templates-used → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal person picks one or more review-table templates in "Review table templates" (New Review Table ›
Start from a template), or names one in their words ("use my NDA renewal template"). Each chosen
template is a chip on the Create page; Send opens a new chat (legal-review-chat.send-from-the-create-page)
and Clavia makes the table: the templates' columns and instructions first, read for every document
(legal-review-column.add-from-templates), then the request's own topics without repeating a column
(legal-review-column.add-first-columns-from-the-request). With no documents yet, Clavia asks for them first. The table is
made, owned and opened as any start makes it
(legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens). Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/start-from-a-template.md](../part-10-review-tables/legal-review-table/start-from-a-template.md))

## 2. Rules it follows

#### legal-review-table.start-from-a-template.r.each-chosen-template-becomes-a-chip · Each chosen template is a chip, and Send uses their columns
**When** a person presses Use N templates in "Review table templates", **the system shall** open the Create page with one chip per chosen template, and Send shall make the table with every chosen template's columns.
- Status: decided.
- Example legal-review-table.start-from-a-template.x.nda-renewals-and-dpas: Given Grace has two templates: "NDA renewals" (Renewal date, Notice period, Governing law, and one instruction) and "DPA basics" (Governing law, Sub-processors). When she ticks both, presses Use 2 templates, adds 6 NDAs from the Repository on the Create page and presses Send. Then the Create page showed a chip for each template and "6 documents from the Repository"; the table has 6 rows and the columns Renewal date, Notice period, Governing law and Sub-processors, Governing law only once, all being read; the template's instruction is the table's instruction 1; read back: Grace opens Add template in the table; both templates show "Added" and can't be ticked.

#### legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first · The templates' columns come first, then the request's own
**When** a table is made from a start that names templates, **the system shall** add the templates' columns and instructions first and read them for every document (legal-review-column.add-from-templates), record the templates as used (legal-review-table.f.templates-used), then add the request's own topics after them without repeating a column that is already there (legal-review-column.add-first-columns-from-the-request); the table is owned, Active and restricted as any start makes it (legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens).
- Status: decided.
- Example legal-review-table.start-from-a-template.x.nda-renewals-and-dpas: Given Grace has two templates: "NDA renewals" (Renewal date, Notice period, Governing law, and one instruction) and "DPA basics" (Governing law, Sub-processors). When she ticks both, presses Use 2 templates, adds 6 NDAs from the Repository on the Create page and presses Send. Then the Create page showed a chip for each template and "6 documents from the Repository"; the table has 6 rows and the columns Renewal date, Notice period, Governing law and Sub-processors, Governing law only once, all being read; the template's instruction is the table's instruction 1; read back: Grace opens Add template in the table; both templates show "Added" and can't be ticked.
- Example legal-review-table.start-from-a-template.x.template-and-its-own-topic: Given Grace chooses "NDA renewals" and attaches 4 NDAs. When she sends "and the liability cap and the notice period". Then the table's columns are Renewal date, Notice period and Governing law from the template, then Liability cap; no second Notice period column is added; read back: Grace reopens the table from the list; it has those 4 columns in that order.

#### legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them · With no documents yet, Clavia asks for them
**When** a start from a template is sent with no documents, **the system shall** ask for them (legal-review-table.start-from-a-template.t.which-documents-should-i-use) and carry the chosen templates on to the next documents sent in the chat.
- Status: unknown; open: q.legal-review-table-template-start-with-no-documents.
- Example legal-review-table.start-from-a-template.x.no-documents-yet: Given Grace chooses "NDA renewals" and presses Send with no documents and no words. When the new chat opens with "Set up a review table from the NDA renewals template.". Then Clavia says "Which documents should I use? Add them from the Repository, your computer, SharePoint or Google Drive."; she then uploads 3 NDAs and sends them: the table is made with the template's columns and 3 rows; read back: Grace opens Review Tables; the new table lists Documents 3.

#### legal-review-table.start-from-a-template.r.template-named-words-use-my-nda · A template named in a new request is used as a chosen one
**When** the words of a new request on Home or the Create page name one of the person's templates, **the system shall** use it as if it had been chosen in the picker (legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first).
- Status: decided.
- Uses the test [legal-review-template.c.may-see](../part-10-review-tables/legal-review-template/00-about.md) (may see this template): the person is on the Legal side, and they own it (legal-review-template.f.owner) or it is available to all Legal (legal-review-template.f.all-legal)
- Example legal-review-table.start-from-a-template.x.named-on-home: Given Grace owns the template "NDA renewals" and is on Home. When she attaches 5 NDAs and sends "use my NDA renewal template on these". Then the table is made with the template's columns first, as if she had picked it; read back: Grace reopens the table from the list; its first columns are the template's.

## 3. What happens to linked things

### Links this action changes

- **legal-review-table.l.chat** (legal-review-table → legal-review-chat): **keep**. The new chat Send opens holds the table and shows its card.
  - Rule [legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first](../part-10-review-tables/legal-review-table/start-from-a-template.md) · The templates' columns come first, then the request's own (its words are above).
- **legal-review-table.l.templates-used** (legal-review-table → legal-review-template): **keep**. Each template used is unchanged; the table records it, so Add template shows it as Added in this table.
  - Rule [legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first](../part-10-review-tables/legal-review-table/start-from-a-template.md) · The templates' columns come first, then the request's own (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A new table has no assigned rows, and a template carries no assignments.

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-table-start-stops-part-way](../part-10-review-tables/legal-review-table/start-from-sent-documents.md). Open question: Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left?
- **copy**: n/a, a template's columns are copied into the table by legal-review-column.add-from-templates; the template itself is never copied.
- **deleted-link**: n/a, a review-table template can't be deleted in this version, so a chipped template is still there at Send.
- **empty-input**: [legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them](../part-10-review-tables/legal-review-table/start-from-a-template.md) · With no documents yet, Clavia asks for them (unknown; open: q.legal-review-table-template-start-with-no-documents).
- **lands-where**: [legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first](../part-10-review-tables/legal-review-table/start-from-a-template.md) · The templates' columns come first, then the request's own (decided).
- **lost-answer**: [q.legal-review-table-start-answer-lost](../part-10-review-tables/legal-review-table/start-from-sent-documents.md). Open question: The answer to a start is lost (a timeout, a 502 or 504) while the table may still be made. What does the chat show, and how long does it look again?
- **outside**: n/a, nothing is sent out of the app.
- **part-done**: [q.legal-review-table-start-stops-part-way](../part-10-review-tables/legal-review-table/start-from-sent-documents.md). Open question: Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left?
- **read-cap**: n/a, it reads only the templates chipped or named, one by one; the picker's list is legal-review-template.r.the-picker-rows.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the table is made at once; no date or timer changes what it does.
- **too-many-columns**: [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- **who-may**: [legal-review-table.r.for-the-legal-team-only](../part-10-review-tables/legal-review-table/00-about.md) · Review tables are for the Legal team only (decided).

## 8. Where the screen says something else

- screen.composer.send shows: Which documents should I use? Add them from the Repository, your computer, SharePoint or Google Drive.. What really happens: the chosen templates wait in the chat; the next documents sent, from the ask box's + (screen.composer.add), make the table with the templates' columns (rule [legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them](../part-10-review-tables/legal-review-table/start-from-a-template.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-template.r.the-picker-rows](../part-10-review-tables/legal-review-template/00-about.md) · The picker's rows: search, tick, name, count and chevron (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-table.r.for-the-legal-team-only](../part-10-review-tables/legal-review-table/00-about.md) · Review tables are for the Legal team only (decided).

## 10. Open questions on the way

- [q.legal-review-table-start-answer-lost](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, open): The answer to a start is lost (a timeout, a 502 or 504) while the table may still be made. What does the chat show, and how long does it look again? If no answer: Clavia keeps working in Thoughts and looks again for up to 30 seconds; a table that lands shows its card, and only then does it say it couldn't set up the table, with Try again.
- [q.legal-review-table-start-stops-part-way](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, open): Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left? If no answer: the table stays with what was added, and Clavia says what failed and offers to try that step again.
- [q.legal-review-table-template-start-with-no-documents](../part-10-review-tables/legal-review-table/start-from-a-template.md) (two-way door, open): A start from a template is sent with no documents. Is the table made at once with the templates' columns and no rows, or only once documents are sent? If no answer: only once documents are sent: Clavia asks for them, and the next documents sent make the table with the templates' columns.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

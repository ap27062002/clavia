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
- **Started from:** "Send, on once there is text or a chip" on New review table page (the Create page) (ours: the ask box's corner); the action Send from the Create page, which opens a new chat for the table.
- **Where the code starts it:** `screen.review-create-page.send`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-table.l.chat → keep; legal-review-table.l.templates-used → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal person picks a review-table template's fields in "Review table templates" (New review table ›
Start from a template), field by field (dec.2026-12-02.templates-are-picked-field-by-field), or names a
template in their words ("use my NDA renewal template"). The picker shows the templates on the left and the
open template's fields on the right, each with its answer type and a tick box, with Select all and N of M fields
selected; its button says Add columns. The template, with the fields picked, is a chip on the Create page, titled
New review table; Send opens a new chat (legal-review-chat.send-from-the-create-page)
and Clavia makes the table: the picked fields first, as columns (a template holds no instructions, dec.2026-11-30.a-review-template-holds-only-its-columns), read for every document
(legal-review-column.add-from-templates), then the request's own topics without repeating a column
(legal-review-column.add-first-columns-from-the-request). With no documents yet, Clavia asks for them first. The table is
made, owned and opened as any start makes it
(legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens). Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/start-from-a-template.md](../part-10-review-tables/legal-review-table/start-from-a-template.md))

## 2. Rules it follows

#### legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip · The template's picked fields become a chip, and Send adds them as columns
**When** a person ticks fields of a template in "Review table templates" (each field with its answer type, Select all ticking every field of the open template, and N of M fields selected counting the ticks) and presses Add columns, **the system shall** open the Create page with the template as a chip holding the fields picked, and Send shall make the table with those fields as its first columns; Add columns is off while no field is ticked.
- Status: decided.
- Example legal-review-table.start-from-a-template.x.nda-renewals-and-dpas: Given Grace has the template "NDA renewals" with the fields Renewal date (Date), Notice period (Free text) and Governing law (Single select). When she opens NDA renewals in the picker, ticks Renewal date and Notice period, reads 2 of 3 fields selected, presses Add columns, adds 6 NDAs from the Repository on the Create page and presses Send. Then the Create page showed the chip NDA renewals and "6 documents from the Repository"; the table has 6 rows and the columns Renewal date and Notice period, both being read; no Governing law; the table has no instruction: the template holds none; read back: Grace opens Add columns › From a template in the table; Renewal date and Notice period say Already in the table, and Governing law can still be ticked.

#### legal-review-table.start-from-a-template.r.fields-of-several-templates · Fields picked from more than one template
**When** a person ticks fields of one template, opens another on the left and ticks fields there too, **the system shall** keep the ticks of each template, count N of M for the open template only, and on Add columns put every ticked field on the Create page, template by template, in the order the templates were ticked.
- Status: decided.
- Example legal-review-table.start-from-a-template.x.fields-of-two-templates: Given Grace has "NDA renewals" (Renewal date, Notice period, Governing law) and "DPA basics" (Governing law, Sub-processors). When she ticks Renewal date in NDA renewals, opens DPA basics, ticks Sub-processors and presses Add columns. Then the chips hold the ticked fields of both templates, template by template; read back: Grace sends the Create page with 3 NDAs; the new table's first columns are the fields the chips held.

#### legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first · The templates' columns come first, then the request's own
**When** a table is made from a start that names templates, **the system shall** add the templates' picked fields first, as columns, and no instructions (a template holds none), and read them for every document (legal-review-column.add-from-templates), record the templates as used (legal-review-table.f.templates-used), then add the request's own topics after them without repeating a column that is already there (legal-review-column.add-first-columns-from-the-request); the table is owned, Active and restricted as any start makes it (legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens).
- Status: decided.
- Example legal-review-table.start-from-a-template.x.nda-renewals-and-dpas: Given Grace has the template "NDA renewals" with the fields Renewal date (Date), Notice period (Free text) and Governing law (Single select). When she opens NDA renewals in the picker, ticks Renewal date and Notice period, reads 2 of 3 fields selected, presses Add columns, adds 6 NDAs from the Repository on the Create page and presses Send. Then the Create page showed the chip NDA renewals and "6 documents from the Repository"; the table has 6 rows and the columns Renewal date and Notice period, both being read; no Governing law; the table has no instruction: the template holds none; read back: Grace opens Add columns › From a template in the table; Renewal date and Notice period say Already in the table, and Governing law can still be ticked.
- Example legal-review-table.start-from-a-template.x.template-and-its-own-topic: Given Grace chooses "NDA renewals" and attaches 4 NDAs. When she sends "and the liability cap and the notice period". Then the table's columns are Renewal date, Notice period and Governing law from the template, then Liability cap; no second Notice period column is added; read back: Grace reopens the table from the list; it has those 4 columns in that order.

#### legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them · With no documents yet, Clavia asks for them
**When** a start from a template is sent with no documents, **the system shall** ask for them (legal-review-table.start-from-a-template.t.which-documents-should-i-use) and carry the chosen templates on to the next documents sent in the chat.
- Status: decided.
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
- **legal-review-table.l.templates-used** (legal-review-table → legal-review-template): **keep**. Each template used is unchanged; the table records it, so Add columns › From a template shows its fields as Already in the table here.
  - Rule [legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first](../part-10-review-tables/legal-review-table/start-from-a-template.md) · The templates' columns come first, then the request's own (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A new table has no assigned rows, and a template carries no assignments.

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- **copy**: n/a, a template's columns are copied into the table by legal-review-column.add-from-templates; the template itself is never copied.
- **deleted-link**: n/a, a review-table template can't be deleted in this version, so a chipped template is still there at Send.
- **empty-input**: [legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them](../part-10-review-tables/legal-review-table/start-from-a-template.md) · With no documents yet, Clavia asks for them (decided).
- **lands-where**: [legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first](../part-10-review-tables/legal-review-table/start-from-a-template.md) · The templates' columns come first, then the request's own (decided).
- **lost-answer**: [legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A lost answer keeps Clavia working, then one short error with Try again (decided).
- **outside**: n/a, nothing is sent out of the app.
- **part-done**: [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- **read-cap**: n/a, it reads only the templates chipped or named, one by one; the picker lists the first 50 (legal-review-template.r.the-picker-lists-the-first-50-newest-first).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the table is made at once; no date or timer changes what it does.
- **too-many-columns**: [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- **who-may**: [legal-review-table.r.for-the-legal-team-only](../part-10-review-tables/legal-review-table/00-about.md) · Review tables are for the Legal team only (decided).

## 8. Where the screen says something else

- screen.composer.send shows: Which documents should I use? Add them from the Repository, your computer, SharePoint or Google Drive.. What really happens: the chosen templates wait in the chat; the next documents sent, from the ask box's + (screen.composer.add), make the table with the templates' columns (rule [legal-review-table.start-from-a-template.r.with-no-documents-clavia-asks-for-them](../part-10-review-tables/legal-review-table/start-from-a-template.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- [legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A lost answer keeps Clavia working, then one short error with Try again (decided).
- [legal-review-template.r.the-picker-lists-the-first-50-newest-first](../part-10-review-tables/legal-review-template/00-about.md) · The picker lists the first 50 templates, newest first; search reaches the rest (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-table.r.for-the-legal-team-only](../part-10-review-tables/legal-review-table/00-about.md) · Review tables are for the Legal team only (decided).

## 10. Open questions on the way

- [q.legal-review-table-template-start-with-no-documents](../part-10-review-tables/legal-review-table/start-from-a-template.md) (two-way door, answered): A start from a template is sent with no documents. Is the table made at once with the templates' columns and no rows, or only once documents are sent? If no answer: only once documents are sent: Clavia asks for them, and the next documents sent make the table with the templates' columns.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

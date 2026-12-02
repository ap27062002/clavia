---
id: legal-review-table.start-from-sent-documents
kind: action
thing: legal-review-table
verb: create
title: Make a review table from documents sent in the chat
feature: feat.review-table-start.scope.documents-sent
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send]
started_by: [legal-review-chat.send-from-the-create-page]
touches: [legal-review-table.l.chat]
writes_fields: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.created-on, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-chat]
ours: no-code-yet
status: draft
old_ids: []
---

# Make a review table from documents sent in the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-start-from-sent-documents.md](../../answers/legal-review-table-start-from-sent-documents.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal person sends documents to Clavia: from Home's ask box, in a chat (and answers "Start a new
table" on the card when the chat already holds a table), or from the Create page's Start in chat or
Start from the Repository. Clavia makes a review table at once in that chat: the person who sent them
owns it, it is Active, and only PDF, DOC and DOCX files become its rows (legal-review-row.add-from-the-computer). It is
named (legal-review-table.r.clavia-names-the-table-in-this-order), any template's columns come first,
then the first columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card), and it opens beside the chat
(legal-review-chat.open-a-table). A Non-legal person is never offered or given a table
(conv.review-table-chat.r.never-for-a-non-legal-person). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.start-from-sent-documents.r.documents-show-as-cards-and-only-pdf-doc-docx · Documents sent show as cards, and only the three file types count
**When** a person adds documents to the ask box on Home or in a chat (from its + menu, Upload files, Repository, SharePoint or Google Drive, or by dragging them onto it), **the system shall** show each document as a card, up to 10 one by one and 11 or more as one card per source with a list, and shall count only the PDF, DOC and DOCX ones towards a review table (legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows).

```rule
id: legal-review-table.start-from-sent-documents.r.documents-show-as-cards-and-only-pdf-doc-docx
ears: event
uses: [chat-thread.attach-context]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.twelve-files-one-card]
sources:
  - pm:request-2026-11-30-review-tables.md "Documents are added from the ask box's + (Upload files, Repository, SharePoint, Google Drive) or dragged onto it, and show as cards (up to 10 one by one; 11 or more as one card per source with a list)."
```

The request's own line ends "Only PDF, DOC and DOCX are accepted"; the plan check of 30 Nov (Q3) keeps
Home taking any type, so the line is read as "only these become rows" (dec.2026-11-30.only-pdf-doc-and-docx-become-rows).
The Create page's box is not this rule's: it refuses other types before upload
(legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types).

#### legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows · Only PDF, DOC and DOCX become rows, and Clavia says how many it left out
**When** Clavia makes a table from documents sent in the chat, or adds documents sent in a chat to the table it holds (Add to <table>), **the system shall** make a row of each PDF, DOC and DOCX file only, leave every other file in the chat as it was sent, and say how many files it left out (legal-review-table.start-from-sent-documents.t.files-left-out); when no sent file is a PDF, DOC or DOCX, what happens is legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row.

```rule
id: legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows
ears: event
uses: [legal-review-row.f.file-kind]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-30.only-pdf-doc-and-docx-become-rows
questions: []
examples: [legal-review-table.start-from-sent-documents.x.a-png-is-left-out, legal-review-table.start-from-sent-documents.x.a-spreadsheet-sent-to-a-table]
sources:
  - pm:request-2026-11-30-review-tables.md "Home still takes any type; when Clavia makes a table only PDF, DOC and DOCX become rows and Clavia says how many files it left out"
```

The plan check's rows-only answer holds wherever sent files become rows, so it holds on Add to <table>
too (legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new).
The words of that line are the PM's (q.legal-review-table-files-left-out-words, answered). Home's box
itself still takes any type (dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling stands); the
Create page's + and the table's Add files refuse other types before upload
(legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else).

#### legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row · No file sent is a PDF, DOC or DOCX
**When** a Legal person sends files in a chat and none of them is a PDF, DOC or DOCX, **the system shall** make no table and add no row, keep the files in the chat as they were sent, say how many files it left out (legal-review-table.start-from-sent-documents.t.files-left-out), and ask for PDF, DOC or DOCX documents with the line of B2.1 row 10 (kind.review-home-message.review-with-no-documents).

```rule
id: legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row
ears: event
uses: [legal-review-row.f.file-kind]
cases: [empty-input, empty-files]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.only-images-sent]
sources:
  - pm:request-2026-11-30-review-tables.md "Home still takes any type; when Clavia makes a table only PDF, DOC and DOCX become rows and Clavia says how many files it left out"
  - pm:request-2026-11-30-review-tables.md "The table is made at once (B2.7); there is no"
  - pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)"
```

Group 14's answer settles it (q.legal-review-table-no-sent-file-can-be-a-row), the same as Home: B2.6 makes the table at once, but with no file that
can be a row no table is made, and Clavia asks for PDF, DOC or DOCX.

#### legal-review-table.start-from-sent-documents.r.sent-home-new-chat-named-words · Sent from Home: a new chat, and the table at once
**When** a Legal person sends documents from Home, **the system shall** open a new chat named from the words sent, cut short, or "New Review Table" when no words were sent, and make the table at once, with no card asking "Put these documents in a review table?" first; unless none of the files sent is a PDF, DOC or DOCX, which is legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row.

```rule
id: legal-review-table.start-from-sent-documents.r.sent-home-new-chat-named-words
ears: event
uses: [legal-review-table.f.chat]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.three-ndas-from-home, legal-review-table.start-from-sent-documents.x.no-words-sent]
sources:
  - pm:request-2026-11-30-review-tables.md "Sent from Home: a new chat, named from the words (cut short) or"
  - pm:request-2026-11-30-review-tables.md "The table is made at once (B2.7); there is no"
```

#### legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens · With documents in hand, Clavia makes the table and opens it
**When** Clavia has the documents for a new table, **the system shall** make the table in the chat it was asked in, owned by the person who asked, Active, with General access restricted and shared with nobody yet, name it (legal-review-table.r.clavia-names-the-table-in-this-order), make a row of each document (legal-review-row.add-from-the-computer), add any chosen template's columns first and then the first columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card), and open it beside the chat (legal-review-chat.open-a-table).

```rule
id: legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens
ears: event
uses: [legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.chat, legal-review-table.f.name, legal-review-table.f.created-on, legal-review-table.f.last-updated]
cases: [lands-where]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.three-ndas-from-home, legal-review-table.start-from-sent-documents.x.start-a-new-table-in-the-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "**With documents:** Clavia makes the table, names it (B2.8) and opens it beside the chat; templates' columns are added first, then the first columns of B3."
  - pm:request-2026-11-30-review-tables.md "The person who asked owns it."
  - pm:request-2026-11-30-review-tables.md "A new table is Active."
```

A new table's people list starts empty: the owner and every Legal Admin hold their roles without it
(legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin); General access starts at its
default, restricted (legal-review-table.f.general-access).

#### legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new · In a chat that holds a table, the card asks: add, or a new table
**When** documents are sent, or a new search is asked, in a chat that already holds a review table, unless none of the files sent is a PDF, DOC or DOCX (legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row), **the system shall** ask on the question card "Add these to <table>, or start a new table?" with Add to <table> (Recommended) and Start a new table; Add to <table> adds each PDF, DOC and DOCX sent as a row of the table open beside the chat (legal-review-row.add-from-the-computer), leaves every other file out as legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows says, and says legal-review-table.start-from-sent-documents.t.added-n-documents-to with N the number of rows it made, and Start a new table makes a new table in the same chat and opens it.

```rule
id: legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new
ears: event
uses: [legal-review-chat.f.tables, legal-review-chat.f.open-table, kind.review-table-card.add-these-or-start-a-new-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.add-to-supplier-renewals, legal-review-table.start-from-sent-documents.x.start-a-new-table-in-the-chat, legal-review-table.start-from-sent-documents.x.a-spreadsheet-sent-to-a-table]
sources:
  - pm:request-2026-11-30-review-tables.md "Sent in a chat that already has a table: the question card asks"
  - pm:request-2026-11-30-review-tables.md "Start a new table makes it in the same chat and opens it."
  - pm:request-2026-11-30-review-tables.md "a file already in the table is added again as its own row (A13.6)."
  - pm:request-2026-11-30-review-tables.md "Home still takes any type; when Clavia makes a table only PDF, DOC and DOCX become rows and Clavia says how many files it left out"
```

The description's count of the Added message (B2.6: N is the number sent) is replaced by the plan check's
rows-only answer (Q3, which wins over the description): N counts the PDF, DOC and DOCX files sent, each of which
becomes a row, and the rule quotes only B2.6's A13.6 half, which still holds. What a send does when no file can be a
row, beside a table as on Home, is legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row.

The card is part-1's question card (conv.review-table-chat.r.every-choice-uses-the-existing-question-card).
Adding to the table needs the person to hold legal-review-table.c.may-change-documents on it; a Review
person is told what they may change instead (conv.review-table-chat.r.a-review-person-acts-only-on-their-rows).

#### legal-review-table.start-from-sent-documents.r.words-sent-documents-read-find-ask · Words sent with documents say what to find only when they ask something
**When** words are sent with the documents, **the system shall** read them as what to find in the documents when they ask something (a question, a topic, "find the notice period"), and as nothing to find when they only hand the documents over ("review these", "put these in a table", "here are the contracts"), and the first columns then follow from what they ask (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card).

```rule
id: legal-review-table.start-from-sent-documents.r.words-sent-documents-read-find-ask
ears: event
uses: [legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.find-the-notice-period, legal-review-table.start-from-sent-documents.x.review-these]
sources:
  - pm:request-2026-11-30-review-tables.md "Words sent with the documents are read as **what to find** when they ask something (a question, a topic,"
  - pm:request-2026-11-30-review-tables.md "ask nothing (B3)."
```

#### legal-review-table.start-from-sent-documents.r.start-in-chat-with-documents · Start in chat with documents makes the table as Home does
**When** a person sends Start in chat from the Create page with documents added, **the system shall** make the table as for documents sent on Home (legal-review-table.start-from-sent-documents.r.sent-home-new-chat-named-words); with words only and no documents, the start is a search of the Repository (legal-review-table.search-for-documents).

```rule
id: legal-review-table.start-from-sent-documents.r.start-in-chat-with-documents
ears: event
uses: [legal-review-chat.send-from-the-create-page]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.create-page-with-two-uploads]
sources:
  - pm:request-2026-11-30-review-tables.md "**Start in chat** with documents added: as B2.6. With words only: Clavia searches the Repository and asks with the card of B2.3."
```

#### legal-review-table.start-from-sent-documents.r.repository-documents-become-the-rows · Start from the Repository: the chosen documents are the rows
**When** a person sends Start from the Repository from the Create page, **the system shall** make a row of each Repository document they chose, as a link to that document (legal-review-row.f.repository-document), and add the first columns after any chosen template's columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card).

```rule
id: legal-review-table.start-from-sent-documents.r.repository-documents-become-the-rows
ears: event
uses: [legal-review-row.f.repository-document, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.eight-dpas-from-the-repository]
sources:
  - pm:request-2026-11-30-review-tables.md "**Start from the Repository:** the chosen documents become the rows; the first columns follow B3, after any template's."
```

#### legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table · A start that fails part way keeps the table and offers to try that step again
**If** Clavia has made a new table but a later step of the start fails (its rows, a template's columns or the first columns can't be added), **then the system shall** keep the table with what was added, and Clavia shall say what failed and offer to try that step again, with Try again.

```rule
id: legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table
ears: unwanted
uses: [legal-review-table.f.chat, legal-review-table.f.owner]
cases: [part-done, call-fails]
states: [legal-review-table.s.active]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.the-first-columns-fail]
sources:
  - pm:request-2026-11-30-review-tables.md "Keep + Try again (Rec.)"
```

It holds for every start: from documents sent, from a search and from a template. The words of what failed are
ours: they name the step, as "I made the table, but couldn't add its first columns.".

#### legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working · A lost answer keeps Clavia working, then one short error with Try again
**If** the answer to a start is lost (a timeout, a 502 or 504) while the table may still be made, **then the system shall** keep the reply showing Clavia working (its Thoughts) while it looks again for up to 30 seconds; show the table's card if the table lands; and only if it has not, end the reply with one short error in place, with Try again there, keeping the person's message as sent, as the chat apps of large models (Claude, ChatGPT) do.

```rule
id: legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working
ears: unwanted
uses: [legal-review-table.f.chat]
cases: [lost-answer]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-sent-documents.x.a-504-then-the-table-lands]
sources:
  - pm:request-2026-11-30-review-tables.md "Your recommendation, and we should take inspiration from hiow big LLMs like Claude / GPT does it"
```

The error's words are ours ("I couldn't set up the table."); Try again sends the same start again, and never makes a
second table when the first one landed meanwhile.

## 3. Examples

```example
id: legal-review-table.start-from-sent-documents.x.twelve-files-one-card
rules: [legal-review-table.start-from-sent-documents.r.documents-show-as-cards-and-only-pdf-doc-docx]
case: happy path
states: []
given:
  - Grace, a Legal Senior, is on Home
when: she drags 12 supplier PDFs from her computer onto the ask box
then:
  - the box shows one card for Your computer, with the 12 names in a list
  - with 4 files instead, it shows 4 cards, one per file
  - read back: she sends them; the chat's first message shows the same one card for Your computer
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.a-png-is-left-out
rules: [legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows]
case: bad input
states: []
given:
  - Grace attaches 5 PDFs and 1 PNG scan on Home
when: she sends them with "review these"
then:
  - the new table has 5 rows, one per PDF
  - Clavia says it left 1 file out (legal-review-table.start-from-sent-documents.t.files-left-out)
  - the PNG stays in the chat as she sent it
  - read back: Grace reloads the table; it still has 5 rows and no row for the PNG
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.only-images-sent
rules: [legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row]
case: empty-input
states: []
given:
  - Grace attaches 2 JPG photos of a contract on Home and nothing else
when: she sends them
then:
  - no row can be made from either photo; both stay in the chat as she sent them
  - no table is made, Clavia says it left 2 files out and asks "Which documents would you like to review?" with the rest of B2.1 row 10's line
  - read back: Grace reloads the chat; both photos are in it as she sent them, and no row was made of either
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.three-ndas-from-home
rules: [legal-review-table.start-from-sent-documents.r.sent-home-new-chat-named-words, legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace is on Home; she attaches 3 NDAs, each with a different counterparty
when: she sends them with "Which of these renew automatically?"
then:
  - a new chat opens, named from her words cut short; no "Put these documents in a review table?" card shows
  - the table "NDA review" opens beside the chat with 3 rows; Grace owns it, it is Active, and General access reads Restricted with nobody else listed in Share
  - read back: Grace opens Review Tables; "NDA review" is on the list, Status Active, Owner Grace (You), Documents 3
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.no-words-sent
rules: [legal-review-table.start-from-sent-documents.r.sent-home-new-chat-named-words]
case: empty-input
states: []
given:
  - Grace attaches 2 DOCX supplier agreements on Home and types nothing
when: she sends them
then:
  - the new chat is named "New Review Table"
  - the table is made at once, and Clavia asks what to look for with the question card (legal-review-column.add-first-columns-from-the-card)
  - read back: Grace's History lists the chat as "New Review Table"
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.add-to-supplier-renewals
rules: [legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new]
case: happy path
states: []
given:
  - the chat holds "Supplier renewals", 40 rows and 3 columns, open beside it; Grace has Edit on it
when: she sends 2 more PDFs and picks Add to Supplier renewals (Recommended) on the card
then:
  - Clavia says "Added 2 documents to Supplier renewals. I’m filling in every column for them now."
  - the table has 42 rows, the 2 new ones last; no new table is made
  - read back: the list's Documents cell for "Supplier renewals" reads 42
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.a-spreadsheet-sent-to-a-table
rules: [legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new, legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows]
case: bad input
states: []
given:
  - the chat holds "Supplier MSAs", 30 rows, open beside it; Grace has Edit on it
when: she sends 2 PDFs and 1 .xlsx price list and picks Add to Supplier MSAs (Recommended) on the card
then:
  - Clavia says "Added 2 documents to Supplier MSAs. I’m filling in every column for them now." and says it left 1 file out (legal-review-table.start-from-sent-documents.t.files-left-out)
  - the table has 32 rows, the 2 PDFs last; the .xlsx is not a row and stays in the chat as she sent it
  - read back: the list's Documents cell for "Supplier MSAs" reads 32
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.start-a-new-table-in-the-chat
rules: [legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new, legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens]
case: happy path
states: [legal-review-table.s.active]
given:
  - the chat holds "Supplier renewals"; Grace sends 3 DPAs
when: she picks Start a new table on the card
then:
  - a new table "DPA review" is made in the same chat and opens beside it; the switcher lists both tables
  - "Supplier renewals" keeps its 40 rows
  - read back: Grace reopens the chat from History; its switcher lists "Supplier renewals" and "DPA review"
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.find-the-notice-period
rules: [legal-review-table.start-from-sent-documents.r.words-sent-documents-read-find-ask]
case: happy path
states: []
given:
  - Grace attaches 6 supplier agreements on Home
when: she sends them with "find the notice period"
then:
  - the table is made with a Notice period column, read for all 6 rows at once (legal-review-column.add-first-columns-from-the-request)
  - read back: Grace reopens the table; its only column is Notice period
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.review-these
rules: [legal-review-table.start-from-sent-documents.r.words-sent-documents-read-find-ask]
case: empty-input
states: []
given:
  - Grace attaches 6 supplier agreements on Home
when: she sends them with "review these"
then:
  - the table opens with 6 rows and no columns
  - Clavia asks what to look for on the question card, with 1 to 3 suggested columns
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.create-page-with-two-uploads
rules: [legal-review-table.start-from-sent-documents.r.start-in-chat-with-documents]
case: happy path
states: [legal-review-table.s.active]
given:
  - Matt, a Legal Admin, is on the Create page after New Review Table › Start in chat
when: he uploads 2 PDFs with Upload files, types "liability caps" and presses Send
then:
  - a new chat opens with his words as its first message, and the table is made at once with 2 rows and a Liability cap column
  - read back: Matt's Review Tables list shows the new table with Documents 2
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.eight-dpas-from-the-repository
rules: [legal-review-table.start-from-sent-documents.r.repository-documents-become-the-rows]
case: happy path
states: [legal-review-table.s.active]
given:
  - Matt picks 8 DPAs in the Repository picker after New Review Table › Start from the Repository, and the chip "8 documents from the Repository" is on the Create page
when: he presses Send with no words
then:
  - the chat's first message reads "Set up a review table for these 8 documents from the Repository." with the documents as chips
  - the table has 8 rows, each a link to its Repository document, and Clavia asks for the first columns on the card
  - read back: Matt opens a row's document from the table; it is the Repository's own DPA, not a copy
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.the-first-columns-fail
rules: [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table]
case: part-done
states: [legal-review-table.s.active]
given:
  - Matt sends three NDAs on Home; the table is made with its 3 rows, and adding the first columns fails
when: Clavia's reply ends
then:
  - the table stays, beside the chat, with its 3 rows and no columns
  - Clavia says it couldn't add the first columns, with Try again
  - read back: Matt presses Try again; the first columns are added, and reloading shows one table, not two
proof: none
```

```example
id: legal-review-table.start-from-sent-documents.x.a-504-then-the-table-lands
rules: [legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working]
case: lost-answer
states: []
given:
  - Matt sends three NDAs on Home and the start's answer comes back as a 504, while the table is still being made
when: the table lands 12 seconds later
then:
  - the reply keeps showing Clavia working, with no error, until the table's card shows
  - had nothing landed in 30 seconds, the reply would end with one short error and Try again, and Matt's message would stay as sent
  - read back: Matt reloads the chat; it holds one table card and his message
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-sent-documents~legal-review-table.l.chat | legal-review-table.l.chat | keep | the chat the documents were sent in (or the new chat Home opens) holds the table from now on and shows its card; nothing else of the chat changes | legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens | decided | see legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-sent-documents~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a new table has no assigned rows; nobody is part way through reviewing it | n/a: rows are assigned only after the table exists (legal-review-row.assign) | decided | pm:request-2026-11-30-review-tables.md "The person who asked owns it." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.start-from-sent-documents.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-table.start-from-sent-documents.k.copy | copy | n/a: a start makes a new table from documents; copying a table is legal-review-table.duplicate |
| legal-review-table.start-from-sent-documents.k.outside | outside | n/a: nothing is sent out of the app; the documents become rows of the table (legal-review-row.add-from-the-computer) |
| legal-review-table.start-from-sent-documents.k.who-may | who-may | legal-review-table.r.for-the-legal-team-only |
| legal-review-table.start-from-sent-documents.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.start-from-sent-documents.k.time | time | n/a: the table is made at once; no date or timer changes what it does |
| legal-review-table.start-from-sent-documents.k.empty-input | empty-input | legal-review-table.start-from-sent-documents.x.no-words-sent |
| legal-review-table.start-from-sent-documents.k.empty-files | empty-files | legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row |
| legal-review-table.start-from-sent-documents.k.deleted-link | deleted-link | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-table.start-from-sent-documents.k.part-done | part-done | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-sent-documents.k.call-fails | call-fails | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-sent-documents.k.lands-where | lands-where | legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens |
| legal-review-table.start-from-sent-documents.k.lost-answer | lost-answer | legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working |
| legal-review-table.start-from-sent-documents.k.read-cap | read-cap | n/a: it reads only which tables the one chat already holds, a handful, to ask the card; no list is paged |
| legal-review-table.start-from-sent-documents.k.too-many | too-many | legal-review-table.r.at-most-10000-documents |
| legal-review-table.start-from-sent-documents.k.non-legal | non-legal | conv.review-table-chat.r.never-for-a-non-legal-person |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.start-from-sent-documents.t.added-n-documents-to | screen.question-card.option | Added N documents to <table>. I’m filling in every column for them now. | every PDF, DOC and DOCX sent becomes a row at the end of the table open beside the chat, N counting those rows (a file already in the table is added again), any other file is left out and said (legal-review-table.start-from-sent-documents.t.files-left-out), and a reading of every existing column starts for the new rows only | legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new | n/a: no code yet |
| legal-review-table.start-from-sent-documents.t.files-left-out | screen.composer.send | N files weren’t added: only PDF, DOC and DOCX can be rows. | the table is made, or the rows added, from the PDF, DOC and DOCX files alone; each other file stays in the chat as it was sent, and N counts those files | legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-files-left-out-words
blocks: [legal-review-table.start-from-sent-documents.t.files-left-out]
ask: When Clavia makes a table from documents sent on Home and some are not PDF, DOC or DOCX, what words does it use for the files it left out?
options: [N files weren’t added: only PDF, DOC and DOCX can be rows. (recommended) | I left out N files that aren’t PDF, DOC or DOCX. | a line naming each file left out]
recommended: N files weren’t added: only PDF, DOC and DOCX can be rows.
default_if_no_answer: N files weren’t added: only PDF, DOC and DOCX can be rows.
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "N weren't added (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; Clavia says N files weren’t added: only PDF, DOC and DOCX can be rows., carried into legal-review-table.start-from-sent-documents.t.files-left-out
```

```question
id: q.legal-review-table-no-sent-file-can-be-a-row
blocks: [legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row]
ask: A Legal person sends only files that cannot be rows (say a .pptx and a .png), on Home or in a chat that holds a table. B2.6 makes a table at once, but rows-only leaves it no row. What happens?
options: [no table is made and no row added; Clavia says it left the N files out and asks for PDF, DOC or DOCX documents with B2.1 row 10's line (recommended) | an empty table is made and named, and Clavia says it left the N files out]
recommended: no table is made and no row added; Clavia says it left the N files out and asks for PDF, DOC or DOCX documents with B2.1 row 10's line
default_if_no_answer: no table is made and no row added; Clavia says it left the N files out and asks for PDF, DOC or DOCX documents with B2.1 row 10's line
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 14 of the open-question groups, given for every question of the group (owner rule: the PDF, DOC and DOCX files are taken and the rest left out and counted, in the N weren't added words; when none can be a row nothing is made and Clavia asks for PDF, DOC or DOCX; other types never count as new in a folder); for this question it means the recommended option: no table is made and no row added; Clavia says it left the N files out and asks for PDF, DOC or DOCX documents with B2.1 row 10's line, carried into legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row
```

```question
id: q.legal-review-table-start-stops-part-way
blocks: [legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens, legal-review-table.start-from-found-documents.r.use-these-documents-table-made, legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first]
ask: Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left?
options: [the table stays with what was added, and Clavia says what failed and offers to try that step again (recommended) | the table is taken away and Clavia says it couldn't set it up | the table stays and nothing is said]
recommended: the table stays with what was added, and Clavia says what failed and offers to try that step again
default_if_no_answer: the table stays with what was added, and Clavia says what failed and offers to try that step again
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Keep + Try again (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the table stays with what was added, and Clavia says what failed and offers to try that step again, carried into legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table
```

```question
id: q.legal-review-table-start-answer-lost
blocks: [legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens, legal-review-table.start-from-found-documents.r.use-these-documents-table-made, legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first]
ask: The answer to a start is lost (a timeout, a 502 or 504) while the table may still be made. What does the chat show, and how long does it look again?
options: [Clavia keeps working in Thoughts and looks again for up to 30 seconds; a table that lands shows its card, and only then does it say it couldn't set up the table, with Try again (recommended) | it says at once that it couldn't set up the table | it shows nothing until the person reloads]
recommended: Clavia keeps working in Thoughts and looks again for up to 30 seconds; a table that lands shows its card, and only then does it say it couldn't set up the table, with Try again
default_if_no_answer: Clavia keeps working in Thoughts and looks again for up to 30 seconds; a table that lands shows its card, and only then does it say it couldn't set up the table, with Try again
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Your recommendation, and we should take inspiration from hiow big LLMs like Claude / GPT does it": Hitansh Chandra, 2026-11-30, the recommended option, taking after how the chat apps of large models (Claude, ChatGPT) show a lost answer: the reply keeps showing Clavia working while it looks again for up to 30 seconds, a table that lands shows its card, and on final failure one short error with Try again in place, the person's message kept; carried into legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working
```

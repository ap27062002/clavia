---
id: legal-review-row.add-from-chat
kind: action
thing: legal-review-row
verb: create
title: Add documents to a review table by asking Clavia in its chat
feature: feat.review-table-chat-changes.scope.add-documents
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send, screen.question-card.option]
started_by: []
touches: [legal-review-row.l.table, legal-review-row.l.repository-document, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.table, legal-review-row.f.name, legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.source, legal-review-row.f.repository-document, legal-review-row.f.position]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-chat, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [legal-review-row.add-from-chat.r.a-named-folder-is-checked-and-only-matches-added -> legal-review-row.add-from-chat.r.a-named-folder-is-matched-by-file-names, legal-review-row.add-from-chat.r.a-named-folder-is-watched -> legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched]
---

# Add documents to a review table by asking Clavia in its chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-add-from-chat.md](../../answers/legal-review-row-add-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the chat beside a table, the owner, an Edit person or a Legal Admin asks Clavia to add documents
by name ("add the Kestrel contracts", "add the MSAs from the Repository", "add the order forms in the
Renewals folder on Google Drive"). Clavia finds them as it reads a search, and asks first with the
confirm card "Add N documents to <table>?". On **Add N documents** the rows are made as any add makes
them (legal-review-row.add-from-the-repository) and every column is read for them. The same add follows the offer of
B7.7, when a question names a counterparty the table does not have. Documents attached and sent in
the chat are legal-review-table.start-from-sent-documents. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts · Clavia finds the documents named and asks first with the confirm card
**When** a person who may add documents asks in the table's chat to add documents by type, counterparty or folder, **the system shall** find them as a Home search is read, then ask with the confirm card legal-review-row.add-from-chat.t.add-n-documents-card, listing them (8 shown, then "and N more"), with Add N documents (Recommended) and Cancel, and add nothing before the answer.

```rule
id: legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-chat.f.open-table, conv.review-table-chat.r.every-choice-uses-the-existing-question-card]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia finds them (B2.2), then asks with the confirm card:"
  - pm:request-2026-11-30-review-tables.md "Add N documents to <table>?"
  - pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Adds documents by name"
```

How the words are read (types, counterparties, dates, a named folder) is the search's rule on the
table's start (legal-review-table.search-for-documents); Clavia acts on the table open beside the chat
(legal-review-chat.f.open-table).

#### legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them · Add N documents adds them, and Clavia says so
**When** the person picks Add N documents on the card, **the system shall** add the documents as rows at the end of the table (legal-review-row.add-from-the-repository), read every column for them, and say legal-review-row.add-from-chat.t.added-n-documents-to-table.

```rule
id: legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them
ears: event
uses: [legal-review-row.add-from-the-repository, legal-review-row.f.name, legal-review-row.f.position, legal-review-row.f.assignee, legal-review-row.f.unreadable]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts]
sources:
  - pm:request-2026-11-30-review-tables.md "Added N documents to <table>. I’m filling in every column for them now."
```

As with every add, the rows are nobody's to review yet
(legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified); only PDF, DOC and DOCX become rows
(legal-review-row.add-as-rows.r.only-pdf-doc-and-docx).

#### legal-review-row.add-from-chat.r.cancel-adds-nothing · Cancel adds nothing
**When** the person picks Cancel on the confirm card, **the system shall** add nothing, leave the table as it was, and say Cancelled. No documents were added.

```rule
id: legal-review-row.add-from-chat.r.cancel-adds-nothing
ears: event
uses: [legal-review-row.f.table]
cases: [confirm-first]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-chat.x.matt-cancels]
sources:
  - pm:request-2026-11-30-review-tables.md "— **Add N documents** (Recommended) · **Cancel**."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

That Cancel adds nothing is the card's own; what Clavia says after it is the question.

#### legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository · Nothing found is said
**If** Clavia finds no document for the words, **then the system shall** add nothing, show no card, and say legal-review-row.add-from-chat.t.couldnt-find-any.

```rule
id: legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository
ears: unwanted
uses: [legal-repository-document.r.access-by-source-and-share]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-chat.x.no-dpas-with-ridge, legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts]
sources:
  - pm:request-2026-11-30-review-tables.md "I couldn’t find any <words> in the Repository."
```

Clavia finds only documents the asker may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).

#### legal-review-row.add-from-chat.r.owner-edit-legal-admin · Only the owner, Edit and Legal Admins add documents by chat
**If** a Review person asks Clavia to add documents, or the table is archived, **then the system shall** add nothing and show no card, and say conv.review-table-chat.x.not-allowed-by-role for add documents, or conv.review-table-chat.x.archived-restore-it-to-change-it, and refuse such an add on the server.

```rule
id: legal-review-row.add-from-chat.r.owner-edit-legal-admin
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.may-use-the-chat, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner, legal-review-table.restore]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.add-from-chat.x.nina-asks-to-add, legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts]
sources:
  - pm:request-2026-11-30-review-tables.md "### B6.3 Adding documents by chat"
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can add documents. <Owner> or someone with Edit can."
```

View has no chat (legal-review-chat.r.view-opens-table-without-chat-cant). The refusal names
legal-review-table.restore, the way out of an archived table.

#### legal-review-row.add-from-chat.r.the-offer-adds-a-counterpartys-documents · The offer for a counterparty not in the table adds its documents
**When** a person who may add documents picks Add N documents on the card Clavia offers for a counterparty that is not in the table (legal-review-chat.say-who-is-not-in-the-table), **the system shall** add those Repository documents as rows, read every column for them, and then answer the question that was asked.

```rule
id: legal-review-row.add-from-chat.r.the-offer-adds-a-counterpartys-documents
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-row.add-from-the-repository]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-chat.x.matt-adds-gale]
sources:
  - pm:request-2026-11-30-review-tables.md "(card: Add 3 documents · Not now). Added and read; then the question is answered."
```

Not now adds nothing.

#### legal-review-row.add-from-chat.r.a-named-folder-is-matched-by-file-names · A named SharePoint or Google Drive folder is matched by file names only
**When** the words name a SharePoint or Google Drive folder, **the system shall** find it by its name through the company connection, say "I found the folder. Its N documents will be checked, and only those that match will be kept.", match its files to the words by their file names only, never by what the files hold, list only the files whose names match on the card, and on Add N documents add them; when the words ask for the whole folder, every PDF, DOC and DOCX in it is listed.

```rule
id: legal-review-row.add-from-chat.r.a-named-folder-is-matched-by-file-names
ears: event
uses: [legal-review-watched-folder.f.folder, dec.2026-11-12.one-company-connection]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-chat.x.the-renewals-folder, legal-review-row.add-from-chat.x.the-whole-renewals-folder]
sources:
  - pm:request-2026-11-30-review-tables.md "I found the folder. Its N documents will be checked, and only those that match will be kept."
  - pm:request-2026-11-30-review-tables.md "add the order forms in the Renewals folder on Google Drive"
  - pm:request-2026-11-30-review-tables.md "So basically for Google Drive and Sharepoint, the only way to match user queries is via the name f the file and  folders, so agent should fetch via that only. Only in case of folders bought in, we should watch that folder for ny new updates / changes in the folder"
  - pm:request-2026-11-30-review-tables.md "folder match = SharePoint/Drive matched by file and folder names only; a folder is watched only when the whole folder is brought in"
```

The request's line says the folder's documents "will be checked"; the PM's answer makes that check a match of
file and folder names only, so no file in SharePoint or Google Drive is read to choose it (only rows are read, once
added). The words of the line stay as the request has them.

#### legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched · A folder brought in whole is watched; files brought in by name are not
**When** a table takes rows from a folder that was named in words, at its start or in its chat (legal-review-row.add-from-chat.r.a-named-folder-is-matched-by-file-names), **the system shall** watch that folder, as a picked folder is watched, (legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder) only when the whole folder was brought in; when only the files whose names matched were added, the folder is not watched and those rows are plain rows.

```rule
id: legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched
ears: event
uses: [legal-review-watched-folder.f.folder, legal-review-row.f.watched-folder]
cases: [outside]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-chat.x.the-renewals-folder, legal-review-row.add-from-chat.x.the-whole-renewals-folder]
sources:
  - pm:request-2026-11-30-review-tables.md "So basically for Google Drive and Sharepoint, the only way to match user queries is via the name f the file and  folders, so agent should fetch via that only. Only in case of folders bought in, we should watch that folder for ny new updates / changes in the folder"
  - pm:request-2026-11-30-review-tables.md "folder match = SharePoint/Drive matched by file and folder names only; a folder is watched only when the whole folder is brought in"
```

The same holds for a folder named at a table's start (legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order).

## 3. Examples

```example
id: legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts
rules: [legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts, legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them, legal-review-row.add-from-chat.r.owner-edit-legal-admin, legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository]
case: happy path
states: []
given:
  - "Supplier renewals" is open beside its chat with 54 rows; the Repository holds 11 signed Kestrel Freight documents Grace may open
when: Grace types "add the Kestrel contracts"
then:
  - the card asks "Add 11 documents to Supplier renewals?", lists 8 and "and 3 more", with Add 11 documents (Recommended) and Cancel
  - nothing is added before she answers
  - she picks Add 11 documents; Clavia says "Added 11 documents to Supplier renewals. I’m filling in every column for them now."
  - read back: Matt opens the table from the list and sees 65 rows, the last 11 Kestrel Freight's
proof: none
```

```example
id: legal-review-row.add-from-chat.x.matt-cancels
rules: [legal-review-row.add-from-chat.r.cancel-adds-nothing]
case: n/a: Cancel on the card
states: []
given:
  - the card asks Matt "Add 4 documents to Supplier renewals?"
when: he picks Cancel
then:
  - no row is added
  - read back: Grace reopens the table and has the rows it had
proof: none
```

```example
id: legal-review-row.add-from-chat.x.no-dpas-with-ridge
rules: [legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository]
case: empty-input
states: []
given:
  - the Repository has no DPA with Ridge Utilities that Grace may open
when: Grace types "add the Ridge DPAs"
then:
  - Clavia says "I couldn’t find any Ridge DPAs in the Repository." and shows no card
  - read back: the table has the rows it had when Matt opens it
proof: none
```

```example
id: legal-review-row.add-from-chat.x.nina-asks-to-add
rules: [legal-review-row.add-from-chat.r.owner-edit-legal-admin]
case: who-may
states: []
given:
  - Nina has Review on "Supplier renewals"; Grace owns it
when: Nina types "add the Kestrel contracts"
then:
  - Clavia says "Only people who can edit this table can add documents. Grace or someone with Edit can." and shows no card
  - read back: Grace reopens the table and it has the rows it had
proof: none
```

```example
id: legal-review-row.add-from-chat.x.matt-adds-gale
rules: [legal-review-row.add-from-chat.r.the-offer-adds-a-counterpartys-documents]
case: happy path
states: []
given:
  - "Supplier renewals" has no Gale Insurance row; the Repository has 3 Gale Insurance documents
when: Matt asks "what is the notice period for Gale?", gets the offer card and picks Add 3 documents
then:
  - 3 rows are added and read, then Clavia answers with Gale's notice period, citing its row
  - read back: Grace opens the table and sees the 3 Gale Insurance rows
proof: none
```

```example
id: legal-review-row.add-from-chat.x.the-renewals-folder
rules: [legal-review-row.add-from-chat.r.a-named-folder-is-matched-by-file-names, legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched]
case: outside
states: []
given:
  - Google Drive is connected; its folder "Renewals" holds 40 files, 12 of them with "Order form" in their file names
when: Grace types "add the order forms in the Renewals folder on Google Drive" and picks Add 12 documents
then:
  - Clavia first says "I found the folder. Its 40 documents will be checked, and only those that match will be kept."
  - the card lists the 12 files whose names match; no file is opened to choose them
  - 12 rows are added and read; the folder is not watched, as only some of its files were brought in
  - read back: Grace reopens the table and has the 12 order form rows; a new file put in the folder later shows no N new
proof: none
```

```example
id: legal-review-row.add-from-chat.x.the-whole-renewals-folder
rules: [legal-review-row.add-from-chat.r.a-named-folder-is-matched-by-file-names, legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched]
case: outside
states: []
given:
  - Google Drive is connected; its folder "Renewals" holds 40 PDFs
when: Grace types "add the whole Renewals folder on Google Drive" and picks Add 40 documents
then:
  - 40 rows are added and read, and the table watches "Renewals"
  - read back: a new PDF is put in the folder; the table shows 1 new
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-from-chat~legal-review-row.l.table | legal-review-row.l.table | keep | the table open beside the chat gains rows at its end; nothing else of it changes | legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them | decided | see legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them |
| legal-review-row.add-from-chat~legal-review-row.l.repository-document | legal-review-row.l.repository-document | keep | each Repository document found is read where it is and not changed | legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them | decided | see legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them |
| legal-review-row.add-from-chat~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows | decided | see legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-from-chat~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | decided | see legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.add-from-chat.k.same-time | same-time | legal-review-row.add-as-rows.r.file-simply-added-again-own-row |
| legal-review-row.add-from-chat.k.copy | copy | n/a: a row is copied only by legal-review-table.duplicate |
| legal-review-row.add-from-chat.k.outside | outside | legal-review-row.add-from-chat.x.the-renewals-folder |
| legal-review-row.add-from-chat.k.outside-value | outside-value | conv.review-table-chat.r.clavia-reads-only-table-documents-repository |
| legal-review-row.add-from-chat.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.clavia-reads-only-table-documents-repository |
| legal-review-row.add-from-chat.k.who-may | who-may | legal-review-row.add-from-chat.r.owner-edit-legal-admin |
| legal-review-row.add-from-chat.k.server-check | server-check | legal-review-row.add-from-chat.r.owner-edit-legal-admin |
| legal-review-row.add-from-chat.k.time | time | n/a: the documents are found when asked and added when the card is answered; a search with a date window counts from that day (legal-review-table.search-for-documents) |
| legal-review-row.add-from-chat.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-row.add-from-chat.k.empty-input | empty-input | legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository |
| legal-review-row.add-from-chat.k.bad-input | bad-input | legal-review-row.add-as-rows.r.only-pdf-doc-and-docx |
| legal-review-row.add-from-chat.k.too-many | too-many | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-chat.k.numeric-range | numeric-range | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-chat.k.deleted-link | deleted-link | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out |
| legal-review-row.add-from-chat.k.read-cap | read-cap | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-chat.k.lands-where | lands-where | legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-from-chat.k.lost-answer | lost-answer | legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once |
| legal-review-row.add-from-chat.k.confirm-first | confirm-first | legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.add-from-chat.t.add-n-documents-card | screen.question-card.option | Add N documents to <table>? listing them, 8 shown and N more, with Add N documents (Recommended) and Cancel | nothing is added until Add N documents is picked; the documents listed are all that will be added | legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts | n/a: no code yet |
| legal-review-row.add-from-chat.t.added-n-documents-to-table | screen.question-card.option | Added N documents to <table>. I’m filling in every column for them now. | the rows are at the end of the table open beside the chat, and one reading of every column has started for them only | legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them | n/a: no code yet |
| legal-review-row.add-from-chat.t.couldnt-find-any | screen.composer.send | I couldn’t find any <words> in the Repository. | nothing was added; only documents the asker may open were looked for | legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository | n/a: no code yet |
| legal-review-row.add-from-chat.t.not-allowed | screen.composer.send | Only people who can edit this table can add documents. <Owner> or someone with Edit can. | nothing was added; the owner, an Edit person or a Legal Admin can add documents with Add files (screen.review-table.add-files) or by asking | legal-review-row.add-from-chat.r.owner-edit-legal-admin | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-add-from-chat-cancel-words
blocks: [legal-review-row.add-from-chat.r.cancel-adds-nothing]
ask: The person picks Cancel on Add N documents to <table>?. What does Clavia say?
options: [Cancelled. No documents were added. | nothing: the card's answer shows Cancel and Clavia says no more]
recommended: Cancelled. No documents were added.
default_if_no_answer: Cancelled. No documents were added.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: Cancelled. No documents were added., carried into legal-review-row.add-from-chat.r.cancel-adds-nothing
```

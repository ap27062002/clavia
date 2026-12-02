---
id: legal-review-table.start-from-found-documents
kind: action
thing: legal-review-table
verb: create
title: Put the documents a search found in a review table, from the question card
feature: feat.review-table-start.scope.search-the-repository
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.question-card.option]
started_by: []
touches: [legal-review-table.l.chat]
writes_fields: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.created-on, legal-review-table.f.last-updated, legal-review-table.f.sources]
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [legal-review-table.start-from-a-search.k.call-fails -> legal-review-table.start-from-found-documents.k.call-fails, legal-review-table.start-from-a-search.k.copy -> legal-review-table.start-from-found-documents.k.copy, legal-review-table.start-from-a-search.k.deleted-link -> legal-review-table.start-from-found-documents.k.deleted-link, legal-review-table.start-from-a-search.k.lands-where -> legal-review-table.start-from-found-documents.k.lands-where, legal-review-table.start-from-a-search.k.lost-answer -> legal-review-table.start-from-found-documents.k.lost-answer, legal-review-table.start-from-a-search.k.part-done -> legal-review-table.start-from-found-documents.k.part-done, legal-review-table.start-from-a-search.k.search-folder-watched -> legal-review-table.start-from-found-documents.k.search-folder-watched, legal-review-table.start-from-a-search.k.server-check -> legal-review-table.start-from-found-documents.k.server-check, legal-review-table.start-from-a-search.k.who-may -> legal-review-table.start-from-found-documents.k.who-may, legal-review-table.start-from-a-search.r.a-legal-person-is-asked-with-the-card -> legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card, legal-review-table.start-from-a-search.r.choose-other-documents -> legal-review-table.start-from-found-documents.r.choose-other-documents, legal-review-table.start-from-a-search.r.named-sharepoint-google-drive-folder-order -> legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order, legal-review-table.start-from-a-search.r.use-these-documents -> legal-review-table.start-from-found-documents.r.use-these-documents, legal-review-table.start-from-a-search.r.use-these-documents-table-made -> legal-review-table.start-from-found-documents.r.use-these-documents-table-made, legal-review-table.start-from-a-search.x.chooses-other-documents -> legal-review-table.start-from-found-documents.x.chooses-other-documents, legal-review-table.start-from-a-search.x.order-forms-in-google-drive -> legal-review-table.start-from-found-documents.x.order-forms-in-google-drive, legal-review-table.start-from-a-search.x.priya-is-not-asked -> legal-review-table.start-from-found-documents.x.priya-is-not-asked, legal-review-table.start-from-a-search~legal-review-row.s.assigned -> legal-review-table.start-from-found-documents~legal-review-row.s.assigned, legal-review-table.start-from-a-search~legal-review-table.l.chat -> legal-review-table.start-from-found-documents~legal-review-table.l.chat, legal-review-table.start-from-a-search.t.added-n-other-documents -> legal-review-table.start-from-found-documents.t.added-n-other-documents, legal-review-table.start-from-a-search.t.folder-files-left-out -> legal-review-table.start-from-found-documents.t.folder-files-left-out, legal-review-table.start-from-a-search.t.found-the-folder -> legal-review-table.start-from-found-documents.t.found-the-folder]
---

# Put the documents a search found in a review table, from the question card

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-start-from-found-documents.md](../../answers/legal-review-table-start-from-found-documents.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-30.split-start-from-a-search, this page holds the half of legal-review-table.start-from-a-search that the question
card runs once a search has found documents (legal-review-table.search-for-documents). For a Legal person the card asks "Put these
documents in a review table?" (kind.review-table-card.put-these-documents-in-a-review-table), with Use these
documents (Recommended) and Choose other documents. On Use these documents it makes the table with the found
documents as rows, as a table made from documents sent is made
(legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens). A named SharePoint or
Google Drive folder is found by its name, and when the table is made only its files whose names match are kept. A Non-legal person
is never asked and never given a table (legal-review-chat.answer-a-non-legal-person). Nothing of it is built
(`ours: no-code-yet`). The removed page legal-review-table.start-from-a-search keeps what the whole page said.

## 2. Rules

#### legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order · A named SharePoint or Google Drive folder is found and matched by names
**When** the words name a SharePoint or Google Drive folder ("our order forms in Google Drive"), **the system shall** find that folder by its name through the company connection, say legal-review-table.start-from-found-documents.t.found-the-folder, and, when the table is made, make rows only of the files whose names match the search (never by what the files hold), leave the rest out and say how many it left out (legal-review-table.start-from-found-documents.t.folder-files-left-out).

```rule
id: legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order
ears: event
uses: [legal-review-row.add-from-a-folder-service, legal-review-watched-folder.f.folder]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-found-documents.x.order-forms-in-google-drive]
sources:
  - pm:request-2026-11-30-review-tables.md "**A named SharePoint or Google Drive folder** ("
  - pm:request-2026-11-30-review-tables.md "Clavia opens that folder through the company connection and says"
  - pm:request-2026-11-30-review-tables.md "When the table is made, the files that don't match are left out, and Clavia says how many ("
  - pm:request-2026-11-30-review-tables.md "So basically for Google Drive and Sharepoint, the only way to match user queries is via the name f the file and  folders, so agent should fetch via that only. Only in case of folders bought in, we should watch that folder for ny new updates / changes in the folder"
  - pm:request-2026-11-30-review-tables.md "folder match = SharePoint/Drive matched by file and folder names only; a folder is watched only when the whole folder is brought in"
```

Whether the folder is then watched is legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched. The
request's "checked" is a match of names only (the PM's answer to q.legal-review-table-search-folder-is-watched). With no company connection to that service, the folder
cannot be opened (legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off).

#### legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card · A Legal person is asked on the card; a Non-legal person never is
**When** a search finds documents for a Legal person, **the system shall** ask on the question card "Put these documents in a review table?" ("Put this document in a review table?" for one; "Use the documents you added earlier?" when they were attached earlier in this chat), showing "<N> documents" and where they are from ("Repository", "SharePoint · <folder>" such as "SharePoint · Legal / NDAs", "Google Drive · <folder>" such as "Google Drive · Commercial / Renewals 2027", or "Your computer"), one line per source when there are several.

```rule
id: legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card
ears: event
uses: [kind.review-table-card.put-these-documents-in-a-review-table, legal-review-table.r.for-the-legal-team-only]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days, legal-review-table.start-from-found-documents.x.priya-is-not-asked]
sources:
  - pm:request-2026-11-30-review-tables.md "Then, for a Legal person, the question card (B4) asks:"
  - pm:request-2026-11-30-review-tables.md "The card shows the set:"
  - pm:request-2026-11-30-review-tables.md "Google Drive · Commercial / Renewals 2027"
  - pm:request-2026-11-30-review-tables.md "or one line per source when several"
  - pm:request-2026-11-30-review-tables.md "N7 Legal person, request over several documents → Clavia suggests putting them in a review table."
```

A Non-legal person: see legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never
(and conv.review-table-chat.r.never-for-a-non-legal-person). The server refuses
a table made for them (legal-review-table.r.the-server-checks-every-action).

#### legal-review-table.start-from-found-documents.r.use-these-documents · Use these documents is the recommended answer
**The system shall** offer on the card Use these documents, marked Recommended and selected first, then Choose other documents, and no other option.

```rule
id: legal-review-table.start-from-found-documents.r.use-these-documents
ears: ubiquitous
uses: [chat-turn.r.question-card-option-rows]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "1. **Use these documents** (Recommended)"
```

#### legal-review-table.start-from-found-documents.r.choose-other-documents · Choose other documents opens the + menu and keeps the request
**When** the person answers Choose other documents, **the system shall** open the ask box's + menu, carry the same request on to the next documents sent, and show the card's answer as "Added N other documents" once they are sent.

```rule
id: legal-review-table.start-from-found-documents.r.choose-other-documents
ears: event
uses: [screen.composer.add]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.start-from-found-documents.x.chooses-other-documents]
sources:
  - pm:request-2026-11-30-review-tables.md "2. **Choose other documents** — the + menu opens; the next documents sent carry on with the same request, and the card's answer reads"
```

What "carry on" keeps (the topics and the window) is held in the chat until the next documents are
sent, as for B2.1 row 10 (legal-review-chat.ask-for-documents); the documents found are not used.

#### legal-review-table.start-from-found-documents.r.use-these-documents-table-made · Use these documents makes the table
**When** the person answers Use these documents, **the system shall** make the table from the documents found, in the order found, owned by the person who asked, Active, restricted and shared with nobody yet, in this chat, as legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens says, each row a link to its Repository document.

```rule
id: legal-review-table.start-from-found-documents.r.use-these-documents-table-made
ears: event
uses: [legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.general-access, legal-review-table.f.people, legal-review-table.f.chat, legal-review-row.f.repository-document]
cases: [lands-where]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.search-for-documents.x.msas-renewing-in-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "**Use these documents:** the table is made (B2.7)."
```

## 3. Examples

```example
id: legal-review-table.start-from-found-documents.x.order-forms-in-google-drive
rules: [legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order]
case: happy path
states: []
given:
  - the company's Google Drive connection is set up; the folder Commercial / Order forms holds 40 files, 12 of them with "2027" in their file names
when: Grace sends "our order forms in Google Drive that renew in 2027" and picks Use these documents
then:
  - Clavia says "I found the folder. Its 40 documents will be checked, and only those that match will be kept."
  - the table has 12 rows, chosen by their file names, and Clavia says "12 of the 40 files in the folder matched; the other 28 were left out."
  - the folder is not watched, as only some of its files were brought in
  - read back: Grace reopens the table; it still has 12 rows
proof: none
```

```example
id: legal-review-table.start-from-found-documents.x.priya-is-not-asked
rules: [legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card]
case: who-may
states: []
given:
  - Priya is a Non-legal Senior; the documents she may open include 5 supplier contracts
when: she sends "compare our 5 supplier contracts on liability"
then:
  - no "Put these documents in a review table?" card shows and no table is made
  - Clavia answers in the chat itself (legal-review-chat.answer-a-non-legal-person)
  - a table-making call sent for Priya straight to the server is refused
proof: none
```

```example
id: legal-review-table.start-from-found-documents.x.chooses-other-documents
rules: [legal-review-table.start-from-found-documents.r.choose-other-documents]
case: happy path
states: []
given:
  - Clavia found 59 signed MSAs for Grace and the card asks "Put these documents in a review table?"
when: she picks Choose other documents, then uploads 4 MSAs of her own and sends them
then:
  - the + menu opened when she picked it
  - the card's answer reads "Added 4 other documents", and the table is made with her 4 rows, not the 59
  - read back: the list's Documents cell for the new table reads 4
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-found-documents~legal-review-table.l.chat | legal-review-table.l.chat | keep | the chat the search was asked in holds the table from now on and shows its card; its name, given from the search, stays | legal-review-table.start-from-found-documents.r.use-these-documents-table-made | decided | see legal-review-table.start-from-found-documents.r.use-these-documents-table-made |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.start-from-found-documents~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a new table has no assigned rows | n/a: rows are assigned only after the table exists (legal-review-row.assign) | decided | pm:request-2026-11-30-review-tables.md "**Use these documents:** the table is made (B2.7)." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.start-from-found-documents.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-table.start-from-found-documents.k.copy | copy | n/a: a search makes a new table; copying a table is legal-review-table.duplicate |
| legal-review-table.start-from-found-documents.k.outside | outside | n/a: a search only reads (the Repository, or a named folder through the company connection) and sends or changes nothing outside the app |
| legal-review-table.start-from-found-documents.k.who-may | who-may | legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card |
| legal-review-table.start-from-found-documents.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.start-from-found-documents.k.time | time | legal-review-table.search-for-documents.x.renewals-with-no-window |
| legal-review-table.start-from-found-documents.k.empty-input | empty-input | legal-review-table.search-for-documents.r.nothing-found |
| legal-review-table.start-from-found-documents.k.deleted-link | deleted-link | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-table.start-from-found-documents.k.part-done | part-done | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-found-documents.k.call-fails | call-fails | legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table |
| legal-review-table.start-from-found-documents.k.lands-where | lands-where | legal-review-table.start-from-found-documents.r.use-these-documents-table-made |
| legal-review-table.start-from-found-documents.k.lost-answer | lost-answer | legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working |
| legal-review-table.start-from-found-documents.k.read-cap | read-cap | legal-review-table.search-for-documents.r.over-10000-found-no-card |
| legal-review-table.start-from-found-documents.k.search-folder-watched | search-folder-watched | legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.start-from-found-documents.t.found-the-folder | screen.composer.send | I found the folder. Its N documents will be checked, and only those that match will be kept. | the named SharePoint or Google Drive folder is found by its name through the company connection; N counts its files, and only those whose file names match the search become rows once the table is made; no file is read to choose it | legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order | n/a: no code yet |
| legal-review-table.start-from-found-documents.t.folder-files-left-out | screen.question-card.option | 12 of the 40 files in the folder matched; the other 28 were left out. | said when the table is made from a named folder: the first number is the rows made, the second the folder's files, the third the files left in the folder and not added; files are matched by their names only | legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order | n/a: no code yet |
| legal-review-table.start-from-found-documents.t.added-n-other-documents | screen.question-card.option | Added N other documents | the card's answer after Choose other documents: N counts the documents sent next, which become the rows in place of those found | legal-review-table.start-from-found-documents.r.choose-other-documents | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-search-folder-is-watched
blocks: [legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order, legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched, legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder]
ask: A SharePoint or Google Drive folder is named in words, at a table's start or in a table's chat, and only its files that match become rows. Is that folder then watched, as a picked folder is, and do new files in it count as N new even when they would not match?
options: [yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new (recommended) | yes, but only new files that match the search count | no: a folder found by a search is not watched]
recommended: yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new
default_if_no_answer: yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "So basically for Google Drive and Sharepoint, the only way to match user queries is via the name f the file and  folders, so agent should fetch via that only. Only in case of folders bought in, we should watch that folder for ny new updates / changes in the folder": Hitansh Chandra, 2026-11-30, not one of the options as written; read (and told to him in chat) as pm:request-2026-11-30-review-tables.md "folder match = SharePoint/Drive matched by file and folder names only; a folder is watched only when the whole folder is brought in": SharePoint and Google Drive files are matched to a request by file and folder names only, never by what they hold; a folder is watched only when the whole folder is brought in, and files brought in by name leave it unwatched. Carried into legal-review-row.add-from-chat.r.a-named-folder-is-matched-by-file-names, legal-review-row.add-from-chat.r.a-folder-brought-in-whole-is-watched, legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order and legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder
```

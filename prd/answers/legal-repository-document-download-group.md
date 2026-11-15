---
id: book.answer-legal-repository-document-download-group
kind: generated
title: What happens when someone does this: Download a whole group as one .zip
status: generated
---

# What happens when: Download a whole group as one .zip

Action `legal-repository-document.download-group`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/download-group.md](../part-6-vault/legal-repository-document/download-group.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Download ZIP" on Repository list (ours: the group menu, its only item).
- **Where the code starts it:** `screen.repository-list.group-download-zip`.
- **Its own rules:** 4 (3 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

While the list is grouped by Counterparty or Type, a Legal user opens a group header's ⋯ menu and
picks Download ZIP. The browser saves one .zip holding the group's documents that the list shows now,
with its filters and search on, each file in its stored format. A message names how many documents
and which group. Nothing on any document changes. Nothing of this is built yet
(`ours: no-code-yet`).

Grouping is legal-repository-document.r.one-level-of-grouping. Each file in the .zip is the stored
file, as legal-repository-document.download gives it one at a time
(legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format). In process rows are
never in a .zip (legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top).

(from [part-6-vault/legal-repository-document/download-group.md](../part-6-vault/legal-repository-document/download-group.md))

## 2. Rules it follows

#### legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered · The .zip holds the group's documents as the list filters them
**When** a Legal user picks Download ZIP on a group, **the system shall** put into one .zip every added document of that group that matches the list's filters and search at that moment, leaving out every In process row, and show "Downloading N documents from <group> as one .zip file", N being the documents in it.
- Status: decided.
- Example legal-repository-document.download-group.x.alpen-bank-with-a-status-filter: Given Alpen Bank AG has 3 added documents: 2 Active PDFs and 1 Expired DOCX; Ana, a Legal Senior, is uploading a fourth Alpen Bank AG file, still In process; the list is grouped by Counterparty, with the Status chip on Active, and only 25 rows are loaded. When Ana picks Download ZIP on the Alpen Bank AG group. Then the message reads "Downloading 2 documents from Alpen Bank AG as one .zip file"; the .zip holds the 2 Active PDFs; not the Expired DOCX, and not the In process file; read back: Ana opens the saved .zip and finds exactly the 2 files the group showed.

#### legal-repository-document.download-group.r.the-zip-reads-the-whole-group · The .zip reads every matching document, however many
**The system shall** read every document of the group that matches, with no row limit, build the .zip on the server, and, while it is built, keep the list usable and let the person ask for no second .zip of the same group.
- Status: unknown; open: q.legal-repository-document-zip-reads-the-whole-group.
- Example legal-repository-document.download-group.x.four-hundred-msas: Given 400 documents are of type MSA; the list, grouped by Type, has loaded the first 25. When Meera, a Legal Admin, picks Download ZIP on the MSA group, then picks it again before the file comes. Then the message reads "Downloading 400 documents from MSA as one .zip file"; the second pick starts no second .zip; read back: Meera opens the saved .zip and counts 400 files.

#### legal-repository-document.download-group.r.nothing-ready-says-so · A group with nothing left to put in the .zip says so
**If** none of the group's documents is left to put in the .zip by the time it is built (each one was deleted or erased since the list was drawn), **then the system shall** save no file and show "Nothing to download yet."
- Status: decided.
- Example legal-repository-document.download-group.x.the-only-birch-document-is-deleted: Given grouped by Counterparty, Raj's list shows the group Birch Labs with 1 document, "Birch Labs NDA"; Ana deletes "Birch Labs NDA", and her Undo message goes, while Raj's list stays as it was. When Raj picks Download ZIP on Birch Labs. Then no file is saved and the message reads "Nothing to download yet.".

#### legal-repository-document.download-group.r.files-in-the-zip-are-named-apart · Files in a .zip never share a name
**When** a .zip is built, **the system shall** name it after the group, "<group>.zip", put a document that holds several Counterparty names into the .zip of every one of those names' groups, name each file after its document with its format's extension once its base name has had every trailing dot or space stripped (stripping repeated until none remain, with the placeholder base name "Document" used if stripping leaves it empty), then been shortened to 150 characters if longer and had any trailing dot or space that cut leaves also stripped (again falling back to "Document" if that leaves it empty), unchanged by how many Counterparty names the document holds, and give a second file of the same name " (1)" before the extension, as a computer does.
- Status: decided.
- Example legal-repository-document.download-group.x.two-acme-ndas-in-the-nda-group: Given "Acme NDA" (Acme Corp, PDF) and "Acme NDA" (Acme GmbH, PDF) are both of type Mutual NDA. When Ana picks Download ZIP on the Mutual NDA group. Then the browser saves Mutual NDA.zip; it holds Acme NDA.pdf and Acme NDA (1).pdf, and no file overwrites the other; read back: Ana opens the .zip and finds both files, each with its own signatures.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-repository-document.download-group.x.the-only-birch-document-is-deleted](../part-6-vault/legal-repository-document/download-group.md). Given grouped by Counterparty, Raj's list shows the group Birch Labs with 1 document, "Birch Labs NDA"; Ana deletes "Birch Labs NDA", and her Undo message goes, while Raj's list stays as it was. When Raj picks Download ZIP on Birch Labs. Then no file is saved and the message reads "Nothing to download yet.".
- **copy**: n/a, the copy goes to the person's own computer and is kept nowhere in the app.
- **deleted-link**: [legal-repository-document.download-group.r.nothing-ready-says-so](../part-6-vault/legal-repository-document/download-group.md) · A group with nothing left to put in the .zip says so (decided).
- **empty-input**: [legal-repository-document.download-group.r.nothing-ready-says-so](../part-6-vault/legal-repository-document/download-group.md) · A group with nothing left to put in the .zip says so (decided).
- **input-while-busy**: [legal-repository-document.download-group.r.the-zip-reads-the-whole-group](../part-6-vault/legal-repository-document/download-group.md) · The .zip reads every matching document, however many (unknown; open: q.legal-repository-document-zip-reads-the-whole-group).
- **outside**: n/a, the .zip goes only to the browser of the person who asked; nothing is sent to another system.
- **read-cap**: [legal-repository-document.download-group.r.the-zip-reads-the-whole-group](../part-6-vault/legal-repository-document/download-group.md) · The .zip reads every matching document, however many (unknown; open: q.legal-repository-document-zip-reads-the-whole-group).
- **same-time**: n/a, a .zip writes nothing, so two people downloading one group at once each get their own; a .zip while the retention erase runs is legal-repository-document.erase-after-retention.r.a-download-already-started-finishes.
- **scope**: [legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered](../part-6-vault/legal-repository-document/download-group.md) · The .zip holds the group's documents as the list filters them (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, the .zip holds the files as they are stored when it is built; the End date filter's today is the list's own (legal-repository-document.r.end-date-windows-count-from-today).
- **who-may**: [legal-repository-document.r.access-by-source-and-share](../part-6-vault/legal-repository-document/00-about.md) · Who sees a document: Legal Admin, its owner, its Viewers, and every Legal user when General access is Everyone (decided).

## 8. Where the screen says something else

- screen.repository-list.group-download-zip shows: Downloading N documents from <group> as one .zip file. What really happens: one .zip of the group's added documents that match the filters and search, In process rows left out (rule [legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered](../part-6-vault/legal-repository-document/download-group.md)).
- screen.repository-list.group-download-zip shows: Nothing to download yet.. What really happens: the request gives it for a group whose every document is In process, which no group can be; it shows only when the group's documents went while the list was open (rule [legal-repository-document.download-group.r.nothing-ready-says-so](../part-6-vault/legal-repository-document/download-group.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.erase-after-retention.r.a-download-already-started-finishes](../part-6-vault/legal-repository-document/erase-after-retention.md) · A download already under way when the erase runs finishes (unknown; open: q.legal-repository-document-erase-during-a-download).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.end-date-windows-count-from-today](../part-6-vault/legal-repository-document/00-about.md) · End date windows count from the day the list is opened, by each document's own renewal term (decided).
- [legal-repository-document.r.access-by-source-and-share](../part-6-vault/legal-repository-document/00-about.md) · Who sees a document: Legal Admin, its owner, its Viewers, and every Legal user when General access is Everyone (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-document-erase-during-a-download](../part-6-vault/legal-repository-document/erase-after-retention.md) (two-way door, open): A person is downloading a document, or a .zip that holds it, at the moment the timer erases it. What happens? If no answer: a download already under way finishes, and one asked for after the erase is refused as deleted.
- [q.legal-repository-document-group-zip-follows-filters](../part-6-vault/legal-repository-document/download-group.md) (two-way door, answered): Download ZIP on a group - does it hold the group's documents shown now (filters and search on), or every document of that group? If no answer: the group's documents shown now, with filters and search on, without In process ones.
- [q.legal-repository-document-nothing-to-download-yet](../part-6-vault/legal-repository-document/download-group.md) (two-way door, answered): The request shows "Nothing to download yet." when every document in a group is still In process. Since In process rows now sit at the top of the uploader's list and in no group, that never happens. Should the message stay for a group whose documents were all deleted or erased while the list was open? If no answer: yes: it shows when none of the group's documents is left by the time the .zip is built.
- [q.legal-repository-document-zip-file-names](../part-6-vault/legal-repository-document/download-group.md) (two-way door, answered): What is the .zip called, and how are two documents of one name told apart inside it (two Acme NDA documents with different counterparties, grouped by Type)? If no answer: the .zip is <group>.zip, each file is named after its document, and a second file of one name gets (1) before the extension.
- [q.legal-repository-document-zip-reads-the-whole-group](../part-6-vault/legal-repository-document/download-group.md) (two-way door, open): A group can hold hundreds of documents, and the list loads 25 at a time. How does Download ZIP read the group, and what does the screen do while the .zip is built? If no answer: the server reads every matching document with no row limit and builds the .zip, the list stays usable, and a second pick on the same group starts nothing.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

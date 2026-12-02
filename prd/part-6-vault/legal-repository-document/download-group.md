---
id: legal-repository-document.download-group
kind: action
thing: legal-repository-document
verb: domain
title: Download a whole group as one .zip
feature: feat.repository-download-and-delete.scope.download-zip
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-list.group-download-zip]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Download a whole group as one .zip

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-download-group.md](../../answers/legal-repository-document-download-group.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
While the list is grouped by Counterparty or Type, a Legal user opens a group header's ⋯ menu and
picks Download ZIP. The browser saves one .zip holding the group's documents that the list shows now,
with its filters and search on, each file in its stored format. A message names how many documents
and which group. Nothing on any document changes. Nothing of this is built yet
(`ours: no-code-yet`).

Grouping is legal-repository-document.r.one-level-of-grouping. Each file in the .zip is the stored
file, as legal-repository-document.download gives it one at a time
(legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format). A file still being
checked is in no group and never in a .zip (legal-repository-import.r.a-file-in-process-shows-in-no-row).

## 2. Rules

#### legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered · The .zip holds the group's documents as the list filters them
**When** a Legal user picks Download ZIP on a group, **the system shall** put into one .zip every added document of that group that matches the list's filters and search at that moment, and show "Downloading N documents from <group> as one .zip file", N being the documents in it.

```rule
id: legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered
ears: event
uses: [legal-repository-document.f.file, legal-repository-document.f.counterparty, legal-repository-document.f.type]
cases: [scope, filter-cleared]
states: []
status: decided
decision: dec.2026-11-17.upload-adds-files-one-by-one
questions: []
examples: [legal-repository-document.download-group.x.alpen-bank-with-a-status-filter]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The group's documents shown now (filters and search on), without In process ones"
  - pm:request-2026-11-12-repository.md "downloads every document in that group as one .zip file."
  - pm:request-2026-11-12-repository.md "The group is the group header's value, so the message names it:"
  - pm:request-2026-11-12-repository.md "Downloading 2 documents from Alpen Bank AG as one .zip file"
```

This answers q.legal-repository-document-group-zip-follows-filters. A collapsed group gives the
same .zip as an open one: collapsing hides rows, it does not filter them. Whether it reads the whole matching group or only the rows loaded so far, and how a .zip with very
many documents is read, is legal-repository-document.download-group.r.the-zip-reads-the-whole-group.

#### legal-repository-document.download-group.r.the-zip-reads-the-whole-group · The .zip reads every matching document, however many
**The system shall** read every document of the group that matches, with no row limit, build the .zip on the server, and, while it is built, keep the list usable and let the person ask for no second .zip of the same group.

```rule
id: legal-repository-document.download-group.r.the-zip-reads-the-whole-group
ears: ubiquitous
uses: [legal-repository-document.f.file]
cases: [read-cap, input-while-busy]
states: []
level: edge
status: decided
decision: dec.2026-11-29.the-zip-reads-the-whole-group
questions: []
examples: [legal-repository-document.download-group.x.four-hundred-msas]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "downloads every document in that group as one .zip file."
```

#### legal-repository-document.download-group.r.nothing-ready-says-so · A group with nothing left to put in the .zip says so
**If** none of the group's documents is left to put in the .zip by the time it is built (each one was deleted or erased since the list was drawn), **then the system shall** save no file and show "Nothing to download yet."

```rule
id: legal-repository-document.download-group.r.nothing-ready-says-so
ears: unwanted
uses: []
cases: [empty-input, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.download-group.x.the-only-birch-document-is-deleted]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Yes: it shows when none of the group's documents is left when the .zip is built"
  - pm:request-2026-11-12-repository.md "there is nothing ready to download yet and the message is"
  - pm:request-2026-11-12-repository.md "Nothing to download yet."
```

The request gives this message for a group whose every document is still In process. That case
cannot happen now: a file still being checked shows in no row and no group (legal-repository-import.r.a-file-in-process-shows-in-no-row), and a
group with no matching document is not shown. A document that goes while the list is open can.

#### legal-repository-document.download-group.r.files-in-the-zip-are-named-apart · Files in a .zip never share a name
**When** a .zip is built, **the system shall** name it after the group, "<group>.zip", put a document that holds several Counterparty names into the .zip of every one of those names' groups, name each file after its document with its format's extension once its base name has had every trailing dot or space stripped (stripping repeated until none remain, with the placeholder base name "Document" used if stripping leaves it empty), then been shortened to 150 characters if longer and had any trailing dot or space that cut leaves also stripped (again falling back to "Document" if that leaves it empty), unchanged by how many Counterparty names the document holds, and give a second file of the same name " (1)" before the extension, as a computer does.

```rule
id: legal-repository-document.download-group.r.files-in-the-zip-are-named-apart
ears: event
uses: [legal-repository-document.f.name, legal-repository-document.f.file-format]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.download-group.x.two-acme-ndas-in-the-nda-group]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "<group>.zip; each file named after its document; a second file of one name gets (1) before the extension"
  - pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads"
```

Two documents may share a name when their counterparty differs
(legal-repository-document.add.r.a-duplicate-is-added-with-a-number), and grouped by Type both land
in one group.

## 3. Examples

```example
id: legal-repository-document.download-group.x.alpen-bank-with-a-status-filter
rules: [legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered]
case: scope
states: []
given:
  - Alpen Bank AG has 3 added documents: 2 Active PDFs and 1 Expired DOCX
  - Ana, a Legal Senior, is uploading a fourth Alpen Bank AG file, still being checked
  - the list is grouped by Counterparty, with the Status chip on Active, and only 25 rows are loaded
when: Ana picks Download ZIP on the Alpen Bank AG group
then:
  - the message reads "Downloading 2 documents from Alpen Bank AG as one .zip file"
  - the .zip holds the 2 Active PDFs; not the Expired DOCX, and not the file still being checked
  - read back: Ana opens the saved .zip and finds exactly the 2 files the group showed
proof: none
```

```example
id: legal-repository-document.download-group.x.four-hundred-msas
rules: [legal-repository-document.download-group.r.the-zip-reads-the-whole-group]
case: read-cap
states: []
given:
  - 400 documents are of type MSA; the list, grouped by Type, has loaded the first 25
when: Meera, a Legal Admin, picks Download ZIP on the MSA group, then picks it again before the file comes
then:
  - the message reads "Downloading 400 documents from MSA as one .zip file"
  - the second pick starts no second .zip
  - read back: Meera opens the saved .zip and counts 400 files
proof: none
```

```example
id: legal-repository-document.download-group.x.the-only-birch-document-is-deleted
rules: [legal-repository-document.download-group.r.nothing-ready-says-so]
case: deleted-link
states: []
given:
  - grouped by Counterparty, Raj's list shows the group Birch Labs with 1 document, "Birch Labs NDA"
  - Ana deletes "Birch Labs NDA", and her Undo message goes, while Raj's list stays as it was
when: Raj picks Download ZIP on Birch Labs
then:
  - no file is saved and the message reads "Nothing to download yet."
proof: none
```

```example
id: legal-repository-document.download-group.x.two-acme-ndas-in-the-nda-group
rules: [legal-repository-document.download-group.r.files-in-the-zip-are-named-apart]
case: happy path
states: []
given:
  - "Acme NDA" (Acme Corp, PDF) and "Acme NDA" (Acme GmbH, PDF) are both of type Mutual NDA
when: Ana picks Download ZIP on the Mutual NDA group
then:
  - the browser saves Mutual NDA.zip
  - it holds Acme NDA.pdf and Acme NDA (1).pdf, and no file overwrites the other
  - read back: Ana opens the .zip and finds both files, each with its own signatures
proof: none
```

## 4. Ripple
None: a download writes nothing and changes no link.

## 5. People part way through
None: a download writes nothing, so nobody waiting on a document is moved.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.download-group.k.same-time | same-time | n/a: a .zip writes nothing, so two people downloading one group at once each get their own; a .zip while the retention erase runs is legal-repository-document.erase-after-retention.r.a-download-already-started-finishes |
| legal-repository-document.download-group.k.copy | copy | n/a: the copy goes to the person's own computer and is kept nowhere in the app |
| legal-repository-document.download-group.k.outside | outside | n/a: the .zip goes only to the browser of the person who asked; nothing is sent to another system |
| legal-repository-document.download-group.k.who-may | who-may | legal-repository-document.r.access-by-source-and-share |
| legal-repository-document.download-group.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.download-group.k.time | time | n/a: the .zip holds the files as they are stored when it is built; the End date filter's today is the list's own (legal-repository-document.r.end-date-windows-count-from-today) |
| legal-repository-document.download-group.k.scope | scope | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered |
| legal-repository-document.download-group.k.read-cap | read-cap | legal-repository-document.download-group.r.the-zip-reads-the-whole-group |
| legal-repository-document.download-group.k.input-while-busy | input-while-busy | legal-repository-document.download-group.r.the-zip-reads-the-whole-group |
| legal-repository-document.download-group.k.changed-while-open | changed-while-open | legal-repository-document.download-group.x.the-only-birch-document-is-deleted |
| legal-repository-document.download-group.k.empty-input | empty-input | legal-repository-document.download-group.r.nothing-ready-says-so |
| legal-repository-document.download-group.k.deleted-link | deleted-link | legal-repository-document.download-group.r.nothing-ready-says-so |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download-group.t.downloading-n | screen.repository-list.group-download-zip | Downloading N documents from <group> as one .zip file | one .zip of the group's added documents that match the filters and search, In process rows left out | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | n/a: no code yet |
| legal-repository-document.download-group.t.nothing-to-download | screen.repository-list.group-download-zip | Nothing to download yet. | the request gives it for a group whose every document is In process, which no group can be; it shows only when the group's documents went while the list was open | legal-repository-document.download-group.r.nothing-ready-says-so | no |

## 8. Open questions

```question
id: q.legal-repository-document-group-zip-follows-filters
blocks: [legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered]
ask: Download ZIP on a group - does it hold the group's documents shown now (filters and search on), or every document of that group?
options: [the group's documents shown now, with filters and search on, without In process ones; every document of the group, whatever the filters say]
recommended: the group's documents shown now, with filters and search on, without In process ones
default_if_no_answer: the group's documents shown now, with filters and search on, without In process ones
door: two-way
level: edge
who: [product]
status: answered
answer: the first option — pm:request-2026-11-12-repository.md "The group's documents shown now (filters and search on), without In process ones"
```

```question
id: q.legal-repository-document-zip-reads-the-whole-group
blocks: [legal-repository-document.download-group.r.the-zip-reads-the-whole-group]
ask: A group can hold hundreds of documents, and the list loads 25 at a time. How does Download ZIP read the group, and what does the screen do while the .zip is built?
options: [the server reads every matching document with no row limit and builds the .zip, the list stays usable, and a second pick on the same group starts nothing; only the rows loaded on screen go in the .zip; a limit of 200 documents per .zip, with a message when the group has more]
recommended: the server reads every matching document with no row limit and builds the .zip, the list stays usable, and a second pick on the same group starts nothing
default_if_no_answer: the server reads every matching document with no row limit and builds the .zip, the list stays usable, and a second pick on the same group starts nothing
door: two-way
level: edge
who: [engineering]
status: answered
answer: the first option, decided by engineering (Harshal Kotti) on 2026-11-29: the server reads every matching document with no row limit and builds the .zip, the list stays usable, and a second pick on the same group starts nothing. Carried by dec.2026-11-29.the-zip-reads-the-whole-group
```

It is recommended because the card answer names the group's documents, not the rows on screen, and
a .zip cut at the loaded rows would look complete with documents missing.

```question
id: q.legal-repository-document-nothing-to-download-yet
blocks: [legal-repository-document.download-group.r.nothing-ready-says-so]
ask: The request shows "Nothing to download yet." when every document in a group is still In process. Since In process rows now sit at the top of the uploader's list and in no group, that never happens. Should the message stay for a group whose documents were all deleted or erased while the list was open?
options: [yes: it shows when none of the group's documents is left by the time the .zip is built; no: the message goes, and such a group's .zip says its documents are gone]
recommended: yes: it shows when none of the group's documents is left by the time the .zip is built
default_if_no_answer: yes: it shows when none of the group's documents is left by the time the .zip is built
door: two-way
level: edge
who: [product]
status: answered
answer: yes: it shows when none of the group's documents is left by the time the .zip is built — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Yes: it shows when none of the group's documents is left when the .zip is built"
```

```question
id: q.legal-repository-document-zip-file-names
blocks: [legal-repository-document.download-group.r.files-in-the-zip-are-named-apart]
ask: What is the .zip called, and how are two documents of one name told apart inside it (two Acme NDA documents with different counterparties, grouped by Type)?
options: [the .zip is <group>.zip, each file is named after its document, and a second file of one name gets (1) before the extension; each file is named <name> - <counterparty>; the .zip holds one folder per counterparty]
recommended: the .zip is <group>.zip, each file is named after its document, and a second file of one name gets (1) before the extension
default_if_no_answer: the .zip is <group>.zip, each file is named after its document, and a second file of one name gets (1) before the extension
door: two-way
level: edge
who: [product]
status: answered
answer: the .zip is <group>.zip, each file is named after its document, and a second file of one name gets (1) before the extension — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "<group>.zip; each file named after its document; a second file of one name gets (1) before the extension"
```

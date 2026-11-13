---
id: legal-repository-document.download
kind: action
thing: legal-repository-document
verb: domain
title: Download one document
feature: feat.repository-download-and-delete.scope.download
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-list.row-download, screen.repository-details.download]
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

# Download one document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-document-download.md](../../answers/legal-repository-document-download.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user picks Download in a row's ⋯ menu on the list, or Download on a document's details page.
The browser saves the document's stored file, in the format it was stored in, and a message says
which file is coming. Nothing on the document changes, Last updated included. Nothing of this is
built yet (`ours: no-code-yet`).

The file is the one kept on the document, exactly as it arrived
(legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format). A row still In
process is no document yet: its download is refused with "<name> is still being imported."
(legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top). A whole group is
legal-repository-document.download-group.

## 2. Rules

#### legal-repository-document.download.r.the-stored-file-under-the-documents-name · A download gives the stored file under the document's name
**When** a Legal user downloads a document, **the system shall** give the browser the document's stored file, unchanged and in its stored format, named after the document with that format's extension, and show "Downloading <name>.pdf" (or .doc or .docx).

```rule
id: legal-repository-document.download.r.the-stored-file-under-the-documents-name
ears: event
uses: [legal-repository-document.f.file, legal-repository-document.f.file-format, legal-repository-document.f.name]
cases: []
states: [legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-document.download.x.acme-msa-from-the-row, legal-repository-document.download.x.a-numbered-docx-from-the-details-page]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "in the format it was stored in: PDF, DOC or DOCX"
  - pm:request-2026-11-12-repository.md "Downloading <name>.pdf"
  - pm:request-2026-11-12-repository.md "Upload accepts these three, and download gives back the same format."
```

The row menu and the details page give the same file. A document of any status may be downloaded.

## 3. Examples

```example
id: legal-repository-document.download.x.acme-msa-from-the-row
rules: [legal-repository-document.download.r.the-stored-file-under-the-documents-name]
case: happy path
states: [legal-repository-document.s.expired]
given:
  - "Acme MSA" is Expired; it was uploaded as a 14-page signed PDF
when: Raj, a Legal Junior, opens its row's ⋯ menu on the list and picks Download
then:
  - the message reads "Downloading Acme MSA.pdf"
  - the browser saves Acme MSA.pdf, the same 14 pages with their signatures
  - read back: Raj opens the saved file; it is byte for byte the PDF Ana uploaded, and the document's Last updated has not moved
proof: none
```

```example
id: legal-repository-document.download.x.a-numbered-docx-from-the-details-page
rules: [legal-repository-document.download.r.the-stored-file-under-the-documents-name]
case: happy path
states: [legal-repository-document.s.active]
given:
  - "Orbit SOW (1)" was uploaded as a DOCX
when: Meera, a Legal Admin, presses Download on its details page
then:
  - the message reads "Downloading Orbit SOW (1).docx" and the browser saves a DOCX, not a PDF
proof: none
```

## 4. Ripple
None: a download writes nothing and changes no link.

## 5. People part way through
None: a download writes nothing, so nobody waiting on the document is moved.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.download.k.same-time | same-time | n/a: a download writes nothing, so two people downloading at once each get their own copy of the same file; a download while the retention erase runs is legal-repository-document.erase-after-retention.r.a-download-already-started-finishes |
| legal-repository-document.download.k.copy | copy | n/a: the copy goes to the person's own computer and is kept nowhere in the app |
| legal-repository-document.download.k.outside | outside | n/a: the file goes only to the browser of the person who asked; nothing is sent to another system |
| legal-repository-document.download.k.who-may | who-may | legal-repository-document.r.only-legal-roles-use-the-repository |
| legal-repository-document.download.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.download.k.time | time | n/a: the file is given as it is stored at that moment; nothing about it depends on a date |
| legal-repository-document.download.k.changed-while-open | changed-while-open | n/a: the file is read from the store when Download is pressed, and no edit in the app changes a stored file; a field another person changed meanwhile is not in the file |
| legal-repository-document.download.k.empty-input | empty-input | n/a: Download takes no input; it acts on the one document whose row or page it is on |
| legal-repository-document.download.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download.t.downloading-row | screen.repository-list.row-download | Downloading <name>.pdf (or .doc / .docx) | the stored file is saved under the document's name with its stored format's extension | legal-repository-document.download.r.the-stored-file-under-the-documents-name | n/a: no code yet |
| legal-repository-document.download.t.downloading-details | screen.repository-details.download | Downloading <name>.pdf (or .doc / .docx) | the same file as from the row menu | legal-repository-document.download.r.the-stored-file-under-the-documents-name | n/a: no code yet |

## 8. Open questions
None: what a download gives and says is in the request, and a gone document is the delete page's
rule.

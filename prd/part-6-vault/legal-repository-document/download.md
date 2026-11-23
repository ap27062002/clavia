---
id: legal-repository-document.download
kind: action
thing: legal-repository-document
verb: domain
title: Download one document
feature: feat.repository-download-and-delete.scope.download
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-list.row-download, screen.repository-details.download, screen.repository-details.download-document, screen.repository-details.download-certificate]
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
(legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format). A file still
being checked is no document yet and has no row to download from
(legal-repository-import.r.a-file-in-process-shows-in-no-row). A whole group is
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

#### legal-repository-document.download.r.download-offers-the-certificate · On a document with a certificate, the pane's Download offers the document or its certificate
**While** a document has a certificate of completion, **when** a person who can open it presses Download in the document pane, **the system shall** offer "Download document" and "Download certificate"; Download document gives the stored file as legal-repository-document.download.r.the-stored-file-under-the-documents-name says, and Download certificate saves the certificate as a PDF named "<Document name> – Certificate of completion". Anyone who can open the document, a Viewer or an Editor, may download its certificate.

```rule
id: legal-repository-document.download.r.download-offers-the-certificate
ears: complex
uses: [legal-repository-document.f.certificate, legal-repository-document.f.name]
cases: []
states: []
status: decided
decision: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
questions: []
examples: [legal-repository-document.download.x.birch-labs-certificate]
proofs: [proof.repository-details-download-offers-the-certificate]
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Download certificate saves"
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "anyone who can open the document (Viewer or Editor) may download its certificate."
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Pane only (Recommended)"
```

The row menu's Download and a group's Download ZIP give the signed copy only, never the certificate.

#### legal-repository-document.download.r.a-refused-certificate-download-says-why · A refused Download certificate says why, saves nothing and reads the document again
**If** Download certificate is refused because the document no longer holds a certificate of completion, **then the system shall** show "This document has no certificate of completion.", save nothing, and read the document again, so its Download matches what the document now holds: with no certificate left, Download downloads the document at once (legal-repository-document.download.r.download-without-a-certificate-is-direct). A Download certificate on a document already gone is refused with "This document was deleted." as legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends says.

```rule
id: legal-repository-document.download.r.a-refused-certificate-download-says-why
ears: unwanted
uses: [legal-repository-document.f.certificate]
cases: [changed-while-open, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-11-20.a-refused-certificate-download-says-why
questions: []
examples: [legal-repository-document.download.x.certificate-taken-while-the-pane-is-open]
proofs: []
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Download certificate saves"
  - pm:request-2026-11-12-repository.md "Refused with 'This document was deleted.'; the page shows it as deleted with the way back"
```

The message is the server's own reason, shown as it comes. Nothing on the document changes.

#### legal-repository-document.download.r.download-without-a-certificate-is-direct · On a document with no certificate, Download downloads at once
**While** a document has no certificate of completion, **when** a person presses Download in the document pane, **the system shall** download the document at once, with no menu.

```rule
id: legal-repository-document.download.r.download-without-a-certificate-is-direct
ears: complex
uses: [legal-repository-document.f.certificate]
cases: []
states: []
status: decided
decision: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
questions: []
examples: [legal-repository-document.download.x.a-numbered-docx-from-the-details-page]
proofs: [proof.repository-details-download-without-a-certificate-is-direct]
sources:
  - pm:request-2026-11-19-repository-clavia-request-and-certificate.md "download the document at once."
```

## 3. Examples

```example
id: legal-repository-document.download.x.birch-labs-certificate
rules: [legal-repository-document.download.r.download-offers-the-certificate]
case: happy path
states: [legal-repository-document.s.active]
given:
  - "Birch Labs DPA" came from RQ-1042 and holds the envelope's certificate; Ravi is its Viewer
when: Ravi presses Download in the document pane, then Download certificate
then:
  - a menu offers "Download document" and "Download certificate"
  - a PDF named "Birch Labs DPA – Certificate of completion" is saved
  - read back: the row menu's Download on the same document saves only "Birch Labs DPA.pdf", with no menu
proof: none
```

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
rules: [legal-repository-document.download.r.the-stored-file-under-the-documents-name, legal-repository-document.download.r.download-without-a-certificate-is-direct]
case: happy path
states: [legal-repository-document.s.active]
given:
  - "Orbit SOW (1)" was uploaded as a DOCX
when: Meera, a Legal Admin, presses Download on its details page
then:
  - the message reads "Downloading Orbit SOW (1).docx" and the browser saves a DOCX, not a PDF
proof: none
```

```example
id: legal-repository-document.download.x.certificate-taken-while-the-pane-is-open
rules: [legal-repository-document.download.r.a-refused-certificate-download-says-why]
case: changed-while-open
states: [legal-repository-document.s.active]
given:
  - Ravi has "Birch Labs DPA" open in the document pane, and its Download offers "Download certificate"
  - meanwhile the document's certificate of completion is taken away, so it holds none
when: Ravi presses Download, then Download certificate
then:
  - the message reads "This document has no certificate of completion." and no file is saved
  - read back: the pane reads the document again; Download now downloads "Birch Labs DPA.pdf" at once, with no menu, and Last updated has not moved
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
| legal-repository-document.download.k.who-may | who-may | legal-repository-document.r.access-by-source-and-share |
| legal-repository-document.download.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-document.download.k.time | time | n/a: the file is given as it is stored at that moment; nothing about it depends on a date |
| legal-repository-document.download.k.changed-while-open | changed-while-open | n/a: the file is read from the store when Download is pressed, and no edit in the app changes a stored file; a field another person changed meanwhile is not in the file |
| legal-repository-document.download.k.empty-input | empty-input | n/a: Download takes no input; it acts on the one document whose row or page it is on |
| legal-repository-document.download.k.deleted-link | deleted-link | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
| legal-repository-document.download.k.certificate-gone | certificate-gone | legal-repository-document.download.r.a-refused-certificate-download-says-why |
| legal-repository-document.download.k.certificate-file-gone | certificate-file-gone | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download.t.downloading-row | screen.repository-list.row-download | Downloading <name>.pdf (or .doc / .docx) | the stored file is saved under the document's name with its stored format's extension | legal-repository-document.download.r.the-stored-file-under-the-documents-name | n/a: no code yet |
| legal-repository-document.download.t.downloading-details | screen.repository-details.download | Downloading <name>.pdf (or .doc / .docx) | the same file as from the row menu | legal-repository-document.download.r.the-stored-file-under-the-documents-name | n/a: no code yet |
| legal-repository-document.download.t.certificate-file | screen.repository-details.download-certificate | <Document name> – Certificate of completion, saved as a PDF | the envelope's certificate of completion is saved under that name | legal-repository-document.download.r.download-offers-the-certificate | n/a: no code yet |
| legal-repository-document.download.t.downloading-certificate | screen.repository-details.download-certificate | "Downloading <Document name> – Certificate of completion.pdf" | the certificate of completion is saved under that name (dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate), as the document's own download says "Downloading <name>.pdf" | legal-repository-document.download.r.download-offers-the-certificate | n/a: no code yet |
| legal-repository-document.download.t.certificate-refused | screen.repository-details.download-certificate | This document has no certificate of completion. | the server refused the certificate; nothing is saved and the document is read again | legal-repository-document.download.r.a-refused-certificate-download-says-why | n/a: no code yet |

## 8. Open questions
None: what a download gives and says is in the request, a gone document is the delete page's
rule, and a refused certificate download and its message are
dec.2026-11-20.a-refused-certificate-download-says-why.

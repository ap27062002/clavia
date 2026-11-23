---
id: book.answer-legal-repository-document-download
kind: generated
title: What happens when someone does this: Download one document
status: generated
---

# What happens when: Download one document

Action `legal-repository-document.download`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/download.md](../part-6-vault/legal-repository-document/download.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Download" on Document details page (ours: the document pane's header, before ×; while the document has a certificate it opens a menu of screen.repository-details.download-document and screen.repository-details.download-certificate); "Download certificate" on Document details page (ours: the Download menu, second, only while the document has a certificate); "Download document" on Document details page (ours: the Download menu, first, only while the document has a certificate); "Download" on Repository list (ours: the row menu, third item).
- **Where the code starts it:** `screen.repository-list.row-download`, `screen.repository-details.download`, `screen.repository-details.download-document`, `screen.repository-details.download-certificate`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-6-vault/legal-repository-document/download.md](../part-6-vault/legal-repository-document/download.md))

## 2. Rules it follows

#### legal-repository-document.download.r.the-stored-file-under-the-documents-name · A download gives the stored file under the document's name
**When** a Legal user downloads a document, **the system shall** give the browser the document's stored file, unchanged and in its stored format, named after the document with that format's extension, and show "Downloading <name>.pdf" (or .doc or .docx).
- Status: decided.
- Example legal-repository-document.download.x.acme-msa-from-the-row: Given "Acme MSA" is Expired; it was uploaded as a 14-page signed PDF. When Raj, a Legal Junior, opens its row's ⋯ menu on the list and picks Download. Then the message reads "Downloading Acme MSA.pdf"; the browser saves Acme MSA.pdf, the same 14 pages with their signatures; read back: Raj opens the saved file; it is byte for byte the PDF Ana uploaded, and the document's Last updated has not moved.
- Example legal-repository-document.download.x.a-numbered-docx-from-the-details-page: Given "Orbit SOW (1)" was uploaded as a DOCX. When Meera, a Legal Admin, presses Download on its details page. Then the message reads "Downloading Orbit SOW (1).docx" and the browser saves a DOCX, not a PDF.

#### legal-repository-document.download.r.download-offers-the-certificate · On a document with a certificate, the pane's Download offers the document or its certificate
**While** a document has a certificate of completion, **when** a person who can open it presses Download in the document pane, **the system shall** offer "Download document" and "Download certificate"; Download document gives the stored file as legal-repository-document.download.r.the-stored-file-under-the-documents-name says, and Download certificate saves the certificate as a PDF named "<Document name> – Certificate of completion". Anyone who can open the document, a Viewer or an Editor, may download its certificate.
- Status: decided.
- Example legal-repository-document.download.x.birch-labs-certificate: Given "Birch Labs DPA" came from RQ-1042 and holds the envelope's certificate; Ravi is its Viewer. When Ravi presses Download in the document pane, then Download certificate. Then a menu offers "Download document" and "Download certificate"; a PDF named "Birch Labs DPA – Certificate of completion" is saved; read back: the row menu's Download on the same document saves only "Birch Labs DPA.pdf", with no menu.

#### legal-repository-document.download.r.a-refused-certificate-download-says-why · A refused Download certificate says why, saves nothing and reads the document again
**If** Download certificate is refused because the document no longer holds a certificate of completion, **then the system shall** show "This document has no certificate of completion.", save nothing, and read the document again, so its Download matches what the document now holds: with no certificate left, Download downloads the document at once (legal-repository-document.download.r.download-without-a-certificate-is-direct). A Download certificate on a document already gone is refused with "This document was deleted." as legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends says.
- Status: decided.
- Example legal-repository-document.download.x.certificate-taken-while-the-pane-is-open: Given Ravi has "Birch Labs DPA" open in the document pane, and its Download offers "Download certificate"; meanwhile the document's certificate of completion is taken away, so it holds none. When Ravi presses Download, then Download certificate. Then the message reads "This document has no certificate of completion." and no file is saved; read back: the pane reads the document again; Download now downloads "Birch Labs DPA.pdf" at once, with no menu, and Last updated has not moved.

#### legal-repository-document.download.r.download-without-a-certificate-is-direct · On a document with no certificate, Download downloads at once
**While** a document has no certificate of completion, **when** a person presses Download in the document pane, **the system shall** download the document at once, with no menu.
- Status: decided.
- Example legal-repository-document.download.x.a-numbered-docx-from-the-details-page: Given "Orbit SOW (1)" was uploaded as a DOCX. When Meera, a Legal Admin, presses Download on its details page. Then the message reads "Downloading Orbit SOW (1).docx" and the browser saves a DOCX, not a PDF.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **certificate-file-gone**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **certificate-gone**: [legal-repository-document.download.r.a-refused-certificate-download-says-why](../part-6-vault/legal-repository-document/download.md) · A refused Download certificate says why, saves nothing and reads the document again (decided).
- **changed-while-open**: n/a, the file is read from the store when Download is pressed, and no edit in the app changes a stored file; a field another person changed meanwhile is not in the file.
- **copy**: n/a, the copy goes to the person's own computer and is kept nowhere in the app.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Download takes no input; it acts on the one document whose row or page it is on.
- **outside**: n/a, the file goes only to the browser of the person who asked; nothing is sent to another system.
- **same-time**: n/a, a download writes nothing, so two people downloading at once each get their own copy of the same file; a download while the retention erase runs is legal-repository-document.erase-after-retention.r.a-download-already-started-finishes.
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, the file is given as it is stored at that moment; nothing about it depends on a date.
- **who-may**: [legal-repository-document.r.access-by-source-and-share](../part-6-vault/legal-repository-document/00-about.md) · Who sees a document: Legal Admin, its owner, its Viewers, and every Legal user when General access is Everyone (decided).

## 8. Where the screen says something else

- screen.repository-list.row-download shows: Downloading <name>.pdf (or .doc / .docx). What really happens: the stored file is saved under the document's name with its stored format's extension (rule [legal-repository-document.download.r.the-stored-file-under-the-documents-name](../part-6-vault/legal-repository-document/download.md)).
- screen.repository-details.download shows: Downloading <name>.pdf (or .doc / .docx). What really happens: the same file as from the row menu (rule [legal-repository-document.download.r.the-stored-file-under-the-documents-name](../part-6-vault/legal-repository-document/download.md)).
- screen.repository-details.download-certificate shows: <Document name> – Certificate of completion, saved as a PDF. What really happens: the envelope's certificate of completion is saved under that name (rule [legal-repository-document.download.r.download-offers-the-certificate](../part-6-vault/legal-repository-document/download.md)).
- screen.repository-details.download-certificate shows: "Downloading <Document name> – Certificate of completion.pdf". What really happens: the certificate of completion is saved under that name (dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate), as the document's own download says "Downloading <name>.pdf" (rule [legal-repository-document.download.r.download-offers-the-certificate](../part-6-vault/legal-repository-document/download.md)).
- screen.repository-details.download-certificate shows: This document has no certificate of completion.. What really happens: the server refused the certificate; nothing is saved and the document is read again (rule [legal-repository-document.download.r.a-refused-certificate-download-says-why](../part-6-vault/legal-repository-document/download.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.erase-after-retention.r.a-download-already-started-finishes](../part-6-vault/legal-repository-document/erase-after-retention.md) · A download already under way when the erase runs finishes (unknown; open: q.legal-repository-document-erase-during-a-download).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.access-by-source-and-share](../part-6-vault/legal-repository-document/00-about.md) · Who sees a document: Legal Admin, its owner, its Viewers, and every Legal user when General access is Everyone (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-document-erase-during-a-download](../part-6-vault/legal-repository-document/erase-after-retention.md) (two-way door, open): A person is downloading a document, or a .zip that holds it, at the moment the timer erases it. What happens? If no answer: a download already under way finishes, and one asked for after the erase is refused as deleted.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

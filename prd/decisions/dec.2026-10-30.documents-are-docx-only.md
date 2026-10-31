---
id: dec.2026-10-30.documents-are-docx-only
kind: decision
title: A request takes only Word .docx documents, as a new document and as a new version
status: agreed
---

# A request takes only Word .docx documents, as a new document and as a new version

## 1. Question
The Documents tab, the new-version items on a document's menu and the New Request dialog's Their paper all offered the same list of formats (Word .docx and .doc, PDF, rich text, plain text and OpenDocument), and `Legal Document | Add` took any of them. What the app does with a document after it lands — the editable doc, the versions, Compare, the redline — is built around a Word .docx. Should a request go on taking every format, or only the one the editing is built for? Ticket LB-192 ("Intake | Documents tab | support only docx documents") asked it.

## 2. Choice

```decision
id: dec.2026-10-30.documents-are-docx-only
question: Which files may be added to a request as a document or as a new version of one?
options: [only Word .docx, as a new document and as a new version, refused on the screen and on the server, with what is already stored left as it is; every format the pickers offered before (.docx, .doc, .pdf, .rtf, .txt, .odt); .docx and .pdf, the pdf as a read-only document]
chosen: only Word .docx, as a new document and as a new version, refused on the screen and on the server, with what is already stored left as it is
reason: aligned with the docx editing the app supports. The owner answered on 2026-10-30, pm:answers.md:91 "yes it is aligned with the docx we will only take that", and confirmed the scope point by point in the same chat: pm:answers.md:91 "a new version of an existing document must be a .docx too", pm:answers.md:91 "only new uploads and new versions are restricted, so nothing stored is changed or deleted", and pm:answers.md:91 "it is enforced on the screen and on the server"
door: two-way
decided_by: Sujal Aggarwal
date: 2026-10-30
answers: [q.legal-document-only-docx]
changes: [legal-document.r.a-document-and-each-version-is-a-docx-file, legal-document.r.a-stored-document-in-another-format-stays-as-it-is, legal-document.add.r.refuses-a-file-that-is-not-a-docx, legal-document.add.t.only-docx, legal-document.add.t.their-paper-hint]
may_change_if: the app learns to edit, compare and redline another format, or people need to put a signed PDF on a request as a record of what was signed
```

## 3. Why
It is a two-way door: it changes no stored data and deletes nothing. Every document already on a request stays exactly where it is, in whatever format it was added, listed and downloadable as before; only what is added from now on is tested. Taking the rule off later is a change to one check on the screen and one on the server.

**Where the rule lives.** On the document record, [legal-document.r.a-document-and-each-version-is-a-docx-file](../part-4-requests/legal-document/00-about.md) and [legal-document.r.a-stored-document-in-another-format-stays-as-it-is](../part-4-requests/legal-document/00-about.md). What is refused, in what words and on which controls is written once, on [legal-document.add](../part-4-requests/legal-document/add.md): this ticket wrote that page because a screen-text row can only live on an action page.

**Both sides refuse, with the same words.** The screen refuses before it uploads anything, so a refused file never reaches storage. The server refuses too, as the first step of `Legal Document | Add`, so the chat agent or a call made without the screen is refused the same way and nothing is written. What is built today is on legal-document.add.r.refuses-a-file-that-is-not-a-docx.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).

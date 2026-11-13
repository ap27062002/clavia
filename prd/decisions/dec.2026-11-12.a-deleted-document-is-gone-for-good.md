---
id: dec.2026-11-12.a-deleted-document-is-gone-for-good
kind: decision
title: A deleted document is gone for good once Undo is off screen
status: agreed
---

# A deleted document is gone for good once Undo is off screen

## 1. Question
Delete removes a document from the list and shows a message with Undo. While that message shows, Undo brings it back. Is the document gone for good once the message goes, or can it still be brought back?

## 2. Choice

```decision
id: dec.2026-11-12.a-deleted-document-is-gone-for-good
question: Is a deleted document gone for good once the Undo message disappears?
options: [yes: the delete is sent when the message goes, and the document, its custom fields, its import and its stored file are gone for good; no: it is kept hidden and can be restored later]
chosen: yes: the delete is sent when the message goes, and the document, its custom fields, its import and its stored file are gone for good
reason: Hitansh Chandra answered Yes in chat on 2026-11-12 to the question pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?". A document is the company's record of what was signed, and he chose that a delete leaves no copy behind.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-document-delete-is-for-good]
changes: [legal-repository-document.delete.r.gone-for-good-once-the-message-goes, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.delete~legal-repository-field.l.document, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete~legal-repository-document.s.past-retention, legal-repository-field.l.document, legal-repository-import.l.document, legal-repository-document.delete.t.dialog]
may_change_if: a restore is asked for, or a law asks that a deleted contract be kept
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: deleting data. There is no restore action. Undo keeps the document by never sending the delete. Where the file lives is still q.legal-repository-document-where-files-are-stored, for the developers; this decision says only that it goes with the document.

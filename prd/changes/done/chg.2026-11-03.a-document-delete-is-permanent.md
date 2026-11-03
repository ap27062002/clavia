---
id: chg.2026-11-03.a-document-delete-is-permanent
kind: change
title: A document's delete is permanent and a Legal role's only; a request's delete is a legal admin's only on the server
status: done
---

# A document's delete is permanent and a Legal role's only; a request's delete is a legal admin's only on the server

## 1. Why
LB-329. `Legal Document | Change` (6add049ef14ba609d4f9200e) only set a removed flag, tested nobody and kept a restore, against legal-document.r.a-documents-own-delete-is-permanent. Naman Kumar answered what the book had left open on 2026-11-03 (dec.2026-11-03.a-document-delete-is-permanent-and-legal-only), and both automations were changed and deployed on orbit the same day: `Legal Document | Change` deletes for good and is a Legal role's only, and `Legal Intake | Delete Request` (6ae43df83687116aedfd403d) refuses anyone but a legal admin, the PM's answer to q.obj-lb-request-delete-who-may. The screens are behind (`f.2026-11-03-delete-screen-is-behind-the-server`).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.delete.r.only-legal-may-delete | added | part-4-requests/legal-document/delete.md | the server refuses anyone without a Legal role |
| legal-document.delete.r.a-delete-takes-the-threads-and-the-row | added | part-4-requests/legal-document/delete.md | replaces todays-delete-sets-a-flag-and-the-toast-offers-undo |
| legal-document.delete.r.nothing-brings-a-deleted-document-back | added | part-4-requests/legal-document/delete.md | replaces undo-is-the-only-way-back-and-has-no-control-of-its-own |
| legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first | added | part-4-requests/legal-document/delete.md | decided, screen owed |
| legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete | changed | part-4-requests/legal-document/delete.md | only documents the old flag hid |
| legal-document.delete.r.the-decided-rule-is-permanent-not-this | changed | part-4-requests/legal-document/delete.md | the server half is built |
| dec.2026-11-03.a-document-delete-is-permanent-and-legal-only | added | decisions/ | the one-way door |
| legal-document.conflict.delete-is-a-flag, legal-document.conflict.change-tests-nobody | changed | part-4-requests/legal-document/00-about.md | settled and built |
| legal-request.l.main-document | changed | part-4-requests/legal-request/00-about.md | a document delete clears it |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.a-document-delete-is-permanent
why: a document's delete was built as decided, and what the book had left open was answered
decisions: [dec.2026-11-03.a-document-delete-is-permanent-and-legal-only]
added: [legal-document.delete.r.only-legal-may-delete, legal-document.delete.r.a-delete-takes-the-threads-and-the-row, legal-document.delete.r.nothing-brings-a-deleted-document-back, legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first, dec.2026-11-03.a-document-delete-is-permanent-and-legal-only]
changed: [legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete, legal-document.delete.r.the-decided-rule-is-permanent-not-this, legal-document.conflict.delete-is-a-flag, legal-document.conflict.change-tests-nobody, legal-request.l.main-document, legal-document.delete~legal-comment.l.document, legal-document.delete~legal-request.l.main-document]
removed: []
```

The rows are on their pages.

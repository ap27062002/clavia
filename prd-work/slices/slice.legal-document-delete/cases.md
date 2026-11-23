---
id: cases.legal-document-delete
kind: cases
slice: slice.legal-document-delete
change: chg.2026-11-24.deleted-document-leaves-the-tab
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.legal-document-delete

## 1. What changes
a deleted document must leave the Documents tab without a reload (seed:f-2026-11-21-a-deleted)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.delete | legal-document | delete | chg names legal-document.delete.k.changed-while-open | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.delete~legal-comment.l.document | ripple | legal-comment.l.document | cascade | cascade | the change only hides the deleted id on the request page after the delete answers, so the server still deletes every comment thread before the row; see legal-document.delete.r.a-delete-takes-the-threads-and-the-row | none | two-way | see legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-document.delete~legal-request.l.main-document | ripple | legal-request.l.main-document | clear | clear | the change does not touch this link: the server still clears mainDocumentId when it named the deleted document, and the screen filter only drops the id from the Documents tab list; see legal-document.delete.r.a-delete-takes-the-threads-and-the-row | none | two-way | see legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-document.delete~legal-email.l.document | ripple | legal-email.l.document | keep | keep | the change does not touch this link: the filter runs only on the documents read, so an email sent or drafted from the document keeps naming it; see legal-email.r.an-email-outlives-its-document | none | two-way | see legal-email.r.an-email-outlives-its-document |
| legal-document.delete~legal-email.l.attachment-document | ripple | legal-email.l.attachment-document | keep | keep | the change does not touch this link: the filter runs only on the documents read, so an email attachment list keeps naming the deleted document; see legal-email.r.an-email-outlives-its-document | none | two-way | see legal-email.r.an-email-outlives-its-document |
| legal-document.delete~legal-document.l.artifact | ripple | legal-document.l.artifact | cascade | cascade | the change does not touch this link: the app handle to each version doc still goes with the row on the server, and the copies wait for a platform purge; see legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | none | two-way | see legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.delete.k.deleted-on-show | other | screen.request-page.doc-row | nothing | clear | after the change the pane drops the deleted document at the ok answer, because docs is built from the filtered rows, and shows the first document left or the empty state while the address keeps naming the deleted id, which the page reads as no match; see hp.deleted-doc-on-show and legal-document.delete.k.changed-while-open | none | two-way | fe:clavia/intake/RequestPage.tsx "docs.find((d) => d.id === docId) ?? docs[0]" |

## 8. Questions
None: no questions yet.

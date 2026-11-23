---
id: cases.legal-request-delete
kind: cases
slice: slice.legal-request-delete
change: chg.2026-11-24.legal-request-delete-assignee
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.legal-request-delete

## 1. What changes
the PM let the assignee delete the request assigned to them on 2026-11-23, and the code and the book's screen rows still said a legal admin alone

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-request.delete | legal-request | delete | chg names legal-request.delete.r.only-a-legal-admin-may-delete | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-request.delete~legal-activity.l.request | ripple | legal-activity.l.request | cascade | cascade | The change widens only who reaches the action, not what it takes: an assignee's delete takes every thread line in the same run, as a legal admin's does. | none | two-way | see legal-request.delete.r.takes-the-thread |
| legal-request.delete~legal-document.l.request | ripple | legal-document.l.request | cascade | cascade | The change widens only who reaches the action: an assignee's delete takes every document with its versions, and a contract opened from the request still refuses it. | none | two-way | see legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.delete~legal-comment.l.request | ripple | legal-comment.l.request | cascade | cascade | The change widens only who reaches the action: an assignee's delete takes every comment on the request's documents, as before. | none | two-way | see legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract |
| legal-request.delete~legal-email.l.request | ripple | legal-email.l.request | keep | keep | The change does not touch this link: the request's emails stay readable after the request is gone, whoever ran the delete. | none | two-way | see legal-email.r.an-email-survives-its-request |
| legal-request.delete~legal-repository-document.l.request | ripple | legal-repository-document.l.request | cascade | cascade | The change does not move this answer: the decided rule takes the signed Repository copy with the request, whoever deletes it; ours: no-code-yet, since Delete Request v24 never reads the Repository table and the dialog has no Repository warning (hp.repository-copy-not-built, Atlas LB-781). | none | two-way | see legal-request.delete.r.also-deletes-the-repository-copy |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-request.delete.k.part-done-by-an-assignee | other | legal-request.delete | none | keep | A part-done run started by an assignee keeps the request row with its assignee, as one started by a legal admin does, so the same assignee or a legal admin can run it again to finish it; q.legal-request-delete-is-not-atomic is answered as the developers' call and the PM chose the wider reach with that note shown (dec.2026-11-23.the-assignee-may-delete-the-request-assigned-to-them). | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json "so the request itself was kept" |
| legal-request.delete.k.reassigned-before-the-call | other | legal-request.delete | none | block | The server reads the request's assignee when the call arrives, so a Delete drawn before the request was handed on is refused with the book's words and nothing goes; once that test has passed, the run finishes. | none | two-way | be:docs/access-rollout/ledger.json "v24: a legal admin or the assignee" |

## 8. Questions
None: no questions yet.

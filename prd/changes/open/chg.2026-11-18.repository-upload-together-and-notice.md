---
id: chg.2026-11-18.repository-upload-together-and-notice
kind: change
title: An upload's files show in the list together when it ends; the card hides with ×, a notice says when it ends; a Clavia document with no Legal assignee has no owner
status: draft
---

# An upload's files show in the list together when it ends; the card hides with ×, a notice says when it ends; a Clavia document with no Legal assignee has no owner

## 1. Why
Hitansh Chandra sent a brief on 2026-11-18 from his design review of the board and Atlas LB-906, and
settled its open points in chat the same day
(prd-work/pm/request-2026-11-18-repository-upload-together-and-notice.md).
dec.2026-11-18.files-appear-together-at-the-end and dec.2026-11-18.upload-card-hides-and-notifies
hold it. On 2026-11-17 he also confirmed who owns a Clavia document whose request has no Legal
assignee; dec.2026-11-18.a-clavia-document-with-no-legal-assignee-has-no-owner holds it. Two
examples that still named the old Counterparty dropdown lose those words.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.r.passed-files-are-added-together-at-the-end | changed | part-6-vault/legal-repository-import/00-about.md | was each-file-is-added-as-it-passes: added as it passes, shown together at the end; a retry is its own batch |
| legal-repository-import.r.a-file-in-process-shows-in-no-row | changed | part-6-vault/legal-repository-import/00-about.md | also a passed file while its batch runs |
| legal-repository-import.r.progress-is-one-card-per-batch | changed | part-6-vault/legal-repository-import/00-about.md | the round × and its tooltip; time left without "We'll notify you" |
| legal-repository-import.r.hiding-the-card | added | part-6-vault/legal-repository-import/00-about.md | the × hides the card until the batch ends |
| legal-repository-import.r.the-card-shows-on-the-list-only | changed | part-6-vault/legal-repository-import/00-about.md | any page or tab; a hidden card stays hidden |
| legal-repository-import.r.the-upload-notice | added | part-6-vault/legal-repository-import/00-about.md | "Upload process completed · Check status" |
| legal-repository-import.r.cancel-adds-nothing | changed | part-6-vault/legal-repository-import/00-about.md | takes back unseen documents; no notice |
| legal-repository-import.r.the-failed-files-summary-words | changed | part-6-vault/legal-repository-import/00-about.md | fixed height, failures first, five then View all, marks, " · M failed" |
| legal-repository-import.check.r.a-pass-starts-the-add | changed | part-6-vault/legal-repository-import/check.md | the list shows the document when the batch ends |
| legal-repository-document.f.owner | changed | part-6-vault/legal-repository-document/00-about.md | may be empty for a Clavia document |
| legal-repository-document.r.no-owner-without-a-legal-assignee | added | part-6-vault/legal-repository-document/00-about.md | no owner without a Legal assignee |
| legal-repository-document.r.a-clavia-documents-viewers-are-copied-once | changed | part-6-vault/legal-repository-document/00-about.md | points at the no-owner rule |
| legal-repository-document.add.r.sets-the-owner-and-who-may-see-it | changed | part-6-vault/legal-repository-document/add.md | points at the no-owner rule |
| q.legal-repository-document-how-a-legal-admin-sets-an-owner | added | part-6-vault/legal-repository-document/00-about.md | answered: no one sets an owner later |
| feat.repository-add.scope.progress | changed | part-6-vault/feature-repository-add.md | the ×, the notice, files shown at the end |
| feat.repository-add.scope.failed-files-summary | changed | part-6-vault/feature-repository-add.md | marks, five files then View all, retry as its own batch |
| screen.repository-upload-notice | added | screens/part-6-vault.md | the notice, with status and × |
| screen.repository-upload-progress.hide | added | screens/part-6-vault.md | the card's round × |
| screen.repository-upload-details.view-all | added | screens/part-6-vault.md | View all N files / Show fewer |
| feat.repository-list.scope.in-process-rows | changed | part-6-vault/feature-repository-list.md | joins the list when its upload ends |
| word.in-process | changed | part-0-front/glossary.md | a row when its upload ends |
| legal-repository-import.check.x.alpen-msa-passes | changed | part-6-vault/legal-repository-import/check.md | joins the list when the upload ends |
| screen.repository-upload-details.reason | changed | screens/part-6-vault.md | the reason mark |

## 3. New and changed rows in full

```change
id: chg.2026-11-18.repository-upload-together-and-notice
why: Hitansh Chandra's 18 Nov brief and chat answers on when uploaded files show, the card's ×, the notice and Upload details, and his 17 Nov answer on a Clavia document's owner
decisions: [dec.2026-11-18.files-appear-together-at-the-end, dec.2026-11-18.upload-card-hides-and-notifies, dec.2026-11-18.a-clavia-document-with-no-legal-assignee-has-no-owner]
added: [legal-repository-import.r.hiding-the-card, legal-repository-import.r.the-upload-notice, legal-repository-import.x.priya-hides-the-card, legal-repository-import.x.the-notice-on-intake, legal-repository-import.x.the-notice-on-the-list, legal-repository-import.x.no-notice-with-the-card-open, legal-repository-document.r.no-owner-without-a-legal-assignee, legal-repository-document.x.signed-while-unassigned, q.legal-repository-document-how-a-legal-admin-sets-an-owner, screen.repository-upload-notice, screen.repository-upload-notice.status, screen.repository-upload-notice.close, screen.repository-upload-progress.hide, screen.repository-upload-details.view-all]
changed: [legal-repository-import.r.passed-files-are-added-together-at-the-end, legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.the-card-shows-on-the-list-only, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.check.r.a-pass-starts-the-add, legal-repository-import.check~legal-repository-import.l.document, legal-repository-document.f.owner, legal-repository-document.r.a-clavia-documents-viewers-are-copied-once, legal-repository-document.add.r.sets-the-owner-and-who-may-see-it, feat.repository-add.scope.progress, feat.repository-add.scope.failed-files-summary, feat.repository-list.scope.in-process-rows, word.in-process, legal-repository-import.check.x.alpen-msa-passes, screen.repository-upload-details.reason]
removed: []
```

proofs.md is write-proofs' own: rows for the new and changed rules wait for its next run.

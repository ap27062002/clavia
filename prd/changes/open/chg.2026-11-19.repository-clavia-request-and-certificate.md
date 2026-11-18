---
id: chg.2026-11-19.repository-clavia-request-and-certificate
kind: change
title: A Clavia document keeps its Intake request, shown as a link, and the envelope's certificate, downloadable from the details page
status: draft
---

# A Clavia document keeps its Intake request, shown as a link, and the envelope's certificate, downloadable from the details page

## 1. Why
Hitansh Chandra's brief of 2026-11-19 and two cards
(prd-work/pm/request-2026-11-19-repository-clavia-request-and-certificate.md). dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate holds it.

Backend work this needs:
- when a Clavia document lands, store the request's id in `request` and the envelope's certificate
  of completion in `certificate`, beside the signed copy (legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate);
- Get returns the request's number, whether it still exists, whether the reader may open it, and
  whether the document has a certificate (legal-repository-document.r.the-read-says-what-the-request-is);
- a download of the certificate, for anyone who can open the document;
- a delete, a request delete and the retention erase take the certificate with the document;
- no backfill for Clavia documents that landed before 2026-11-19.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.f.request | added | part-6-vault/legal-repository-document/00-about.md | the request id, Clavia only |
| legal-repository-document.l.request | added | part-6-vault/legal-repository-document/00-about.md | link to legal-request |
| legal-repository-document.f.certificate | added | part-6-vault/legal-repository-document/00-about.md | the certificate file, personal |
| legal-repository-document.f.envelope-id | changed | part-6-vault/legal-repository-document/00-about.md | no longer says there is no request link |
| legal-repository-document.r.nine-document-fields-in-order | changed | part-6-vault/legal-repository-document/00-about.md | Request above Source on a Clavia document |
| legal-repository-document.r.a-clavia-document-shows-its-request | added | part-6-vault/legal-repository-document/00-about.md | the Request field, a link in a new tab |
| legal-repository-document.r.no-access-to-the-request-shows-a-message | added | part-6-vault/legal-repository-document/00-about.md | the no-access message |
| legal-repository-document.r.an-older-clavia-document-has-no-request | added | part-6-vault/legal-repository-document/00-about.md | — before 19 Nov |
| legal-repository-document.r.the-read-says-what-the-request-is | added | part-6-vault/legal-repository-document/00-about.md | what Get returns |
| legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | added | part-6-vault/legal-repository-document/add.md | stored when it lands |
| legal-repository-document.download.r.download-offers-the-certificate | added | part-6-vault/legal-repository-document/download.md | the pane's menu |
| legal-repository-document.download.r.download-without-a-certificate-is-direct | added | part-6-vault/legal-repository-document/download.md | no menu without one |
| legal-repository-document.download.t.certificate-file | added | part-6-vault/legal-repository-document/download.md | the certificate's file name |
| legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | changed | part-6-vault/legal-repository-document/delete.md | takes the certificate too |
| legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | changed | part-6-vault/legal-repository-document/erase-after-retention.md | erases the certificate too |
| legal-repository-import.r.one-import-per-signed-document | changed | part-6-vault/legal-repository-import/00-about.md | linked to its request, with the certificate |
| legal-repository-import.x.an-envelope-with-two-documents | changed | part-6-vault/legal-repository-import/00-about.md | each document holds its request |
| legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two | changed | part-6-vault/legal-repository-import/add-signed-in-clavia.md | each document holds RQ-1042 |
| legal-request.delete~legal-repository-document.l.request | added | part-4-requests/legal-request/delete.md | cascade: the document goes with the request |
| legal-request.delete.r.also-deletes-the-repository-copy | changed | part-4-requests/legal-request/delete.md | the document now holds its request; the certificate goes too |
| legal-repository-document.keep.seven-years-after-expiry | changed | part-6-vault/legal-repository-document/00-about.md | names the certificate |
| feat.repository-details.scope.document-fields | changed | part-6-vault/feature-repository-details.md | Request above Source |
| legal-repository-document.conflict.counterparty-name-key | added | part-6-vault/legal-repository-document/00-about.md | same key, two meanings |
| feat.repository-add.scope.signed-in-clavia | changed | part-6-vault/feature-repository-add.md | linked to its request |
| screen.repository-details.request | added | screens/part-6-vault.md | the Request field |
| screen.repository-details.download | changed | screens/part-6-vault.md | a menu while there is a certificate |
| screen.repository-details.download-document | added | screens/part-6-vault.md | menu item |
| screen.repository-details.download-certificate | added | screens/part-6-vault.md | menu item |
| proof.repository-clavia-an-envelope-of-two-lands-once | changed | proofs.md | each document holds its request and the certificate |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.repository-clavia-request-and-certificate
why: Hitansh Chandra's 19 Nov brief: a Clavia document keeps its Intake request and the envelope's certificate
decisions: [dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate]
added: [legal-repository-document.f.request, legal-repository-document.l.request, legal-repository-document.f.certificate, legal-repository-document.r.a-clavia-document-shows-its-request, legal-repository-document.r.no-access-to-the-request-shows-a-message, legal-repository-document.r.an-older-clavia-document-has-no-request, legal-repository-document.r.the-read-says-what-the-request-is, legal-repository-document.x.birch-labs-shows-its-request, legal-repository-document.x.ravi-cannot-open-rq-1042, legal-repository-document.x.an-older-clavia-document, legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate, legal-repository-document.download.r.download-offers-the-certificate, legal-repository-document.download.r.download-without-a-certificate-is-direct, legal-repository-document.download.x.birch-labs-certificate, legal-repository-document.download.t.certificate-file, legal-request.delete~legal-repository-document.l.request, legal-repository-document.conflict.counterparty-name-key, screen.repository-details.request, screen.repository-details.download-document, screen.repository-details.download-certificate]
changed: [legal-repository-document.f.envelope-id, legal-repository-document.r.nine-document-fields-in-order, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention, legal-repository-import.r.one-import-per-signed-document, legal-repository-import.x.an-envelope-with-two-documents, feat.repository-add.scope.signed-in-clavia, screen.repository-details.download, proof.repository-clavia-an-envelope-of-two-lands-once, legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two]
removed: []
```

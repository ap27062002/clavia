---
id: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
kind: decision
title: A Clavia document keeps a link to its Intake request and the envelope's certificate of completion
status: agreed
---

# A Clavia document keeps a link to its Intake request and the envelope's certificate of completion

## 1. Question
dec.2026-11-12.one-repository-document-per-signed-document gave a Clavia document no link to its
request and left DocuSign's certificate of completion with the request only. Should the document
keep its request, and its certificate?

## 2. Choice

```decision
id: dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate
question: Does a Clavia document keep a link to its Intake request, and the envelope's certificate of completion?
options: [both: a Request field linking the request, and the certificate as a separate file downloadable from the details page | the request link only | neither, as on 12 Nov]
chosen: both: a Request field linking the request, and the certificate as a separate file downloadable from the details page
reason: Hitansh Chandra wrote it in his brief of 2026-11-19, pm:request-2026-11-19-repository-clavia-request-and-certificate.md "(1) the document keeps a link to its Intake request;" and pm:request-2026-11-19-repository-clavia-request-and-certificate.md "(2) the envelope's certificate of completion is also kept with the document, as a separate file that can be downloaded."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-19
answers: []
changes: [legal-repository-document.f.request, legal-repository-document.l.request, legal-repository-document.f.certificate, legal-repository-document.f.envelope-id, legal-repository-import.r.one-import-per-signed-document, legal-repository-import.x.an-envelope-with-two-documents, legal-repository-document.r.nine-document-fields-in-order, legal-repository-document.r.a-clavia-document-shows-its-request, legal-repository-document.r.no-access-to-the-request-shows-a-message, legal-repository-document.r.an-older-clavia-document-has-no-request, legal-repository-document.r.the-read-says-what-the-request-is, legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate, legal-repository-document.download.r.download-offers-the-certificate, legal-repository-document.download.r.download-without-a-certificate-is-direct, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention, feat.repository-add.scope.signed-in-clavia, screen.repository-details.request, screen.repository-details.download, screen.repository-details.download-document, screen.repository-details.download-certificate, proof.repository-clavia-an-envelope-of-two-lands-once, legal-repository-import.add-signed-in-clavia.x.an-envelope-of-two, legal-repository-document.delete.t.dialog, legal-repository-document.delete~legal-repository-document.s.past-retention, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.download.t.certificate-file, legal-repository-document.erase-after-retention~legal-repository-document.s.past-retention, legal-repository-document.erase-after-retention~legal-repository-import.l.document, legal-repository-import.l.document, legal-request.delete~legal-repository-document.l.request, legal-repository-document.conflict.counterparty-name-key, legal-request.delete.r.also-deletes-the-repository-copy, legal-request.delete.t.menu-item, legal-request.delete.t.row-item, legal-repository-document.keep.seven-years-after-expiry, feat.repository-details.scope.document-fields]
may_change_if: the PM team wants the certificate in the row menu or a group's ZIP, or a backfill for older Clavia documents
```

## 3. Why
Hitansh Chandra decided this for the PM team on 2026-11-19
(prd-work/pm/request-2026-11-19-repository-clavia-request-and-certificate.md, the brief and two
cards). It is one-way: it adds two stored fields, one of them personal.

It partly replaces dec.2026-11-12.one-repository-document-per-signed-document. Kept: one Repository
document per document in the envelope, named as the request's document, its main file DocuSign's
signed copy without the certificate page. Changed: the document keeps its request, and the
certificate as a separate file. The request keeps its own copy of the certificate as before.

In plain words:
- a Clavia document shows a Request field above Source, the request's number as a link that opens
  it in Intake in a new tab; "You don't have access to <request number>." for someone who may not
  open it; "—" for a document that landed before 19 Nov;
- the details page's Download offers "Download document" and "Download certificate" when the
  document has a certificate, and downloads at once when it has none; the row menu and a group's
  ZIP stay signed copy only;
- anyone who can open the document may download its certificate;
- no backfill for documents that landed before 19 Nov;
- deleting the request still deletes its Repository document (Atlas LB-781), so no "Request
  deleted" state is kept: answered "Deleted with request" on a card.

The certificate going with its document on a delete or the retention erase is the book's own default
(`ours: yes`), not part of the brief.

---
id: dec.2026-11-19.legal-repository-document-delete-erases-the-certificate
kind: decision
title: A Repository delete and the 7-year erase take a Clavia document's certificate with it, for good
status: agreed
---

# A Repository delete and the 7-year erase take a Clavia document's certificate with it, for good

## 1. Question
Since dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate a Clavia document
keeps its envelope's DocuSign certificate of completion (legal-repository-document.f.certificate), a
personal file naming the signers, their emails and their IPs. The PM's brief of 19 Nov did not say
what happens to it when a Repository document is deleted, or erased 7 years after it expires; the book
held "it goes with the document" only as its own `ours: yes` note. Should a Repository delete and the
retention erase take the document's certificate with it, for good?
(q.legal-repository-document-delete-erases-the-certificate, asked on Atlas LB-926.)

## 2. Choice

```decision
id: dec.2026-11-19.legal-repository-document-delete-erases-the-certificate
question: When a Repository document is deleted, or erased 7 years after it expires, does its certificate of completion go with it for good?
options: [yes, the certificate goes with the document for good | no, the certificate is kept after the document is gone]
chosen: yes, the certificate goes with the document for good
reason: the person's answer on Atlas LB-926, pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase. The Intake request keeps its own copy."
door: one-way
decided_by: person: Hitansh Chandra, 2026-11-19
date: 2026-11-19
answers: [q.legal-repository-document-delete-erases-the-certificate]
cases: [legal-repository-document.delete.k.takes-the-certificate, legal-repository-document.erase-after-retention.k.takes-the-certificate, legal-repository-document.delete.k.stops-part-way-between-the-two-files]
row_answer: cascade
changes: [legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention, legal-repository-document.f.certificate, legal-repository-document.keep.seven-years-after-expiry, legal-repository-import.l.document]
rule_text:
- legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file: When a document is deleted, the system shall delete the document row with the list of custom fields it holds, the import it came from, its stored file and, for a Clavia document, its certificate of completion, together and for good, so nothing of the document is left to open, find, list or download; the Intake request keeps its own copy of the certificate.
- legal-repository-document.erase-after-retention.r.erases-what-is-past-retention: When the retention timer runs, the system shall erase every document for which legal-repository-document.c.past-retention holds at that moment, however many there are, and with each one its custom fields, its import, its stored file and, for a Clavia document, its certificate of completion, for good; the Intake request keeps its own copy of the certificate.
may_change_if: the PM team later asks for the certificate to outlive its Repository document, or makes the 7-year keep a setting
```

## 3. Why
Hitansh Chandra answered on Atlas LB-926 on 2026-11-19, picking the recommended option: the
certificate goes with the document for good, on a delete and on the 7-year retention erase, and the
Intake request keeps its own copy (legal-request.r.the-certificate-stays-beside-the-signed-copy,
kept for as long as the request). This turns the book's own `ours: yes` note on the field, the delete
and the erase into a person's decision, and matches "gone for good"
(dec.2026-11-12.a-deleted-document-is-gone-for-good) and the field being marked personal.

How the certificate is taken when a delete stops part way follows the existing part-way rules
(legal-repository-document.delete.r.a-delete-that-stops-part-way,
legal-repository-document.erase-after-retention.r.a-run-that-stops-part-way): the certificate is one
more stored file of the document, so a retry or the next run still finds it from the document row.
Where Repository files are stored (q.legal-repository-document-where-files-are-stored, still open with
engineering) decides how the file is erased, not whether.

---
id: dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document
kind: decision
title: Each Repository document of an envelope keeps its own copy of the envelope's one certificate
status: agreed
---

# Each Repository document of an envelope keeps its own copy of the envelope's one certificate

## 1. Question
One envelope signed with two documents (say "Mutual NDA" and "DPA") has one DocuSign certificate of
completion, but becomes two Repository documents (dec.2026-11-12.one-repository-document-per-signed-document),
each with its own delete and its own 7-year erase. Should each document keep its own copy of the
certificate, or should both share one file?
(q.legal-repository-document-certificate-one-copy-per-document, asked on Atlas LB-926.)

## 2. Choice

```decision
id: dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document
question: An envelope with two documents has one certificate but becomes two Repository documents. Does each document keep its own copy of the certificate, or do both share one file?
options: [one copy per document, so deleting one leaves the other's certificate | one shared file, kept until the last of the documents is gone]
chosen: one copy per document, so deleting one leaves the other's certificate
reason: the person's answer on Atlas LB-926, pm:answers.md "2: A. One copy per document. DocuSign gives one certificate per envelope, so an envelope with two documents stores the same certificate on each. Deleting one leaves the other's."
door: one-way
decided_by: person: Hitansh Chandra, 2026-11-19
date: 2026-11-19
answers: [q.legal-repository-document-certificate-one-copy-per-document]
cases: [legal-repository-document.delete.k.sibling-holds-the-same-certificate]
row_answer: keep
changes: [legal-repository-document.f.certificate]
may_change_if: the PM team later wants one file per envelope, shared by its documents
```

## 3. Why
Hitansh Chandra answered on Atlas LB-926 on 2026-11-19, picking the recommended option. DocuSign gives
one certificate per envelope, so an envelope with two documents stores the same certificate on each of
them, as its own file; deleting or erasing one document takes only its copy and leaves the other's,
so the other document keeps its Download certificate. This keeps every document on its own delete and
erase, as its signed file already is. The cost the PM accepted: the same personal file is stored once
per document of the envelope.

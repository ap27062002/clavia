---
id: dec.2026-11-12.one-repository-document-per-signed-document
kind: decision
title: A signed DocuSign envelope gives one Repository document per document, with no link to the request
status: agreed
---

# A signed DocuSign envelope gives one Repository document per document, with no link to the request

## 1. Question
When every signer has signed an envelope sent from an Intake request, its documents land in the Repository. An envelope may hold two documents. Is that one Repository document each, or one for the envelope, which file is kept, and does it link back to the request?

## 2. Choice

```decision
id: dec.2026-11-12.one-repository-document-per-signed-document
question: When a DocuSign envelope is fully signed, what lands in the Repository?
options: [one Repository document per document in the envelope, DocuSign's signed copy without the certificate, named as the request's document, with no link to the request; one Repository document for the whole envelope; one per document, linked to its request]
chosen: one Repository document per document in the envelope, DocuSign's signed copy without the certificate, named as the request's document, with no link to the request
reason: Hitansh Chandra answered on a question card in chat on 2026-11-12, pm:request-2026-11-12-repository.md "One per document, unlinked", and named a Clavia document's name: pm:request-2026-11-12-repository.md "File name without its extension; a Clavia document takes its request document's name". On a card on 2026-11-13 he confirmed the file kept: pm:request-2026-11-12-repository.md "Without the certificate: DocuSign's signed copy only".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-import-clavia-which-file]
changes: [legal-repository-import.r.one-import-per-signed-document, legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document]
may_change_if: related documents link a Repository document to its request or its main agreement
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: stored data shape. The once-key is the envelope and the document within it, so a second completion event adds nothing. The card's option named DocuSign's signed copy without the certificate of completion. The first card's short answer chose that option as written, and a card on 2026-11-13 confirmed the file in the person's own words, pm:request-2026-11-12-repository.md "Without the certificate: DocuSign's signed copy only", so the rule no longer rests on the card's label alone.

On 2026-11-19 dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate changed two parts of this: the document now keeps a link to its Intake request, and the envelope's certificate of completion is kept with it as a separate file. One document per document in the envelope, its name and its main file, the signed copy without the certificate page, stand.

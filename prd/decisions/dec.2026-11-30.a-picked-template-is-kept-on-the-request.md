---
id: dec.2026-11-30.a-picked-template-is-kept-on-the-request
kind: decision
title: A template picked on the gated path is kept on the request, by its key, without a second document
status: agreed
---

# A template picked on the gated path is kept on the request, by its key, without a second document

## 1. Question
QA found that a request filed with Mutual NDA ticked held an empty template list, though its first draft
was made (Atlas LB-1313: RQ-2612, RQ-2380, RQ-2475). The pick travels as one of the asker's papers (LB-561),
which Create Request never sees. Where does the pick get kept, and how?

## 2. Choice

```decision
id: dec.2026-11-30.a-picked-template-is-kept-on-the-request
slice: slice.lb-1207-gated-submit-names-papers-and-keeps-templates
question: How does a request made on the gated path keep a template picked as a paper?
options: [after its papers step the gated run writes templateIds as the keys the call carried plus each template paper it added, in the same write as the document count; the form sends templateIds as well as the papers, so Create Request stores them; the template stays only as a document and the request keeps no key]
chosen: after its papers step the gated run writes templateIds as the keys the call carried plus each template paper it added, in the same write as the document count
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1313 ("fill templateIds from the templateKey of each paper"). Sending templateIds into Create Request would make a second document for each template through its own loop and arm the promised-documents check, so the key is written on the row instead. Built and deployed on QA on 2026-11-30 (Create Request (gated) v78): RQ-2799 kept ['mutual-nda'] with exactly one document.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from, legal-intake-settings.legal-intake-create-request~legal-request.l.templates]
may_change_if: a template paper that could not be added is wanted on the request as well
```

## 3. Why
Two-way: a list on the row the request already declares (legal-request.f.template-ids), written again by
the next submit; no field changes shape and the template row is never written.

---
id: dec.2026-11-30.the-count-is-the-documents-the-request-holds
kind: decision
title: After the gated submit adds the asker's papers, the request's document count is the documents the request holds
status: agreed
---

# After the gated submit adds the asker's papers, the request's document count is the documents the request holds

## 1. Question
The gated submit adds the asker's papers itself (LB-561), after Create Request stored a count of nought,
so a request with one paper read 0 (Atlas LB-1308). The PM left the count to the developers
(q.legal-intake-settings-create-document-count-is-a-promise, pm:answers.md "developers' call"). What
does the count hold?

## 2. Choice

```decision
id: dec.2026-11-30.the-count-is-the-documents-the-request-holds
slice: slice.lb-1157-gated-submit-and-route-fixes
question: What does a request's document count hold once the gated submit has added the asker's papers?
options: [the gated run reads the documents the request holds after its papers step, writes that number on the request row and answers it, and a failed read keeps Create Request's own count; the count stays the number of templates and files Create Request was given; the count is dropped and screens count the document rows]
chosen: the gated run reads the documents the request holds after its papers step, writes that number on the request row and answers it, and a failed read keeps Create Request's own count
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1308, inside the room the PM's answer left (pm:answers.md "developers' call"). The number is then what a person sees on the Documents tab. Built and deployed on QA on 2026-11-30 (Create Request (gated) v74): test run 6b0c92e991f33f70ab7e29a1 (RQ-2750) answered documentCount 1 and stored it, and 6b0c92fda101da58109dc813 (RQ-2751, no paper) stored 0.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds]
may_change_if: the count is wanted to mean the papers the person sent rather than the documents the request holds
```

## 3. Why
Two-way: a number on the row, written again from the document rows, and no field changes shape.

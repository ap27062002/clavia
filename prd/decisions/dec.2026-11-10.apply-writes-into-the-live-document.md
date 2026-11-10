---
id: dec.2026-11-10.apply-writes-into-the-live-document
kind: decision
title: Apply in a request document's side pane writes into the live document, as the Word add-in writes into Word
status: agreed
---

# Apply in a request document's side pane writes into the live document, as the Word add-in writes into Word

## 1. Question
On LB-542 the book asked whether Apply in a request document's side pane writes into the request's live
document as the Word add-in writes into Word (tracked in the person's name, plain, or tracked with a comment),
and whether Undo takes it back. The other option kept an apply on the run only until legal finished the review.

## 2. Choice

```decision
id: dec.2026-11-10.apply-writes-into-the-live-document
question: Does Apply in a request document's side pane write into the request's live document, as the Word add-in writes into Word, and does Undo take it back?
options: [yes, the same as the Word add-in, into the live document (recommended); no: an apply is kept on the run only, and nothing reaches the document until legal finishes the review]
chosen: yes, the same as the Word add-in, into the live document
reason: pm:answers.md "yes, the same as the Word add-in, into the live document. Her words"; she wrote pm:answers.md "yes the same word behaviour"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-apply-suggestion-writes-the-document]
changes: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.undo-suggestion.r.undo-takes-the-apply-back, legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact, legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way]
may_change_if: legal wants applied wording held back from the document until a review is finished
```

## 3. Why
Apoorva Ankit replied on Atlas LB-542 (comment e_6af2e58f2a78505607ccb4bf). An apply is an edit of the live
doc in the person's name; Undo takes it back the same way. Where the comment of Apply with comment goes, a
clause changed since, and a read-only document stay their own questions
(q.legal-document-apply-suggestion-comment-is-a-thread, q.legal-document-apply-suggestion-clause-changed-since,
q.legal-document-apply-suggestion-read-only-document). One of Clavia's clause cards applies the same way:
legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way, which names
dec.2026-11-10.ask-clavia-in-the-pane-is-the-agent.

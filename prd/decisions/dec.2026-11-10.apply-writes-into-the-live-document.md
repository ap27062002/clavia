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
slice: slice.legal-document-doc-playbook-ask
question: Does Apply in a request document's side pane write into the request's live document, as the Word add-in writes into Word, and does Undo take it back?
options: [yes, the same as the Word add-in, into the live document; no: an apply is kept on the run only, and nothing reaches the document until legal finishes the review]
chosen: yes, the same as the Word add-in, into the live document
reason: pm:answers.md "yes, the same as the Word add-in, into the live document. Her words"; she wrote pm:answers.md "yes the same word behaviour"
door: one-way
decided_by: person: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-apply-suggestion-writes-the-document]
cases: [legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact]
row_answer: keep
reference: pm:answers.md "yes the same word behaviour"
reference_option: yes, the same as the Word add-in, into the live document
door_tests:
- stored data: yes, an apply writes new contract wording into the live document's stored text
- people part way: yes, other people may be typing in the same live document, or have a version waiting for approval
- deletes data: no, every write is guarded and overwrites nobody's words
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, it changes the words of a legal document
- permissions: no, who may apply is its own decision (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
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

### 1. Restate the case
Ana presses Apply as tracked change on Fallback 1's card for D1's Limitation clause, then Undo. Rows: legal-document.apply-suggestion~legal-document.l.artifact, legal-document.undo-suggestion~legal-document.l.artifact.

### 2. Who is hurt, and how many
Every reader and editor of a request document a legal person applies into; up to 20 legal people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost).

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit on LB-542: pm:answers.md "yes the same word behaviour", the first option.

### 4. What our code does today
The live doc is written with guarded ops: fe:data/liveDoc.ts "POST /api/doc/<id>/ops     → { revision, results: [one per op], notices }". legal-document.apply-suggestion.r.apply-writes-into-the-live-document is decided by dec.2026-11-10.apply-writes-into-the-live-document.

### 5. Options
1. Yes, as the Word add-in, into the live document; Undo takes it back.
2. No: kept on the run only until legal finishes the review.

### 6. Cost to people part way through
A person typing in the same clause: their words are not overwritten (dec.2026-11-10.a-changed-clause-is-not-overwritten). A version waiting for approval: q.legal-document-apply-suggestion-restart-approval.

### 7. Data shape and undo
Option 1 writes the live doc; the live doc keeps its id and moves to a higher revision with no version added. Undo takes the words back while nobody changed them since.

### 8. Law and privacy
n/a: no personal data moves; the words of a legal document change, under the legal person's name.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10). Pre-mortem: an apply lands on words another person typed a second earlier. Guard: the paragraph guard (dec.2026-11-10.a-changed-clause-is-not-overwritten).

### 10. Proof that it works
Given D1's newest version open on the request page and Ana's run showing Fallback 1 for the Limitation clause
When Ana presses Apply as tracked change, then Undo
Then the live doc shows Fallback 1 as Ana's tracked change after Apply, and the old words after Undo, with no version added

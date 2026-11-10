---
id: dec.2026-11-10.a-changed-clause-is-not-overwritten
kind: decision
title: An apply or undo on a clause that changed since is refused, nothing is overwritten, and Re-run is offered
status: agreed
---

# An apply or undo on a clause that changed since is refused, nothing is overwritten, and Re-run is offered

## 1. Question
The book asked what Apply or Undo does when the clause changed after the run read it, when two people apply at once, or when the write fails. On LB-542 the book asked: A card's clause changed in the document after the run or Clavia read it, or another person applies to it at the same moment, or the write fails. What does Apply (or Undo) do?

## 2. Choice

```decision
id: dec.2026-11-10.a-changed-clause-is-not-overwritten
question: A card's clause changed in the document after the run or Clavia read it, or another person applies to it at the same moment, or the write fails. What does Apply (or Undo) do?
options: [the Doc API's paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run, a failed write leaves the card open with the reason, the Apply menu is off while its write runs (recommended); the newer words are replaced by the card's wording]
chosen: the Doc API's paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run, a failed write leaves the card open with the reason, the Apply menu is off while its write runs
reason: pm:answers.md "the paragraph guard refuses it, nothing is overwritten, the card says the clause changed since and offers Re-run; a failed write leaves the card open with the reason; the Apply menu is off while its write runs"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-apply-suggestion-clause-changed-since]
changes: [legal-document.apply-suggestion.r.a-changed-clause-is-refused, legal-document.apply-suggestion.k.call-fails, legal-document.apply-suggestion.k.input-while-busy, legal-document.undo-suggestion.r.a-changed-clause-is-not-undone]
may_change_if: legal people want the card's wording to win over newer words
```

## 3. Why
On 2026-11-10 Apoorva Ankit answered on Atlas LB-542, in comment e_6af2ef89fca19c09b4bf55d3, her reply to the numbered questions Sujal Aggarwal asked in e_6af2eb5c2a78505607cd144d; this was her number 9. Her reply to question 9 writes out the recommended option's words: "Apply is refused, nothing is overwritten, and Re-run is offered (recommended)".

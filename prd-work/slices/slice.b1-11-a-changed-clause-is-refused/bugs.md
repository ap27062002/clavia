---
slice: slice.b1-11-a-changed-clause-is-refused
kind: bugs
skill_version: git:c887d863 files:882d9a07
---

# Bugs: slice.b1-11-a-changed-clause-is-refused

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-changed-clause-is-refused | dev-loop | Ran "Cority – Mutual NDA", opened the 9.2 Notices card, typed " QAEDIT" at the end of the clause in Word, pressed Apply as tracked change: it applied anyway, the proposal written over the edited clause, " QAEDIT" left after it, and the card said Applied. The Word add-in's own Apply located the clause by a fuzzy word match with no check against what the run read there, and Undo had the same gap for words changed since the apply | request | code | book is right: legal-document.apply-suggestion.r.a-changed-clause-is-refused; missed by prove [card]: proof.a-changed-clause-is-not-overwritten, proof.a-clause-applied-to-first-is-not-overwritten, proof.undo-after-the-words-changed-is-refused and proof.undo-after-an-accept-is-refused are written and agreed in prd/proofs.md, but every one of their given/when/then steps runs through the request page's screen.request-doc-playbook controls; none has ever run against the Word add-in, even though dec.2026-11-10.the-word-add-in-is-the-reference names Word as the apply/undo reference implementation | n/a | todo.866518 |


---
slice: slice.lb-889-apply-leaves-their-changes-as-they-are
kind: bugs
---

# Bugs: slice.lb-889-apply-leaves-their-changes-as-they-are

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.accepted-the-other-sides-changes | dev-loop | Apply accepted another author's tracked changes (the counterparty's, on a compared document) its picked wording kept; Word cannot take an accept back, so Undo rejected only the applying person's own change and left the other side's marks gone, and in Word on the web the end of the clause went with them | request | book | write-prd action-page-writer: the card never asks whether an action may accept or reject a tracked change belonging to another author, so apply-suggestion.md was written only for the single-author case and said nothing about a compared document's own pre-marked differences. Fixed in the book by chg.2026-11-16.lb-889-apply-leaves-their-changes (legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are, decided by Apoorva Ankit, dec.2026-11-16.apply-leaves-their-changes-as-they-are) | chg.2026-11-16.lb-889-apply-leaves-their-changes | todo.740180 |

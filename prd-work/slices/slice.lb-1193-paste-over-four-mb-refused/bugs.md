---
slice: slice.lb-1193-paste-over-four-mb-refused
kind: bugs
---

# Bugs: slice.lb-1193-paste-over-four-mb-refused

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-paste-over-the-limit-lands | S1 | A block of test text pasted into a version of a request's document took its editable doc past 4 MB and was saved (QA run 2026-11-29, case qa.flow.every-version-editable.over-four-mb-on-an-older-version, Atlas LB-1193). Neither the editor's onPaste nor its insertFromDrop branch had any size check, so the words landed and the 4 MB limit was only noticed when a save was refused, which loses the words typed since the last save | gap | code | book is right: legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | n/a | n/a |

The book already made the 4 MB limit a rule for a refused save; what it lacked was a rule for a paste
or a drop refused before it lands. That rule (legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused)
was written first, in this run, through write-prd from engineering's decision of 2026-11-29
(dec.2026-11-29.a-paste-over-the-limit-is-refused, decided_by engineering), and the code now follows
it. The class is `code`: the code was wrong against the book's own limit, and the row the ticket
extends was already right.

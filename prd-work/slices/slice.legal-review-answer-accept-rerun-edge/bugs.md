---
id: bugs.legal-review-answer-accept-rerun-edge
slice: slice.legal-review-answer-accept-rerun-edge
---

# Bugs found during slice.legal-review-answer-accept-rerun-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.no-copy-of-the-answer-an-accept-replaced | S1 | The store's Accept keeps no copy of the answer it replaced and clears the waiting reading, so nothing can put the old answer back; nothing offers Undo after an Accept and no code writes the undid-rerun History line | fe:data/reviewTables.ts "a.waiting = undefined" | code | book is right: legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | n/a | n/a |

## Hunt for brothers
No hunt: the gap row is the build loop's own, not a person's report, and the seeded rule is decided
(`bugs.py`: a bug the line caught itself starts no hunt). The one brother found by reading: the screen's own Undo
toast (`fe:clavia/reviewTables/ReviewTableScreen.tsx` "setTimeout(() => setUndo(null), 10_000)") is wired to the
row and column removals only, so the same miss could hide under any other write that clears a piece of state the
book says an Undo restores; no other write in `app/src/data/reviewTables.ts` names an undo token the book gives it.

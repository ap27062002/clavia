---
slice: slice.<thing>-<slug>
kind: proof-short-path
written_by: <name; short path only, no separate proof-writer/reviewer pair>
---
<!-- TEMPLATE for <book>-work/slices/<slice-id>/proof.md. Written by dev-loop's `pick`, on the
     short path only (size_slice.py said "short"). Stands in for the full write-proofs council
     (cases.md, hard-parts.md, decisions-review.md, proofs.md's lock table).
     One row per rule the fix touches. Columns match write-proofs' own shape, trimmed:
     rule: a book rule id. oracle: screen, api, stored or run, joined with ", ".
     setup / action: plain words, the exact records and the actor, as write-proofs' card asks.
     expected: a part you can read off the screen or the response, never "works" or "correctly".
     fail if: the wrong result a bad build gives — write-back (S9) and test (`dev-loop`) both
     read this column to know what a FAIL looks like.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Proof (short path)

<One sentence: why this slice took the short path (gap count, severity, no door word — see
`size_slice.py`'s reasons).>

| id | rule | oracle | setup | action | expected | fail if |
|---|---|---|---|---|---|---|
| proof.<slug> | task.complete.r.cancel-reminder | screen, stored | task T1 is open, due tomorrow, with a waiting reminder | actor.member Mia marks T1 done | stored: T1's reminder row is cancelled; screen: T1 shows "Reminder cancelled" | the reminder row is still waiting, or the screen still shows it |

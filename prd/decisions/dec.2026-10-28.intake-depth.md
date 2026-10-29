---
id: dec.2026-10-28.intake-depth
kind: decision
title: How deep each of the five Intake features is written
status: agreed
---

# How deep each of the five Intake features is written

## 1. Question
Five Intake features are in. Depth decides how much of each one the book answers: small is the happy path only, medium adds the refusals and the links, full answers every case for every action. Writing all five full costs weeks the first release does not have; writing all five small leaves the parts that cannot be taken back unwritten.

## 2. Choice

```decision
id: dec.2026-10-28.intake-depth
question: How deep should each of the five Intake features be written?
options: [as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view; full for all five; medium for all five; small for all five and come back after the first release]
chosen: as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view
reason: the three written full each do something that cannot be taken back or cannot be seen to be wrong in time: Submit makes the record every other part reads, Route decides who sees confidential work, and Work posts replies the requester can already have read. The two written medium are mostly reads with one write each, so their refusals and links are the whole of what a reader needs.
door: two-way
decided_by: project owner (delegated in chat 2026-10-28); step: recommended
date: 2026-10-28
answers: [q.intake-depth]
changes: [feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view]
may_change_if: a medium feature turns out to hold a refusal that a reader keeps getting wrong
```

## 3. Why
The option the question marked recommended was taken, which is step 1 of the order the project owner gave when handing the choice over. No reference and no code settles depth, so no later step applies.

Each of the five feature pages carries its depth in its own front matter and names this decision under "Questions about scope". The table on part-0-front/features.md carries the same depths, one per row.

Where the delegation itself is written down: `prd-work/notes/front-pages.md`, under "The delegated scope calls of 2026-10-28". It records the project owner's own words in chat on 2026-10-28 and the three choices taken under them. There is no PM answer row behind this decision and there is meant not to be: it settles scope, not behaviour, and no rule anywhere is `decided` on it.

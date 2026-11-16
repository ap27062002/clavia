---
slice: slice.g6-an-added-clause-takes-its-number
bug: bug.added-clause-with-no-heading
finder: finder-b
angle: by thing
kind_of_miss: "code that scans a document's paragraphs for a section's own numbered clauses, or for the nearest number near a clause, assumes a section already has a numbered clause of its own and that nothing deeper or further away needs special handling, which breaks for a section with no numbered clause, a number nested more than one level deep, or text an add now spreads across more than one line"
skill_version: git:c887d863 files:882d9a07
---

| place | why it may be the same miss |
|---|---|
| legal-document.run-playbook.r.a-clause-shows-its-section-number | The number shown beside a clause in the review list is read by the same kind of "nearest number near this clause" scan `addPointFor` used before this fix, just backward instead of forward, and with no test that the number belongs to the same section; a clause right after a section with no numbered clause of its own, or right after a stray deeper number, is the exact shape G6 found wrong going forward. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | Undo of an add (LB-632's `afterAddUndone`) repoints a later clause by matching the undone clause's own last added line of text; this commit makes a heading add's own added text two lines instead of one, a shape `afterAddUndone`'s existing tests (from LB-632) never exercise. |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | This rule says the clause's wording "follows [the paragraph it goes after] as a new paragraph"; a heading add's text (this commit) is now a title line and a wording line together, and nothing in `writePlan.ts`'s insert step was changed by this commit to say whether that becomes one Word paragraph with an embedded line break or two separate paragraphs — the rule's own "a new paragraph" (singular) is not obviously still true for a heading add. |
| legal-document.apply-suggestion.r.the-comment-is-a-thread | A heading add's comment anchors to the clause it added (`commentPhase.ts`, unchanged by this commit); whether the comment thread still reads as one thread on the whole two-line clause, or only on its first paragraph, is untested for a heading add specifically. |
| legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | Not built yet (the run's own analysis, owned by the agent team, "names no place today" per the book page) — if it is ever built to name a place inside a section with no numbered clause of its own, it inherits the same "which clause is the section's own last one" question this fix answers for the card's own add point. |

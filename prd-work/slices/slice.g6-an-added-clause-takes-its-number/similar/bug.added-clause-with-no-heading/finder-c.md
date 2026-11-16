---
slice: slice.g6-an-added-clause-takes-its-number
bug: bug.added-clause-with-no-heading
finder: finder-c
angle: by step kind
kind_of_miss: "code that scans a document's paragraphs for a section's own numbered clauses, or for the nearest number near a clause, assumes a section already has a numbered clause of its own and that nothing deeper or further away needs special handling, which breaks for a section with no numbered clause, a number nested more than one level deep, or text an add now spreads across more than one line"
skill_version: git:c887d863 files:882d9a07
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | code: `review/logic/sectionNumbers.ts` `addPointFor`'s `lastClause` test (`number.split('.').length === depth + 1`) never counts a clause nested two or more levels under the section (for example "9.2.1.1" under "9.2"), so a section whose deepest clause of its own is itself several levels deep could still get the wrong "next number" from a shallower sibling, the same depth-counting gap this commit fixed for a section with zero numbered clauses. |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | code: `word/useWordHost.ts` `gotoAddPoint` is the one other place (besides the add itself) that reads an `AddPoint`; it only reads `.index`, so it was not broken by this commit's new `heading`/restyled `prefix`, but it is also the one place that would silently stay wrong if a future change made `index` mean something different for a heading point. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | code: `review/logic/reviewClauses.ts` `afterAddUndone`'s repoint step (the undo-step kind) keys off the undone clause's own last added LINE of text (`addText.split('\n')...at(-1)`); a heading add's `addedText` can now be two lines, and no test in `addMissingClause.test.ts`'s "a clause added after another added clause, once that one is undone" describe block (LB-632) uses a heading add as the undone clause. |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | code: `word/engine/apply/word/writePlan.ts`'s insert step (the write-step kind) was not changed by this commit; it writes whatever text `engineClauseFor` builds, so a two-line heading add's title-then-wording text needs that step to still make one coherent inserted clause, not an inserted clause whose comment, tracked-change mark or Undo boundary falls in the middle of the two lines. |

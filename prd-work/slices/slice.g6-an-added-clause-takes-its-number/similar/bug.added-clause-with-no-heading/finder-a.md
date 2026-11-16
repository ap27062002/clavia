---
slice: slice.g6-an-added-clause-takes-its-number
bug: bug.added-clause-with-no-heading
finder: finder-a
angle: by code
kind_of_miss: "code that scans a document's paragraphs for a section's own numbered clauses, or for the nearest number near a clause, assumes a section already has a numbered clause of its own and that nothing deeper or further away needs special handling, which breaks for a section with no numbered clause, a number nested more than one level deep, or text an add now spreads across more than one line"
skill_version: git:c887d863 files:882d9a07
---

| place | why it may be the same miss |
|---|---|
| legal-document.run-playbook.r.a-clause-shows-its-section-number | `review/logic/sectionNumbers.ts "sectionNumbersFor"` reads the nearest numbered paragraph by scanning up to `LOOK_BACK` (3) paragraphs backward from a clause's own start, with no test that the number it lands on is inside the same section as the clause; a clause just after a section with no numbered clause of its own (G6's own case), or just after a stray deeper number like the MSA's "8.1", could read that stray or unrelated number as its own section number, the same class of "which number belongs to this section" miss `addPointFor` had. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | `review/logic/reviewClauses.ts "afterAddUndone"` repoints a later clause's `addAfter` by matching the undone clause's own LAST added line (`addText.split('\n')...at(-1)`); a heading add's `addedText` (this commit) can now be two lines, a title line and the wording below, so "the last added line" is always the wording's last line, never the title line — if a clause were ever added straight after a heading add's TITLE line rather than its wording, this match could not find it. |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | `word/useWordHost.ts "gotoAddPoint"` reads only `point.index` from `addPointFor`'s result and ignores `point.prefix`/`point.heading`; "Go to" on a missing clause's card lands on the same paragraph either way, so this one looks safe, but it is the one other caller of `addPointFor` that reads the point's shape at all, and was not touched by this commit's new `heading` field. |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | `review/logic/sectionNumbers.ts "addPointFor"`'s `lastClause` test only counts a number exactly one level deeper than the section (`number.split('.').length === depth + 1`); a clause numbered two levels deep inside the section (for example "9.2.1.1" under section "9.2") is "inside" so it does not end the section, but it is never counted as `lastClause` either, so the typed-number branch could still compute its next number from a shallower clause than the real last one when a sub-sub-clause exists with no sibling at the section's own depth. |

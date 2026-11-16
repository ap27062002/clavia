---
slice: slice.g6-an-added-clause-takes-its-number
kind: today-check
checker: today-checker-g6
made_at: 2026-11-16T11:30:00Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: an added clause after a section with no numbered clauses is the next section, with a heading

Sample from `check.py --sample`: t.01, t.02, t.03, t.04 (4 of 4 claims; every disagreeing claim plus the
hash-picked remainder).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `sectionNumbers.ts`'s `addPointFor` loop has `const inside = Boolean(number && sectionNumber && isInside(number, sectionNumber))` and breaks only on `number && !inside && (!sectionNumber || number.split('.').length <= depth)`; traced by hand on the MSA's own 5/5.1/8.1/5.2/6 shape: the loop does not break on "8.1" (inside is false but its depth, 2, is greater than depth 1, so the break condition is false), it keeps scanning to "5.2", and only breaks at "6" |
| t.02 | yes | yes | yes | the quoted comment and the early `return { after: last.paragraph.text.trim(), index: last.index, prefix: restyle(heading.paragraph.text, nextNumber(sectionNumber)), heading: true }` sit exactly where the old `typed = \`${sectionNumber}.1 \`` line used to; ran the test suite's own rewritten case (nda with "3. Compelled Disclosure", no numbered sub-clause) and it now yields `{ prefix: '4. ', heading: true }`, matching `addMissingClause.test.ts` |
| t.03 | yes | yes | yes | `addedText` is defined exactly as claimed in `reviewClauses.ts`; `useWordActions.ts` line 57 calls `addedText(clause.title, wording, point)` in place of the old one-line template string; the new "G6" describe block's 4 tests pass (ran `npx vitest run src/review/logic/__tests__/addMissingClause.test.ts`: 24 passed) |
| t.04 | yes | yes | yes | both rewritten tests and the new "G6" describe block are in the files as claimed; ran `npx vitest run` across `src/review`, `src/word` and `src/ask` on this branch: 871 passed, 0 failed |

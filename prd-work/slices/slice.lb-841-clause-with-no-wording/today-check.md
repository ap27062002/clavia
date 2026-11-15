---
slice: slice.lb-841-clause-with-no-wording
kind: today-check
checker: today-checker-lb841-fresh
made_at: 2026-11-15T16:00:00Z
status: done
---

# Today check: a clause with no wording found by its reasons' quotes

Sample from `check.py --sample`: t.01, t.02 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | "the list showed no section number" is in fe:review/logic/clauseWording.ts line 6, describing pre-fix behaviour. Verified against the merge base (73fe53cc) reviewClauseRows.ts: pre-fix `clauseText` fell back to `row.text`/`segments`/`row.original` only, nothing like clauseWordingFromQuotes existed; useSectionNumbers.ts's `hasPlace` and sectionNumbers.ts's `sectionNumbersFor` both return undefined/no-number when `clauseText` is empty, and reviewClauses.ts builds the redline from `clauseText ?? ''`, so Apply had no words to replace. The claim holds for the pre-fix state it describes. |
| t.02 | yes | yes | yes | "the quote's sentence must be the one the proposal rewrites, clearly ahead of every sentence of" is in fe:review/logic/clauseWording.ts line 199, live code. Read clauseWordingFromQuotes (lines 177-212): `overlap(piece, proposed) < REWRITES` gates the rewrite check, then `rival > score * CLEAR_MARGIN` compares against every other paragraph's best-scoring sentence; either failing skips the quote, exactly as claimed. |

---
slice: slice.new3-4-undo-of-one-of-two-adds
kind: today-check
checker: today-checker-new34
made_at: 2026-11-16T11:40:00Z
status: done
---

# Today check: undoing one of two clauses added at one place glues nothing and leaves no empty line

Sample from `check.py --sample`: t.02, t.03, t.05 (3 of 5 claims: t.02 and t.03 are the disagreeing
claims, sampled 1 in 5 of the rest picked t.05). A second, independent sample (checker:
today-checker-new34-round2) re-opened t.06, t.07, t.08 — the three claims from the second bug
fixed on this slice (a second add at a place that already has an earlier add) — the same way.
`--final`'s re-sample (now that today.md holds 8 claims, not 5) also names t.01 and t.04, both
disagreeing claims from the first bug that the first round's sample happened not to pick; this
round-3 pass (checker: today-checker-new34-round3) re-opens those two as well.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | `fe:word/engine/undo/runUndo.ts` is read with no version (plain TypeScript, not a versioned backend file); the quoted line is in `rejectBareMarks`, real code, not a comment; read 20 lines around it: `keep` really does gate `.accept()` vs `.reject()` on whether the next paragraph still holds words |
| t.03 | yes | yes | yes | same file; `removeEmptyLeftover` is read in full; the quoted line is the document's-end branch (`after.isNullObject`), which removes the anchor's own mark instead of the now-empty next paragraph, matching claim t.03's wording exactly |
| t.05 | yes | yes | yes | `fe:word/dev/__tests__/twoAddsAtOnePlace.test.ts` exists, is new this commit, and has exactly 4 tests (`describe.each` over 2 places x 2 undo orders); ran `yarn vitest run app/src/word/dev/__tests__/twoAddsAtOnePlace.test.ts` on this branch: 4 passed; checked out HEAD~1 (964b7536, pre-fix) with the same test file applied via `git show 19ee63bf:...` and re-ran: all 4 failed with NEW 3's glued-paragraph assertion or NEW 4's empty-paragraph assertion, confirming the claim |
| t.06 | yes | yes | yes | `fe:review/logic/sectionNumbers.ts` is plain TypeScript (no version); `export function afterEarlierAdds(` is at line 193, real code with a doc comment above it, not a comment-only decoration; read the full body (lines 193-220): it loops `Object.entries(records)` for an earlier add whose `addAfter` squashes to the current point's `after`, advances `at` past that record's own last written line, and numbers the new clause after theirs via `paragraphNumber`/`restyle`/`nextNumber` when a hand-typed number is present — matches the claim exactly, including the "a list number Word draws, for the paragraph itself" case (no `prefix` is set when `theirs` is falsy) |
| t.07 | yes | yes | yes | `fe:review/session/useWordActions.ts`, plain TypeScript (no version); the quoted line is at line 60 inside `engineClauseFor`, real code (a one-line comment directly above it explains why, the call itself is executable); read lines 30-68: `point` (the result of `afterEarlierAdds`) is computed before `addedText(clause.title, wording, point)` builds the written text at line 62, so the clause's own heading text already carries the moved-past number, not only the `added` record kept afterward (line 66) — matches the claim |
| t.08 | yes | yes | yes | `fe:word/dev/__tests__/twoAddsNumbered.test.ts`, new this commit; `describe('a second clause added at the same place', ...)` is at line 70, real test code, and its body (lines 70-126) includes the exact QA scenario the claim describes: "Term and Survival" then "Termination" at the same anchor read "4. Term and Survival" / "5. Termination" in that order (lines 93-106, `describe.each` over "in the middle of the document" / "at the end of the document" and `it.each` over tracked/untracked), and undoing either one first then the other puts the document back exactly (lines 108-124, `it.each` over both undo orders) — ran `pnpm vitest run src/word/dev/__tests__/twoAddsNumbered.test.ts` from `app/` (yarn is not installed in this environment; pnpm is the available package manager and reads the same `package.json`/lockfile-compatible deps) — result: 1 test file, **10 passed**, 0 failed |
| t.01 | yes | yes | yes | `fe:word/engine/undo/collect.ts`, plain TypeScript (no version); `const bareMarks = cands.filter((cand) => cand.bare && inSession(cand)).map((cand) => cand.position);` is at line 146, real code inside `collectOurs`, not a comment; read 30 lines around it: `fitAll` is built with `!isBare(cand)` excluded (line a few above), so a `bare` candidate is kept out of `ours`/`fitAll` and returned separately as `bareMarks` — matches the claim exactly |
| t.04 | yes | yes | yes | `fe:word/engine/undo/readChanges.ts`, plain TypeScript (no version); `const paragraphOf = lists.flatMap((list, index) => list.items.map(() => index));` is at line 49 inside `readClauseChanges`, real code; read the surrounding function: `paragraphOf` is returned alongside `proxies`/`changes`/`hasDate`/`comments`, same length and order as `proxies`, and `runUndo.ts`'s `rejectBareMarks` indexes `args.paragraphOf[position]` to find each bare mark's real `Word.Paragraph` — matches the claim |

---
slice: slice.lb-632-undo-of-a-clause-added-at-the-end
kind: today-check
checker: today-checker-lb632
made_at: 2026-11-16T00:00:00Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: Undo takes back a missing clause added at the end of the document

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05 (5 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | writePhase.ts line 110-112 has the quoted comment and `start = located.region[0].getRange('Start')` taken before `await commit(run, args)`; `start` (not `located.region[0]`) is passed into `readBackMatches` |
| t.02 | yes | yes | yes | readChanges.ts line 13-17 has the quoted comment and `loadChanges` calls `para.getRange('Whole').getTrackedChanges()`, not `para.getTrackedChanges()` |
| t.03 | yes | yes | yes | collect.ts line 75-81, inside `classifyChange`: quoted comment present, `newParagraph = isInsert && !hasText && lineCount(updated) > lineCount(original)`, and `fits = newParagraph \|\| (hasText && ...)` |
| t.04 | yes | yes | yes | reviewClauses.ts line 174-191 has `afterAddUndone` matching the claim exactly; useWordActions.ts line 93 calls `afterAddUndone(undone.records, before[clauseId])` gated by `clearsRecord(undone.code)` |
| t.05 | yes | yes | yes | addMissingClauseUndo.test.ts has the quoted comment (lines 17-19) and 9 tests (describe.each 2x2 + 1 + 1 + it.each 2 + 1); ran `npx vitest run` on this branch: 9 passed |

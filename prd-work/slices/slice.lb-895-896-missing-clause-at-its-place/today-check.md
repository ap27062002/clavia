---
slice: slice.lb-895-896-missing-clause-at-its-place
kind: today-check
checker: today-checker-lb895896
made_at: 2026-11-16T09:40:00Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: a missing clause is added, undone and shown at its place, not found by its words

Sample from `check.py --sample`: t.02, t.05, t.06, t.07 (4 of 7 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | `locatePhase.ts` lines 51-59 have `atPlace` exactly as claimed: `candidate.index === place && candidate.cov >= READS_AS && candidate.fit >= READS_AS` with `READS_AS = 0.95`; `locateClause` uses `placed` alone when found and only falls to `breakByNeighbours`/`resolveTies` otherwise |
| t.05 | yes | yes | yes | `useReviewSession.ts` lines 253-261: `goToClause: (clauseId, text) => { const addAt = ...; if (!addAt) return host.goto(text); return host.gotoAddPoint ? host.gotoAddPoint(addAt) : Promise.resolve({ ok: false, error: 'nowhere in the document to go to', data: null }) }`, matches the claim exactly |
| t.06 | yes | yes | yes | `wordActions.ts` lines 92-98: `selectParagraph` returns `refused('no paragraph to go to')` when `!Number.isInteger(index) \|\| index < 0`, before calling `runOfficeJs(selectParagraphCode(index))`; `selectParagraphCode` loads `context.document.body.paragraphs`, selects `paras.items[index]`, and the Office.js string returns `{ status: "not-found" }` when that paragraph is undefined |
| t.07 | yes | yes | yes | `missingClausePlace.test.ts` exists (126 lines) with the quoted header comment; ran `npx vitest run src/word/dev/__tests__/missingClausePlace.test.ts` on this branch (581cb477): 1 file, 7 tests, 7 passed |

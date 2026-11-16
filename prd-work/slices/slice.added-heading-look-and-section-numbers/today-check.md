---
slice: slice.added-heading-look-and-section-numbers
kind: today-check
checker: today-checker-secnum
made_at: 2026-11-16T18:40:00Z
status: done
---

# Today check: a clause's own number shown once, a bulleted clause's number found, an added clause's number shown, an added heading's look copied

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.07 (6 of 7 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `app/src/review/session/useSectionNumbers.ts`: quote "A title that already opens with the number" is the doc comment on `titleHasNumber` (line 17). `titleHasNumber` parses the clause's own title with `paragraphNumber` and the final map (line 71) only sets `section` when `section && !titleHasNumber(clause, section)`. Matches the claim exactly. |
| t.02 | yes | yes | yes | `app/src/review/logic/sectionNumbers.ts`: quote "the items of a bulleted list under" is in `LOOK_BACK`'s doc comment (line 29). The loop in `sectionNumbersFor` (lines 79-87) keeps separate `steps`/`bullets` counters, bounded `steps <= LOOK_BACK` (3) and `bullets <= MAX_BULLETS` (40); only non-bullet paragraphs increment `steps`. Matches the claim. |
| t.03 | yes | yes | yes | `app/src/review/session/useWordActions.ts`: quote "what each added clause wrote (LB-632), so its card can show" is the comment on `addedTexts` (line 160), built via `.filter`-style flatMap keeping only `record.addText` that is a non-empty trimmed string. `placeText` in `useSectionNumbers.ts` (line 14-15) reads `added.get(clause.id)` for `position === 'missing'`. `PlaybookReviewScreen.tsx` line 121 passes `word.addedTexts` as the 4th arg to `useSectionNumbers`. All three links confirmed. |
| t.04 | yes | yes | yes | `app/src/review/logic/sectionNumbers.ts`: quote "the added heading takes its look, not that of" is in the `AddPoint.headingIndex` doc comment (line 109). `addPointFor`'s empty-section branch (lines 172-182) returns `headingIndex: heading.index` with `heading: true` and `prefix`. `reviewClauses.ts` line 177-195 confirms `toAddEngineClause`'s 5th param `headingFrom` is spread onto the returned clause when defined. `useWordActions.ts` line 61 calls `toAddEngineClause(clause, point.after, text, point.index, point.headingIndex)`. Matches the claim. |
| t.05 | yes | yes | yes | `app/src/word/engine/apply/run/writePhase.ts`: quote "the look is a help: a heading left in body" is the comment at line 101, right where the catch traces `'heading', 'SKIPPED'`. `commit` (lines 96-104) reads `added = run.clause.addsAfter ? [...queued.firstNew.values()][0] : undefined` and, when `run.clause.headingFrom !== undefined`, calls `styleAsHeading(run.context, added, run.clause.headingFrom, writeMode)` in a try/catch. Checked `styleAsHeading` in `writePlan.ts` (lines 150-175): it copies `style` plus `name,size,bold,italic,color` from the heading paragraph's font, turning change tracking off first. Matches the claim fully. |
| t.07 | yes | yes | yes | Round 2. Quote "takes the number above the list, however many bullets" found at `app/src/review/logic/__tests__/sectionNumbers.test.ts:100`, and the described new describe blocks exist in `sectionNumbers.test.ts` and `useSectionNumbers.test.ts`. Round 1 flagged the claim's run count ("898 passed") as not reproducing (`npx vitest run src/review src/word src/ask` actually gives 938 passed, 0 failed). The reader corrected `today.md`'s t.07 claim and section 7 to say 938. Re-ran `npx vitest run src/review src/word src/ask` from `app/` again: **938 passed (938), 0 failed**, matching the corrected claim exactly. Holds now. |

Summary: 6 of 6 opened, 6 of 6 found (every quoted phrase is present and current on disk), 6 of 6 held after round 2. Round 1 flagged t.07's run count ("898 passed" did not reproduce; the real count is 938 passed, 0 failed); the reader fixed the number in today.md, and this round's re-run confirms the corrected figure. No other problems found in the six sampled claims.

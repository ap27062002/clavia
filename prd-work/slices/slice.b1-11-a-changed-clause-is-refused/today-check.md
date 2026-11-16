---
slice: slice.b1-11-a-changed-clause-is-refused
kind: today-check
checker: today-checker-b111
made_at: 2026-11-16T16:40:00Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: Apply and Undo refuse a clause that changed since (B1.11)

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06, t.07 (7 of 8 claims: every
disagreeing claim, plus one of the two agreeing claims by the sample's own hash).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | locatePhase.ts lines 173-182: the doc comment quoted is on line 174, `changedSinceRun` is defined lines 179-187, and `checkSpan` calls it at line 150 (`if (changedSinceRun(run, span.region)) {`), returning `code: 'changed-since'` before the pending-redlines check and before any write |
| t.02 | yes | yes | yes | store.ts line 115 has the quoted comment and `keepSessionReading`; useReviewSession.ts line 99 reads `session.readingByPlaybook?.[playbookId]` into `documentAtRun`, and line 121 calls `keepSessionReading` from `analyse`; useWordActions.ts line 68 has `withReading`, used at line 61 for the non-add branch of `engineClauseFor` |
| t.03 | yes | yes | yes | unapplied.ts line 130 has the quoted message text and `CARD_STATE['changed-since'] = 'failed'` at line 70; UnappliedCard.tsx has `retry = mayHaveChanged \|\| onRerun ? undefined : onRetry` and the Re-run button guarded by `onRerun && !mayHaveChanged`; SuggestionCard.tsx passes `onRerun={unappliedCode === CHANGED_SINCE ? actions.onRerun : undefined}` |
| t.04 | yes | yes | yes | verify.ts line 43 has the quoted comment and `paragraphKeys` defined line 46; writePhase.ts line 151 computes `afterKeys = paragraphKeys(run.clause.addsAfter ? lines.slice(1) : lines)`, carried on both `verification-failed` (line 157) and `verified` (line 160) results |
| t.05 | yes | yes | yes | runUndo.ts line 122 has the quoted comment (`a paragraph the apply left is no longer anywhere in the document, so Undo`); `changedSinceApply` defined lines 127-139 reads the whole document's paragraphs, keys them, and returns true when a recorded key is missing; `runUndo` calls it at line 62 and returns `{ status: 'changed-since', reason: 'the applied words changed since the apply' }` at line 63-64 |
| t.06 | yes | yes | yes | SuggestionCard.tsx line 41 defines `UNDO_CHANGED_SINCE` with the quoted text; `AppliedCard` (from line ~239) takes `onRerun`/`undoRefusedWhy` and draws the `word-rv-applied-note` block when `undoRefusedWhy` is set; useWordActions.ts has `undoRefusedIds` state and sets it from `undone.code === 'changed-since'` in `undoSuggestion` |
| t.07 | yes | yes | yes | changedSinceRun.test.ts line 15 has the quoted comment; `npx vitest run src/word/dev/__tests__/changedSinceRun.test.ts src/word/unapplied/__tests__/changedSinceCard.test.ts src/review/parts/__tests__/undoRefusedCard.test.ts` on this branch: 18 passed (14 + 2 + 2), 0 failed; same files on main (b23a8968) have no `changed-since` code path to exercise and the 3 new files do not exist there |

No `found: no` or `holds: no` rows. `check.py ... --final` run after this file: exit 0 (see report below).

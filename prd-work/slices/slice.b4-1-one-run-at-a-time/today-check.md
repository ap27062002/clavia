---
slice: slice.b4-1-one-run-at-a-time
kind: today-check
checker: today-checker-b41
made_at: 2026-11-16T10:55:00Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: One run at a time in a pane

Sample from `check.py --sample`: t.02, t.04, t.05 (3 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | useReviewSession.ts line 165 has `if (chosenRow && mayRerun(getSession(sessionKey).watched)) beginRun(chosenRow)`, exactly as claimed; before this commit it was `if (chosenRow) beginRun(chosenRow)` with no guard |
| t.04 | yes | yes | yes | ReviewHead.tsx line 65 has `disabled={isRunning}` with no `runGoingWhy` read anywhere in the file; PlaybookReviewScreen.tsx line 228 (`onClick={session.onRerun}`, no `disabled`) and line 238 (`press: session.onRerun`, no `disabled` key in the action object) both confirmed live; `isRunning` in useReviewSession.ts line 214 is narrower than `runGoingWhy` (line 246), as claimed |
| t.05 | yes | yes | yes | oneRunAtATime.test.ts has 3 tests (describe at line 24), none renders ReviewHead or PlaybookReviewScreen's own inline buttons; ran `npx vitest run src/review/parts/__tests__/oneRunAtATime.test.ts src/review/session/__tests__/runGate.test.ts` on this branch: 7 passed (3 + 4), none of them exercising t.04's gap |

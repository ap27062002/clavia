---
slice: slice.lb-897-a-lost-run-answer-keeps-the-list
kind: today-check
checker: today-checker-lb897
made_at: 2026-11-16T10:30:00Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: a lost run answer keeps the list, instead of showing a gateway's own page

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05 (5 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | run.ts line 34 has `if (typeof failure.status === 'number' && GATEWAY_STATUSES.has(failure.status)) return true` before the old `if (failure.payload) return false` fallback, and `GATEWAY_STATUSES` is `new Set([502, 503, 504])` |
| t.02 | yes | yes | yes | run.ts line 36 has `if (isGatewayPage(failure.payload) \|\| isGatewayPage(failure.message)) return true`, and `isGatewayPage` (lines 42-43) matches a string starting with `<` that names a 50x code or "gateway", with no status required |
| t.03 | yes | yes | yes | callable.ts has the quoted `readable` function and `failureMessage` calls `readable(payload.message) \|\| readable(payload.errorMessage) \|\| fallback` and `readable(failure.message) \|\| fallback` |
| t.04 | yes | yes | yes | run.ts has `export const RUN_TIMEOUT_MS = 10 * 60 * 1000`, and the comment above it names the 58-clause, 6-to-7-minute QA run; ran `npx vitest run src/review/session/__tests__/runProgress.test.ts` on this branch: passes with `RUN_TIMEOUT_MS + 60 * 1000` as the advance |
| t.05 | yes | yes | yes | store.test.ts, runProgress.test.ts and callable.test.ts all have the quoted describe blocks and tests; ran `npx vitest run` on this branch for `src/review/session/__tests__/` and `src/data/callable.test.ts`: all pass |

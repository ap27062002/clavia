---
slice: slice.lb-842-finished-clause-count
kind: today-check
checker: today-checker-lb842-fresh
made_at: 2026-11-15T16:00:00Z
status: done
---

# Today check: Gathering edits counts the clauses whose run has finished

Sample from `check.py --sample`: t.01, t.03 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | "Before LB-842, N was an estimate from the clock that" is in fe:review/logic/runProgress.ts line 6, describing pre-fix behaviour. Verified against the merge base (73fe53cc): `useEstimatedProgress.ts` ticked a `setInterval` every second and called `estimateDone(now - startedAt, total)` from `estimateProgress.ts`, counting up purely from elapsed clock time with no read of any clause's verdict. The claim holds for the pre-fix state it describes. |
| t.03 | yes | yes | yes | "It never goes down within a run, as a look that" is in fe:review/logic/runProgress.ts lines 18-19, live code. Read `nextShownFinished` (lines 17-21): `Math.min(Math.max(shown, finished, 0), total)` takes the greatest of the previously shown count and the newly finished count (never falling), then clamps to `total` (never passing it), exactly as claimed. |

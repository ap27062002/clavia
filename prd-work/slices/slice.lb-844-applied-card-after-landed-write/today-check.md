---
slice: slice.lb-844-applied-card-after-landed-write
kind: today-check
checker: today-checker-lb844-fresh
made_at: 2026-11-15T16:00:00Z
status: done
---

# Today check: an apply whose write landed no longer ends on a Failed card

Sample from `check.py --sample`: t.01, t.02 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | "the write is in the document from here on. A step after it that fails" is in fe:word/engine/apply/run/writePhase.ts, in the comment right after the second `run.context.sync()` inside `commit()`, describing pre-fix behaviour. Verified against the merge base (73fe53cc): `commit()`'s try block wrapped the write sync, `fixFonts`, and `restoreUserTrackMode` together, so a failure in the font fix-up or the track-mode put-back fell into the same `catch` as a write failure and went to `afterRejectedWrite`, which could return `status: 'error'` or `'unsafe'` even though the write itself had already landed. The claim holds for the pre-fix state it describes. |
| t.02 | yes | yes | yes | "if (!(await putTrackModeBackAfterFailure(userTrackMode))) trace.add('restore', 'FAILED');" is in fe:word/engine/apply/applyClause.ts, live code (appears twice: once after a successful runWord when `state.trackModeLeft` is set, once in the catch block). Read applyClause.ts's `attempt()`: `settled` (built from SETTLED_RE-matching statuses or `afterWrite`) is returned as `result` from `runWord` regardless of the later `putTrackModeBackAfterFailure` outcome; `trackMode.ts`'s `putTrackModeBackAfterFailure` runs a fresh `runWord` batch (the retry) and returns true/false, never throwing, so a second failure only adds the trace line and still returns the settled applied result, exactly as claimed. |

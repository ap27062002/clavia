---
slice: slice.legal-request-lift-out-joined-ask
kind: today-check
checker: today-checker (fresh agent, wrote nothing in this slice)
made_at: 2026-11-23T15:18:22Z
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Today check: lift a joined ask out into its own request

Sample from `check.py --sample`: t.01, t.04, t.06, t.08, t.09, t.10, t.11 (7 of 13 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RequestPage.tsx:598 is the button text in JoinedLine; it renders only when not pending, not lifted and ctx.liftOut is set (the 447 and 1479 hits are comments) |
| t.04 | yes | yes | yes | joinedAsk.ts:16-17 LIFT_OUT_CONFIRM title and lead; ctx.liftOut (RequestPage.tsx:3019) only calls setLiftAsk(e); doLiftOut runs only from the confirm's onConfirm at 4484 |
| t.06 | yes | yes | yes | RequestPage.tsx:578 pending = lifted_to 'pending' or ctx.lifting === e.id, shows "Lifting out…" with no button; 597 disables every button while lifting; 2991 returns early and the confirm is disabled={!!lifting} |
| t.08 | yes | yes | yes | RequestPage.tsx:586-594: with lifted_number the line reads "Lifted out as" plus a link calling ctx.go(number); without it "Lifted out into its own request" |
| t.09 | yes | yes | yes | intakeRecords.ts:1855-1861 builds joined only from row.msg (joinedFrom, liftedTo, liftedNumber); grep of app/src finds no other read of lift state and no split line read; book writes_fields (lift-out-joined-ask.md:13) names no msg |
| t.10 | yes | yes | yes | joinedAsk.ts:28-32 liftOutOutcome: ok gives "Lifted out as RQ-n", else res.error, else LIFT_OUT_FAILED; RequestPage.tsx:2994-2998 toasts success, error, and the catch uses failureMessage(err, LIFT_OUT_FAILED) |
| t.11 | yes | yes | yes | joinedAsk.ts:30 status 'lifted' with a number returns done with "Already lifted out as RQ-n" (a success toast); the book example at lift-out-joined-ask.md:176 says "Already moved to RQ-2145" |

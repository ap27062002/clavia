# Rules in code: slice.legal-request-lift-out-joined-ask (PR #878, LB-1034)

The diff itself adds one binding (app/src/data/callables.ts:1352-1369, app/src/data/intakeActions.ts:1518).
That flips `liftOutReady` to true, so the rules below, written in #838, now run for the first time.

| code | what it does | source |
|---|---|---|
| app/src/clavia/intake/RequestPage.tsx:3034 | offers Lift out only to the request's assignee or a legal admin (`canWorkRequest`), and only while the data source is bound (`liftOutReady`); everyone else sees no button | legal-request.lift-out-joined-ask.r.who-may-lift-out; dec.2026-11-21.the-assignee-or-a-legal-admin-lifts-out |
| app/src/clavia/intake/RequestPage.tsx:3490 | hides Lift out in the Overview tab's Recent Activity list (`liftOut: undefined`); it shows on the Activity tab only | screen.request-page.lift-out-joined-ask |
| app/src/clavia/intake/RequestPage.tsx:583-606 | hides Lift out on a line that is lifted out or being lifted (`lifted_to`, or lifted from this page) and shows "Lifted out as RQ-n" instead | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once |
| app/src/clavia/intake/RequestPage.tsx:3004, 605 | refuses a second lift while one runs on the page (`if (lifting) return`; every Lift out button disabled while `lifting`) | dec.2026-10-29.one-call-at-a-time-per-control |
| app/src/clavia/intake/RequestPage.tsx:4524-4528, app/src/clavia/intake/joinedAsk.ts:15-19 | waits for a confirm ("Lift this ask out into its own request?") before calling the automation | legal-request.lift-out-joined-ask.r.asks-first |
| app/src/clavia/intake/joinedAsk.ts:28-32 | treats an `ok: false` answer with `status: lifted` and a number as done ("Already lifted out as RQ-n"), not as a failure | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once |

The confirm was asked of the PM as F-2026-11-26-763667; Apoorva Ankit answered "keep the confirm" on 2026-11-30,
and the book now has it as legal-request.lift-out-joined-ask.r.asks-first (chg.2026-11-30.lift-out-asks-first).

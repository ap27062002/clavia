# Lift out into its own request (Legal Intake | Lift Out Joined Ask)

Book: `legal-request.lift-out-joined-ask` (part-4-requests). Tickets: LB-945 (built), LB-1034 (wired to the app).

On a request's Activity tab, a line Clavia joined from another channel thread offers "Lift out into its own
request" to the request's assignee and legal admins. Pressing it, and confirming, calls this automation with
the request and the line. It checks who is calling, claims the line once, files the line as the channel ask it
was through the create run, writes a split line on both requests, lets the first request drop the thread, marks
the line with its new request and tells the asker's thread.

## Automation

| automation | id | where |
|---|---|---|
| Legal Intake \| Lift Out Joined Ask | 6b0177b24116f0432c094bd6 | QA only (qa.unifyapps.com), deployed v4; not on UAT |

Inputs: `requestId`, `lineId`. Answer: `ok`, `error`, `number` (the new request, or the one it became before),
`status` (`lifting` or `lifted`).

## Callable data source (Clavia Legal App app-7d0745e1e831)

| Data source | id | export |
|---|---|---|
| Legal Lift Out Joined Ask | e_6b07f6e812e2ef3120200ce9 | `LEGAL_LIFT_OUT_JOINED_ASK` in `app/src/data/callables.ts`, used as `LIFT_OUT_JOINED_ASK` in `app/src/data/intakeActions.ts` |

Made by Code Builder on QA's app (26 Nov 2026, LB-1034). callables_call_automation, resourceVersion 10276,
version "-1", synchronous true. Unlike the other bindings in callables.ts, which are UAT's, this one is QA's,
because the automation is on QA only. A UAT to QA import that drops QA-only data sources would remove it; the
page then gets a "forbidden datasource" refusal on press. Data sources cannot be linked to the solution.

The other way round: if the join automations are ever moved to UAT, this data source must be made on UAT's
app too, and its UAT binding used. Otherwise UAT shows Lift out on joined lines and every press is refused.

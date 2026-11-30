---
nebula: 3
slug: "lb-intake-route-request"
name: "Legal Intake | Route Request"
summary: "Callable automation that matches a submitted legal request against the routing rules, sets assignee, handling and due date, and logs the routing as activity. Also covers the LB-94 due-date changes in Update Draft and Update Field."
entities: [{"kind":"automation","name":"Legal Intake | Route Request"},{"kind":"automation","name":"Legal Intake | Update Draft"},{"kind":"automation","name":"Legal Intake | Update Field"},{"kind":"object","name":"legal_request"},{"kind":"object","name":"legal_activity"}]
planIds: []
updatedAt: "2026-11-01T13:35:00.000Z"
---
Automation id `6ae3110f56c6807dc1e6dbdf`, deployed (version 2, deployment 3). Since 2026-11-30 QA runs v31: see `legal-intake-gated-submit-and-route-2026-11-30.md`. Called by Legal Intake | Create Request (gated) `6ae307518ca2527ac1dab5bb` after the request is stored. Since LB-867 (QA v15) the wrapper does not call it for a request somebody on the Legal team raises: see `legal-intake-create-request-legal-raises.md`.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `id` | string | the `legal_request` row id; required |
| in | `again` | boolean | true re-routes a request that is already triaged |
| out | `due` | integer | epoch ms written to `legal_request.due` |
| out | `dueSource` | string | `requester`, `rule`, `default`, or the source the row already had, left as it was (often empty) when nobody asked a date and no rule days apply |
| out | `ruleName`, `handling`, `assignee`, `say`, `activity` | | as before |

## Due date (book: `legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored`)

The date the person asked for (`neededBy`) is never undercut and never lost:

1. A matched rule with working days: due = later of `neededBy` and now + rule days. Source `requester` when `neededBy` is set, else `rule`.
2. No rule days, row already carries a due (the one Create Request stamped: its own routing's rule days, else the settings `defaultDueIn`, else 5): due = later of `neededBy` and that due, source `requester`. With no `neededBy` the due and source are left as they were, so the source is often empty. **Changed for LB-94 on 2026-11-01**: before, this branch kept the default and ignored `neededBy` (RQ-1422, RQ-1541 got Thu 5 Nov instead of the asked Fri 20 Nov, with an empty source).
3. No rule days and no due: due = later of `neededBy` and now + `defaultDueIn`, source `requester` or `default`.

`dueSource` is a plain string (pm:answers.md:136). Create Request writes none. The writers are Route Request (`requester`, `rule`, `default`, or the existing value; field list in `6ae3110f56c6807dc1e6dbdf_2.json` line 1108) and Update Field (`manual`, `6adca4097922217b4163b717_8.json` line 570).

## Related LB-94 changes in other automations

| Automation | Id | Version | Change |
|---|---|---|---|
| Legal Intake \| Update Draft | `6adcfd7f230de622dde3affc` | v14, deployed | A `neededBy` that lands on a non-working day or a holiday (from the intake settings) settles back to the working day before it. Decided by Vinay Khatri on 2026-11-01: needed-by is a deadline, so the earlier working day. |
| Legal Intake \| Update Field | `6adca4097922217b4163b717` | v8, deployed | Setting `due` by hand also writes `dueSource = manual`, the column's own word for a person by hand. |

## Evidence (orbit.uat, 1 Nov 2026)

| Case | Run | Result |
|---|---|---|
| No rule, asked later than default (before fix, v1) | deployed run on RQ-1541 | due Thu 5 Nov, source `""` ❌ |
| No rule, asked later than default | test `6ae736a83687116aed933650` (RQ-1541) | due Fri 20 Nov, `requester` ✅ |
| Same, live through the app after deploy | RQ-1550 | screen "Due 20 Nov", `requester` ✅ |
| Hand edit of due to 27 Nov (Update Field v8) | test `6ae73ef7659a54485d0cfb28` (RQ-1541) | due Fri 27 Nov, `manual` ✅ |
| No rule, asked earlier than the existing due | test `6ae73f0f662b51356ca4c652` (RQ-1541, asked 20 Nov, due 27 Nov) | due stays 27 Nov, `requester` ✅ |
| Asked date on a Sunday (Update Draft v13) | test `6ae73e5f6c50a7193cae5065` (`2026-12-06`) | neededBy Fri 4 Dec ✅ |
| Asked date on a weekday (Update Draft v13) | test `6ae73ea7659a54485d0cf818` (`2026-11-20`) | neededBy Fri 20 Nov, unchanged ✅ |

The Sunday case came from RQ-1475: the person said "5 weeks from now" and the assistant sent `2026-12-06` (trace on case `e_6ae71831c66626739d7c5109`, turn 4).

## Review follow-ups (Update Draft v14, deployed)

- A move back never lands before the moment of the call: "today, a Sunday" keeps Sunday (test `6ae750a2659a54485d100176`).
- A number at midnight UTC is read as that calendar day (test `6ae7509a6c50a7193cdf8178`: Mon 7 Dec stays Mon 7 Dec).
- A future Sunday still moves to the Friday before (test `6ae750a6659a54485d1001a5`).
- Open for the PM: q.legal-intake-settings-re-route-and-a-hand-set-due, q.legal-intake-settings-notice-deadline-on-a-day-off.

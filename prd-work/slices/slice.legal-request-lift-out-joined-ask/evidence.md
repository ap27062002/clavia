# Evidence: slice.legal-request-lift-out-joined-ask (LB-1034)

Run 26 Nov 2026, 15:13–15:16 IST. Local build of `fix/lb-1034-lift-out-wire` (dev server on port 5234,
`API_PROXY_TARGET=https://qa.unifyapps.com`), window 1440 x 900, signed in to QA as the session's legal user
(shown as "You" on lines it writes). Data source `e_6b07f6e812e2ef3120200ce9` on QA's app `app-7d0745e1e831`
calls Legal Intake | Lift Out Joined Ask `6b0177b24116f0432c094bd6` (deployed v4). Test data: RQ-1871, made
by Naman Kumar for LB-1034 ("QA LB-1034 ..." asks). Screenshots are on the Atlas ticket, not in git.

This is a smoke run of the binding, not a run of the agreed proof rows: those rows need named test users
(Priya, Sam, Mia, Ben, Omar) and a routing rule, and none of them has run yet. Their `last run` stays `not run`.

## Unit test

| test | result |
|---|---|
| `app/src/data/liftOutJoinedAsk.test.ts` (4 tests: binding id and automation, `liftOutReady` true, a call sends whole context and storedInputs with real `requestId` and `lineId`, a refusal comes back whole) | pass |
| `vitest run src/clavia/intake` plus the above (63 files, 688 tests) | pass |
| `tsc -b` | pass |

## Screen run

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| smoke: button shows | http://localhost:5234/intake/RQ-1871?tab=activity | a joined line offers Lift out | "Joined from another Slack thread" "Lift out into its own request" on both joined lines | pass | Atlas LB-1034 |
| smoke: confirm | same, press Lift out on the "QA LB-1034 v6 check" line | a confirm before anything is made | "Lift this ask out into its own request?" "This makes it its own request and tells the asker in their thread." Cancel, Lift out | pass | Atlas LB-1034 |
| smoke: lifted | same, press Lift out in the confirm | a new request; a split line on the first; Lift out gone from that line; the joined line stays | "You lifted a joined ask out into RQ-1897: it was joined, then split"; the v6 line still shows, with "Lifted out as RQ-1897" and no Lift out; the other joined line still offers Lift out | pass | Atlas LB-1034 |
| smoke: new request | http://localhost:5234/intake/RQ-1897?tab=activity | the new request, from the asker, via Slack, with a split line | "RQ-1897 · From naman.kumar · via Slack"; "You was joined to RQ-1871, then lifted out into its own request"; Details: "Came in on Slack · Direct message", Priority Urgent, Type NDA, Counterparty Orion Data Systems Ltd | pass, with backend findings below | Atlas LB-1034 |
| smoke: run | Legal Intake \| Lift Out Joined Ask run `6b07ff7a1cec3a1cf4f0a932` | one run, every step done | COMPLETED in 23.7 s; steps include "May they lift it out?", "Claim the line", "File it as the channel ask it was", "Say so on both requests", "The first request lets the thread go", "Tell the second thread" | pass | — |

## Backend findings (not this PR; for the automation's owner)

1. RQ-1897's split line is written with the presser as `who` and the words "was joined to RQ-1871, then
   lifted out into its own request", so the page reads "You was joined to RQ-1871 …".
2. RQ-1897's Activity holds no line with the asker's words ("QA LB-1034 v6 check: urgent legal, …"). The
   rule says the new request is made "with the line's words".
3. The ask said "before 5 December"; RQ-1897 has "Due No date".

## States

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the first lift-out of a line that was never lifted | press on the v6 line (no lifted-out marker yet) | reopen of RQ-1871 after the lift | first: "Lift out into its own request"; second: "Lifted out as RQ-1897", no button | pass |
| selector | none: the request page has no workspace or account picker that changes which lines the Activity tab reads | — | — | — | n/a |

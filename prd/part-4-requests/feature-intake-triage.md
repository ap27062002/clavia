---
id: feat.intake-triage
kind: feature
title: Route it and chase what is missing
part: part-4-requests
depth: full
status: draft
actors: [actor.clavia, actor.lawyer, actor.legal-admin]
---

# Route it and chase what is missing

## 1. Job
When an ask lands and nobody has looked at it, I want the right person to own it, the right amount of it done by Clavia, and the details legal needs already asked for, so nothing sits in a pile waiting for somebody to triage it by hand.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-triage.scope.route | in | running the ordered routing rules over a request: the first one that fits sets the owner, how much Clavia does alone, and the floor under the due date, as feat.intake-triage.scope.due-date sets out | it is the one decision that puts confidential work in front of a named person | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json "String NO_FIT = 'No routing rule fits'" · be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json "6ae3110f56c6807dc1e6dbdf" |
| feat.intake-triage.scope.no-rule-fits | in | no rule fitting being a real outcome and not a failure: the request is made unassigned, the answer still carries a rule name, and the screen says so when it confirms the submission | an outcome reported as a match that never happened is a lie a lawyer then acts on. Since LB-113 the rules run on the server, in Route Request, after Create Request has stored the row, so the "nothing fits" answer is the server's own and no handover can lose it | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json "No routing rule fits this request, so it waits unassigned" · fe:data/intakeActions.ts "still carries a rule name" |
| feat.intake-triage.scope.reroute | in | a person running the rules again over one request, from the list or from its page | assignment is the rules' job, so the honest control is to run them again rather than to pick a name. This is a control of the superseded layer and the app no longer has it: LB-72 retired `route_request`, the request's menu now offers only the requester view and Copy link, and the rules are run once, at submission. What the app gained in its place is the assignee picker of feat.intake-work.scope.prototype-controls, which is the opposite answer to the same question | fe:data/automationTypes.ts "The five retired intake automations" · fe:clavia/intake/RequestPage.tsx "label: 'Open Requester View'" |
| feat.intake-triage.scope.check-details | in | checking a request against its own type's checklist and recording which items are still missing, in the workspace's own words | legal cannot start on an NDA with no counterparty, and the checklist is what says so. LB-72 retired `check_details` and no screen calls anything in its place, so what the app does today is read `missing_details` and render the labels as they arrive; nothing in the app writes the field | fe:data/intakeRecords.ts "settings LABELS, verbatim" · fe:data/automationTypes.ts "The five retired intake automations" |
| feat.intake-triage.scope.required-details | in | the per-type checklist of what must be collected before routing, for example an NDA needing the counterparty, mutual or one-way, who signs, and what it is for | the checklist shapes the request record and the check-details action writes it, so it stays with the request and not with Settings | pm:request-2026-10-28.md "what Clavia must collect before routing" |
| feat.intake-triage.scope.due-date | in | the due date being the later of two things: the date the person asked for, and the matched rule's working days counted from today. A relative phrase like "next week" is turned into a definite working day at the moment the request is submitted, and the request records which of the two set the date | settled on 2026-10-28. The rule's days are a floor on the time legal gets, not a ceiling on the due date: a requester may ask for more time than the rule gives and never for less, so asking for a later date than the rule allows is granted, and asking for a sooner one is where the floor bites. RQ-1052 is a counter-example on both counts. "Next week" was later than the rule's 30 October, so it was more time, so the requester's date should have been the stored one and the 30th was wrong. And at the time the conversation path never recorded the date asked for at all (since LB-94 it does: Update Draft keeps it in needed-by and Route Request floors it, recording `requester` as the source even when the floor wins), so there were never two numbers to compare, which is why the tighter one was stored. One exception since 2026-11-21: a request raised from the Slack form with no due date has none, and legal sets one later (dec.2026-11-21.a-form-with-no-due-date-has-none) | pm:answers.md "the matched routing rule's working days are a floor" · fe:clavia/intake/common.tsx "Where the due date came from" |
| feat.intake-triage.scope.clavia-first-pass | in | Clavia routing and chasing on its own, with nobody clicking anything | dec.2026-10-28.prototype-is-the-target: today a person starts both from a screen, and in the prototype Clavia does it before legal picks the request up | pm:request-2026-10-28.md "before legal picks it up" |
| feat.intake-triage.scope.rule-record | out | making, editing, reordering and switching off a routing rule | they are Settings: part-9-settings owns the rule record, and this feature owns only the action that runs the rules | pm:request-2026-10-28.md "This is an ordered list of rules" |
| feat.intake-triage.scope.check-again | out | asking for the missing-details check again from the request page | the PM took Check again off the Overview tab with the What legal still needs block (LB-426): the check runs once when the request is made, and what is still missing is the AI summary's Needed point | pm:answers.md "yes, remove both, as the prototype has neither" |
| feat.intake-triage.scope.split | out | splitting one message that asks for several things into linked requests | out of scope this run: the request record carries the field that would hold the siblings and nothing writes it, and the behaviour is part of the channel steps in Settings | pm:request-2026-10-28.md "split one message that asks for several things" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-triage.step.reroute-from-list | run the rules again over a request that is with the wrong person | screen.intake-list.assignee-reroute | obj-lb-request.lb-intake-route-request |
| feat.intake-triage.step.reroute-from-page | run the rules again from the request's own menu | screen.request-page.more-reroute | obj-lb-request.lb-intake-route-request |
| feat.intake-triage.step.check-from-menu | ask what is still missing | screen.request-page.more-check | obj-lb-request.lb-intake-check-details |
| feat.intake-triage.step.check-from-summary | ask what is still missing from the summary that lists it: **out of scope since LB-426** (feat.intake-triage.scope.check-again), the control is gone and the check runs once, when the request is made | screen.request-page.check-again | obj-lb-request.lb-intake-check-details |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.intake-triage.work.route | a request is routed with nobody at a screen, as soon as it arrives | actor.clavia | obj-lb-request.lb-intake-route-request |
| feat.intake-triage.work.chase | the details the request type asks for are chased in the thread it came from, before legal picks it up | actor.clavia | obj-lb-request.lb-intake-check-details |

Nothing starts either action without a person today; each row above is a target under [dec.2026-10-28.prototype-is-the-target](../decisions/dec.2026-10-28.prototype-is-the-target.md).

## 5. Targets
| target | why it matters here |
|---|---|
| target.intake-acknowledge | the acknowledgement is what buys the time this triage takes |

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope
None: every scope row on this page is settled. The due-date row was settled by the PM on 2026-10-28, under q.intake-due-date-winner, whose answer is a floor rather than either option as it was offered. The first-pass row is in, as a target, under [dec.2026-10-28.prototype-is-the-target](../decisions/dec.2026-10-28.prototype-is-the-target.md), and the depth of full is [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md).

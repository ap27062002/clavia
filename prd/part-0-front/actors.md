---
id: book.actors
kind: front
title: Actors
status: draft
---

# Actors

Everyone and everything that starts an action: people by role, programs, agents, outside systems and attackers.
"Starts actions" lists the actions this actor starts with no screen control. Actions started from a screen are on the screens index.

| id | name | type | wants | may | must not | starts actions | source |
|---|---|---|---|---|---|---|---|
| actor.requester | Requester | person | get legal's help without learning legal's tools | raise a request, read their own ones, and answer what legal asks them for | touch a request they did not submit, or see a comment or an internal note | n/a: starts its actions from screens | fe:data/intakeActions.ts:27 "a requester may only touch requests they" |
| actor.lawyer | Lawyer | role | pick up the right work and keep the person who asked told | read any request, move its status by hand with the status control, which is how a request Clavia never starts gets moved at all, post a reply, a comment or a note, run the routing rules again, and check what is still missing | let an internal note reach the requester | n/a: starts its actions from screens | fe:data/intakeActions.ts:28 "admins and lawyers may touch any" |
| actor.legal-admin | Legal admin | role | set up where asks arrive and who they go to | everything a lawyer may, plus the admin-only overrides the intake automations accept | pass an override that records the move as somebody who did not make it | n/a: its own screens are Settings, not written this run | fe:data/intakeActions.ts:30 "inputs are ADMIN-ONLY OVERRIDES" |
| actor.clavia | Clavia | agent | do the first pass on every ask, so a lawyer starts from a draft and not from an email | read an ask, fill in the request, chase a detail that is missing, run the routing rules, move the status when it starts work, and draft the first document | send a document out when the matched rule says a lawyer must look first | obj-lb-request.lb-intake-route-request, obj-lb-request.lb-intake-check-details, obj-lb-request-activity.lb-intake-post-activity, obj-lb-request.lb-intake-change-status (all four a target under dec.2026-10-28.prototype-is-the-target; nothing starts them without a person today. The status move is new: on 2026-10-28 routing was settled to leave the status alone and Clavia to move it itself when it starts work) | pm:request-2026-10-28.md:22 "does the first pass on each one" |
| actor.stakeholder | Stakeholder | person | follow and shape a request they are not the owner of, because the deal is theirs | read the request and post a reply the person who asked can see, and go on taking part in that conversation as freely as the requester does | read a comment or an internal note: only rows marked for the requester's side are theirs, and nothing else on the thread is | n/a: starts its actions from the requester view's own screens | pm:answers.md:21 "read and post on the requester-visible layer only" |
| actor.channel | Channel | outside | hand legal an ask from where the person already works | bring in a message and its attachments as a new request | decide who owns the request: the routing rules do that | n/a: the connector that calls in is a Settings record, not written this run | fe:data/intakeRecords.ts:275 "export const SOURCE_LABEL" |
| actor.link-guesser | Link guesser | attacker | read somebody else's request by changing the number in the address of a requester view, which needs no seat | today, more than it should: the requester view's route carries no authority check and its activity read narrows on the request alone, so a guessed number returns every row of that request, internal notes and comments included, as obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row says; the missing-details check resolves nobody either, as obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor says | open a request they did not submit, read a comment or an internal note on any request, or reach any action that writes | n/a: an attacker starts nothing a rule allows | fe:App.tsx:48 "element={<RequesterPortal />}" · fe:data/intakeRecords.ts:536 "property: 'properties.request'" |

## Open questions
None: no question blocks an actor row. What Clavia starts on its own was settled by [dec.2026-10-28.prototype-is-the-target](../decisions/dec.2026-10-28.prototype-is-the-target.md).

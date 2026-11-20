---
id: obj-lb-request.assign
kind: action
thing: obj-lb-request
verb: domain
title: Give a request to a lawyer
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.intake-list.assignee-option, screen.request-page.assignee-option]
started_by: []
touches: [obj-lb-request.l.assignee]
writes_fields: [obj-lb-request.f.assignee, obj-lb-request.f.updated-at]
writes_history: [kind.obj-lb-request-activity-kind.assign]
edits_kinds: []
status: removed
old_ids: []
---

# Give a request to a lawyer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-assign.md](../../answers/obj-lb-request-assign.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Superseded: not what Intake does now.** The record this page is written against has not gone anywhere; it is simply no longer the one the assignee menus write. They give a request to a person through legal-activity.legal-intake-update-field, so this page has code at last, but on the new record. It is kept as removed history of the target it described.

This page was written as a target, because the walkthrough showed a picker that searches the legal team and the app then had none — the assignee was shown and not picked, and running the routing rules again was the one way a request changed hands. That is no longer true: a picker ships, and it offers only members on the legal side, which is what the PM settled. What it still does not do is mark a request as hand-assigned, so nothing yet stops a later routing run from taking it back; that half of the decision is carried to the live record. The page stays apart from obj-lb-request.lb-intake-route-request, which is how the rules decide an owner.

## 2. Rules

#### obj-lb-request.assign.r.points-it-at-the-person-picked · Picking a person points the request at them and logs it
**When** somebody picks a member of the legal team for a request, **the system shall** point the request at that member, stamp the time of the write, put one entry on the activity thread naming who gave it to whom, and mark the request as hand-assigned so a later routing run leaves it alone entirely.

```rule
id: obj-lb-request.assign.r.points-it-at-the-person-picked
ears: event
uses: [obj-lb-request.f.assignee, obj-lb-request.f.updated-at, obj-lb-request.l.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.assign.x.picked-from-the-menu]
proofs: []
sources:
  - pm:answers.md "a hand-picked owner is kept and running the rules again leaves the request alone entirely"
  - be:entities/ENTITY_TYPE/OBJ_lb_request_3.json "assignee"
```

#### obj-lb-request.assign.r.only-the-legal-side-may-be-picked · Only somebody on the legal side may be given a request
**If** the member picked is not on the Legal side (does not hold the Legal access role, at any level, dec.2026-11-19.side-and-level-roles-given-by-six-teams), **then the system shall** refuse and leave the request where it was, so a request never sits with somebody who cannot work it; no code refuses this today. The member record's side column was the only thing that could have been tested; since dec.2026-11-02.no-member-records no member row is read, and the side the retired resolver reports is legal exactly when the person holds an app Legal role. That read is a gap: the decided side is the Legal access role, read from the settings row's `legalAccess`.

```rule
id: obj-lb-request.assign.r.only-the-legal-side-may-be-picked
ears: unwanted
uses: [obj-lb-request.f.assignee, obj-lb-request.c.may-touch]
cases: []
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [obj-lb-request.assign.x.a-requester-cannot-be-given-it]
proofs: []
sources:
  - pm:answers.md "any member on the legal side, and the picker offers nobody else"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
  - be:entities/ENTITY_TYPE/OBJ_lb_member_2.json "side"
  - be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_3.json "String side = legal ? 'legal' : 'business'"
```

#### obj-lb-request.assign.r.unassign-is-the-same-control · The same picker takes a request off somebody
**When** somebody chooses nobody in the picker, **the system shall** empty the owner, leave the handling and the rule as they are, and log that the request was put back for anybody to pick up.

```rule
id: obj-lb-request.assign.r.unassign-is-the-same-control
ears: event
uses: [obj-lb-request.f.assignee, obj-lb-request.f.handling]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.assign.x.put-back-to-nobody]
proofs: []
sources:
  - fe:clavia/intake/common.tsx "Unassigned"
  - pm:request-2026-10-28.md "a person, or leave it in Unassigned"
```

## 3. Examples

```example
id: obj-lb-request.assign.x.picked-from-the-menu
rules: [obj-lb-request.assign.r.points-it-at-the-person-picked]
case: outside
states: []
given:
  - RQ-1052 is owned by nobody, and its handling is a lawyer
  - Priya is a lawyer on the legal side
when: Tom picks Priya in the assignee menu on RQ-1052
then:
  - RQ-1052 is owned by Priya, and her name is shown in place of Unassigned
  - RQ-1052 appears in Priya's Assigned to Me view
  - the activity thread names Tom as the one who gave it to her
proof: none
```

```example
id: obj-lb-request.assign.x.a-requester-cannot-be-given-it
rules: [obj-lb-request.assign.r.only-the-legal-side-may-be-picked]
case: who-may
states: []
given:
  - Ana is a requester, not on the legal side
  - actor.link-guesser is signed in as a requester who did not submit RQ-1052
when: either of them is picked for RQ-1052, or tries to pick somebody
then:
  - the request is refused and RQ-1052 keeps the owner it had
  - the picker never offers a requester as somebody a request can be given to
proof: none
```

```example
id: obj-lb-request.assign.x.put-back-to-nobody
rules: [obj-lb-request.assign.r.unassign-is-the-same-control]
case: outside
states: []
given:
  - RQ-1052 is owned by Priya, who is away
when: Tom chooses nobody in the picker
then:
  - RQ-1052 has no owner and shows as Unassigned
  - RQ-1052 appears in the Unassigned view for anybody to pick up
  - the rule it was routed by, and its handling, are unchanged
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-request.assign~obj-lb-request.l.assignee | obj-lb-request.l.assignee | new-for-all | the request is pointed at the member picked, or at nobody; the member row is read to show their name and is never written, and a later routing run leaves the pointer alone | obj-lb-request.assign.r.points-it-at-the-person-picked | decided | pm:request-2026-10-28.md "An assignee picker that searches" |

## 5. People part way through
None: picking an owner does not touch the status, so nobody's wait starts or ends because of it. The two waits on the thing page belong to obj-lb-request.lb-intake-change-status.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.assign.k.same-time | same-time | obj-lb-request.assign.r.points-it-at-the-person-picked |
| obj-lb-request.assign.k.copy | copy | n/a: a request is never copied, so an owner is never copied either |
| obj-lb-request.assign.k.outside | outside | obj-lb-request.assign.x.picked-from-the-menu |
| obj-lb-request.assign.k.who-may | who-may | obj-lb-request.assign.r.only-the-legal-side-may-be-picked |
| obj-lb-request.assign.k.time | time | n/a: picking an owner takes effect at once and moves no date |
| obj-lb-request.assign.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| obj-lb-request.assign.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.assign.t.picker | screen.request-page.assignee-option | the member's name, with You beside the signed-in person | the person list this row called a target now ships, on the same control on the request page and on the list; what it says is settled against the live record, not this one, and the You mark is the part still missing | obj-lb-request.assign.r.points-it-at-the-person-picked | no |
| obj-lb-request.assign.t.list-picker | screen.intake-list.assignee-option | the member's name | same control, same list of people: the finding that the list offered only a re-run of the routing rules no longer holds | obj-lb-request.assign.r.points-it-at-the-person-picked | no |
| obj-lb-request.assign.t.menu-label | screen.request-page.assignee-button | Priya has it, or Nobody has it yet | the label was accurate and the finding beside it was that no picker sat under it; one does now, with Unassign on it, so the label no longer promises something absent | obj-lb-request.assign.r.points-it-at-the-person-picked | no |

## 8. Open questions

```question
id: q.obj-lb-request-assign-beats-the-rules
blocks: [obj-lb-request.assign.r.points-it-at-the-person-picked, obj-lb-request.assign.r.unassign-is-the-same-control, obj-lb-request.assign.k.same-time, obj-lb-request.assign~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins]
ask: The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one.
options: [a hand-picked owner is kept, and running the rules again leaves it alone unless somebody asks for it to be overwritten; the rules always win when they are run, and the hand-picked owner is overwritten; a hand-picked owner is kept and the rules may still change the handling and the due date]
recommended: a hand-picked owner is kept and the rules may still change the handling and the due date
default_if_no_answer: a hand-picked owner is kept and the rules may still change the handling and the due date
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: a hand-picked owner is kept and running the rules again leaves the request alone entirely, unless somebody asks for it to be overwritten, so the rules change neither the owner nor the handling nor the due date (pm:answers.md "leaves the request alone entirely")
```

```question
id: q.obj-lb-request-assign-who-may-be-picked
blocks: [obj-lb-request.assign.r.only-the-legal-side-may-be-picked, obj-lb-request.assign.x.a-requester-cannot-be-given-it]
ask: Who may a request be given to? The walkthrough says the picker searches the legal team and says nothing about who else might appear in it. The member record carries a side, so the side is testable; nothing tests it today, because nothing picks an owner at all. Who may do the picking is settled by this page's who_may and by obj-lb-request.r.who-may, not here.
options: [any member on the legal side, and the picker offers nobody else; any member on the legal side, and a legal admin may also pick somebody outside it, recorded as an override; any member at all, on the grounds that who may work a request is a matter for the people in it and not for a stored test]
recommended: any member on the legal side, and the picker offers nobody else
default_if_no_answer: any member on the legal side, and the picker offers nobody else
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: any member on the legal side, and the picker offers nobody else (pm:answers.md "any member on the legal side, and the picker offers nobody else")
```

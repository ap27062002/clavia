---
id: obj-lb-request.lb-intake-check-details
kind: action
thing: obj-lb-request
verb: domain
title: Check what a request is still missing
who_may: [actor.lawyer, actor.legal-admin, actor.clavia]
started_from: [6ae1a4eee88be842a1321ac6, screen.request-page.more-check, screen.request-page.check-again]
started_by: [obj-lb-request.lb-intake-create-request]
touches: [obj-lb-request.l.deal]
writes_fields: [obj-lb-request.f.missing-details, obj-lb-request.f.updated-at]
writes_history: []
edits_kinds: []
status: removed
old_ids: []
---

# Check what a request is still missing

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-lb-intake-check-details.md](../../answers/obj-lb-request-lb-intake-check-details.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Nothing here was deleted; the detail check simply has nobody left to call it.** The workflow file
this page quotes throughout is still in the repo, and the version it declares live
(`be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "workflowVersion"`) is the same
1 the file name carries, so every quote below still lands on the definition it was read from. The
three starts it had are gone from the frontend: the
two menu controls were not rewritten, and the create run that called it is retired with it
(`fe:data/automationTypes.ts "The five retired intake automations"`). Intake's writes now go to
the Legal set (`fe:data/intakeActions.ts "LB-72: Intake writes go to the agent team"`), where
`legal_request.missing` and `legal_request.ready` are the fields that carry what is still wanted.

Read `status: removed` as **no screen and no run reaches this check now**. That matters for one rule
in particular: this run never resolved who was calling it, which was an open hole. It was not closed;
it was stranded, because the control that reached it is no longer on any screen. Which is a different
claim from "fixed", and the difference is why this page is kept.

What works out what a request still lacks now is legal-request.legal-intake-update-draft, as the
assistant fills a draft, and no button checks again.

Each request type has its own checklist of details legal must have before the work starts, kept in the workspace's settings. This run reads that checklist, tests the request against the ones it knows how to test, and stores the labels it still does not have. The create automation calls it once; a lawyer calls it again from the request menu or from Check again beside "What legal still needs".

## 2. Rules

#### obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing · The checklist for the type decides, and the labels are stored as the workspace wrote them
**When** a request's details are checked, **the system shall** read the checklist the workspace holds for that request's type, and store on the request every label it does not yet satisfy, word for word as the workspace wrote it.

```rule
id: obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing
ears: event
uses: [obj-lb-request.f.missing-details, obj-lb-request.f.type]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-check-details.x.nda-missing-the-purpose]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "satisfied['counterparty']"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "missing_details: missingList.collect { it.toString() }"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "properties.missing_details"
  - be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json "List miss = asList(req.missing)"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "Store the missing details on the request"
```

#### obj-lb-request.lb-intake-check-details.r.a-date-counts-only-from-the-requester · A date detail counts as given only when the person who asked gave it
**While** every request carries a provisional due date from the moment it is made, **the system shall** count a date detail as given only when the request's due source is the requester, so a date nobody asked for never satisfies the checklist.

```rule
id: obj-lb-request.lb-intake-check-details.r.a-date-counts-only-from-the-requester
ears: state
uses: [obj-lb-request.f.due-source, obj-lb-request.f.due]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-check-details.x.when-it-is-needed]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "dueByRequester = norm"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "value('due_source')) == 'requester'"
```

#### obj-lb-request.lb-intake-check-details.r.a-label-it-cannot-test-is-never-missing · A label it has no test for is reported as not checked, never as missing
**If** a checklist label is not one the run knows how to test, **then the system shall** leave it out of what is missing, list it as not checked by the run, and say so in its message, so nobody reads a silence as an answer.

```rule
id: obj-lb-request.lb-intake-check-details.r.a-label-it-cannot-test-is-never-missing
ears: unwanted
uses: [obj-lb-request.f.missing-details]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-check-details.x.who-signs-for-them]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "notCheckedList << lbl"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "Not checked automatically"
```

#### obj-lb-request.lb-intake-check-details.r.no-checklist-clears-what-was-there · With no checklist to read, the stored list is emptied
**If** the request's type has no checklist, or the workspace carries no request detail settings, or those settings cannot be read, **then the system shall** store an empty list on the request and say nothing was checked, which clears anything an earlier run had recorded as missing; obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list is what must replace this.

```rule
id: obj-lb-request.lb-intake-check-details.r.no-checklist-clears-what-was-there
ears: unwanted
uses: [obj-lb-request.f.missing-details]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-check-details.x.settings-cannot-be-read]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "has no detail list, so nothing was checked"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "no request detail settings"
```

#### obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list · A run that could check nothing leaves the stored list alone
**If** the request's type has no checklist, or the workspace settings are missing or cannot be read, **then the system shall** leave the stored list of missing details exactly as it found it and say on screen that nothing was checked, so a request nobody has checked never reads as a request with nothing outstanding.

```rule
id: obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list
ears: unwanted
uses: [obj-lb-request.f.missing-details]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-check-details.x.a-check-that-checked-nothing]
proofs: []
sources:
  - pm:answers.md "leave the stored list alone when nothing could be checked, and say on screen that nothing was checked"
```

#### obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others · This run resolves who is calling it and refuses a stranger
**If** a caller who may not touch the request calls this run on it, **then the system shall** refuse and write nothing, resolving the acting member first exactly as the other four intake automations do.

```rule
id: obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others
ears: unwanted
uses: [obj-lb-request.c.may-touch]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-check-details.x.the-guesser-is-refused]
proofs: []
sources:
  - pm:answers.md "gate it like the others, and refuse a caller who may not touch the request"
```

#### obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor · Today this one run never asks who is calling it
**If** somebody who may not touch a request calls this run on it, **then the system shall** read that request and write to it anyway, because this is the one intake automation whose saved definition holds no call to the actor-resolving automation, and nothing outside it supplies one: the app that calls an intake run passes no actor of its own at all, so there is no acting member for the run to be refused against. obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others is what must replace this.

```rule
id: obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor
ears: unwanted
uses: [obj-lb-request.c.may-touch]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-check-details.x.guesser-can-run-it]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "properties.missing_details"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "object_type"
  - fe:data/intakeActions.ts "Nothing here passes an actor"
```

## 3. Examples

```example
id: obj-lb-request.lb-intake-check-details.x.nda-missing-the-purpose
rules: [obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing]
case: outside
states: []
given:
  - the workspace's NDA checklist asks for the counterparty, whether it is mutual, who signs for them, and what it is for
  - RQ-1052 names Northwind Ltd and carries no purpose
when: Tom presses Check again on RQ-1052
then:
  - the stored missing details hold the workspace's own label for what it is for
  - the panel lists that label exactly as the workspace wrote it, curly apostrophe included
  - the counterparty label is not listed, because Northwind Ltd is on the request
proof: none
```

```example
id: obj-lb-request.lb-intake-check-details.x.when-it-is-needed
rules: [obj-lb-request.lb-intake-check-details.r.a-date-counts-only-from-the-requester]
case: time
states: []
given:
  - RQ-1052 carries a due date the create automation worked out, so its due source is the default
  - the NDA checklist asks when it is needed
when: the details of RQ-1052 are checked
then:
  - the label for when it is needed is reported as still missing, even though a date is stored
  - once Ana gives a date and it is stored with the requester as the source, the same check no longer reports it
proof: none
```

```example
id: obj-lb-request.lb-intake-check-details.x.who-signs-for-them
rules: [obj-lb-request.lb-intake-check-details.r.a-label-it-cannot-test-is-never-missing]
case: outside
states: []
given:
  - the NDA checklist asks who signs for the other side, and the run has no test for it
when: the details of RQ-1052 are checked
then:
  - that label is not stored as missing
  - the message says it was not checked by the run, so a lawyer knows to look themselves
proof: none
```

```example
id: obj-lb-request.lb-intake-check-details.x.settings-cannot-be-read
rules: [obj-lb-request.lb-intake-check-details.r.no-checklist-clears-what-was-there]
case: part-done
states: []
given:
  - RQ-1052 already has two labels stored as missing
  - the workspace's request detail settings have been left in a shape the run cannot read
when: Tom presses Check again on RQ-1052
then:
  - the two labels are gone from the request
  - the panel says nothing is missing, which is not what anybody meant
  - the message says the settings could not be read
proof: none
```

```example
id: obj-lb-request.lb-intake-check-details.x.a-check-that-checked-nothing
rules: [obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list]
case: outside
states: []
given:
  - RQ-1052 already has two labels stored as missing
  - the workspace's request detail settings cannot be read
when: Tom presses Check again on RQ-1052
then:
  - the two labels are still stored, and still shown
  - the panel says nothing was checked, which is not the same as nothing being missing
  - Tom knows to look himself rather than reading silence as an answer
proof: none
```

```example
id: obj-lb-request.lb-intake-check-details.x.the-guesser-is-refused
rules: [obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others]
case: who-may
states: []
given:
  - actor.link-guesser is signed in as a requester and did not submit RQ-1052
when: the guesser calls this run on RQ-1052
then:
  - the run resolves the acting member, finds they may not touch RQ-1052, and refuses
  - no missing details are written, and RQ-1052 is unchanged
  - the same caller is refused by all five intake automations rather than four of them
proof: none
```

```example
id: obj-lb-request.lb-intake-check-details.x.guesser-can-run-it
rules: [obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor]
case: who-may
states: []
given:
  - actor.link-guesser is signed in as a requester and did not submit RQ-1052
when: the guesser calls this run on RQ-1052
then:
  - the run reads RQ-1052 and writes its missing details
  - nothing refuses the call, and nothing records who made it
  - the other four intake automations would have refused the same caller
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-request.lb-intake-check-details~obj-lb-request.l.deal | obj-lb-request.l.deal | keep | the deal is read for its amount, to decide whether the deal value detail is satisfied, and is never written | obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing | today | be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json "hasDealValue = text(value('deal_key')) != ''" |

## 5. People part way through
None: this run records what legal is waiting for in words, and never writes which side the work is waiting on. The two waits on the thing page belong to obj-lb-request.lb-intake-change-status.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.lb-intake-check-details.k.same-time | same-time | obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing |
| obj-lb-request.lb-intake-check-details.k.copy | copy | n/a: a request is never copied, so a checklist result is never copied either |
| obj-lb-request.lb-intake-check-details.k.outside | outside | obj-lb-request.lb-intake-check-details.x.nda-missing-the-purpose |
| obj-lb-request.lb-intake-check-details.k.who-may | who-may | obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others |
| obj-lb-request.lb-intake-check-details.k.time | time | obj-lb-request.lb-intake-check-details.x.when-it-is-needed |
| obj-lb-request.lb-intake-check-details.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| obj-lb-request.lb-intake-check-details.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.lb-intake-check-details.t.nothing-missing | screen.request-page.check-again | What legal still needs, and below it Nothing is missing — no longer shown: the block left the Overview tab with LB-426 | the same words were shown when the type has no checklist and nothing was checked at all, so a request nobody has checked reads like a request with nothing outstanding; obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list settles that the panel must say nothing was checked instead | obj-lb-request.lb-intake-check-details.r.no-checklist-clears-what-was-there | no |
| obj-lb-request.lb-intake-check-details.t.check-what-is-missing | screen.request-page.more-check | Check what is missing | the run also writes the result onto the request, so it changes the record and not only the panel | obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing | no |
| obj-lb-request.lb-intake-check-details.t.ai-summary | screen.request-page.ai-summary-toggle | AI Summary, with what is still needed from the requester inside it | the summary's Needed point is read from the stored list this run keeps (Request Summary: "List miss = asList(req.missing)"), and since LB-426 nothing on the page runs this check again, so an item the requester gives after the request is made stays listed as needed | obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing | no |

## 8. Open questions

```question
id: q.obj-lb-request-check-again-goes-with-the-block
blocks: [obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing]
ask: LB-426 takes the What legal still needs block off the Overview tab. Check again sits inside it and is the only control left that runs this check again. When the block goes, should Check again go too?
options: [yes, remove both, as the prototype has neither; the check still runs once when a request is created (recommended); remove the list from Overview and move Check again into the request's menu]
recommended: yes, remove both, as the prototype has neither; the check still runs once when a request is created
default_if_no_answer: yes, remove both, as the prototype has neither; the check still runs once when a request is created
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option (pm:answers.md "yes, remove both, as the prototype has neither"), and what is still missing is shown in the AI summary (pm:answers.md "push this in ai summary"), which Request Summary already does as its Needed point
```

```question
id: q.obj-lb-request-check-details-gate
blocks: [obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor, obj-lb-request.lb-intake-check-details.k.who-may]
ask: Four of the five intake automations resolve the acting member and refuse somebody who may not touch the request. This one does not, so anybody signed in can run it on any request and change what it stores. Should it be gated like the others?
options: [gate it like the others, and refuse a caller who may not touch the request; leave it ungated, because it only rewrites a list it worked out itself from the request; leave it ungated when the create automation calls it, and gate it when a person calls it from a screen]
recommended: gate it like the others, and refuse a caller who may not touch the request
default_if_no_answer: gate it like the others, and refuse a caller who may not touch the request
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: gate it like the others, and refuse a caller who may not touch the request (pm:answers.md "gate it like the others, and refuse a caller who may not touch the request")
```

```question
id: q.obj-lb-request-check-clears-the-list
blocks: [obj-lb-request.lb-intake-check-details.r.no-checklist-clears-what-was-there]
ask: When the run cannot read a checklist at all, it still writes an empty list over whatever was stored as missing, and the panel then reads Nothing is missing. Should a run that checked nothing leave the stored list alone?
options: [leave the stored list alone when nothing could be checked, and say on screen that nothing was checked; keep writing the empty list, as the code does today; write the empty list but mark the request as never checked, so the panel can tell the two apart]
recommended: leave the stored list alone when nothing could be checked, and say on screen that nothing was checked
default_if_no_answer: keep writing the empty list, as the code does today
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: leave the stored list alone when nothing could be checked, and say on screen that nothing was checked (pm:answers.md "leave the stored list alone when nothing could be checked")
```

---
id: book.answer-obj-lb-request-lb-intake-check-details
kind: generated
title: What happens when someone does this: Check what a request is still missing
status: generated
---

# What happens when: Check what a request is still missing

Action `obj-lb-request.lb-intake-check-details`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/lb-intake-check-details.md](../part-4-requests/obj-lb-request/lb-intake-check-details.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Clavia (`actor.clavia`).
- **Started from:** "Check again, and Checking… while it runs" on Request page (**gone from the code: taken off the Overview tab with the What legal still needs block by LB-426**, kept under the rule set out above the tables. The PM removed both, as the prototype has neither: the check runs once when a request is made, and what is still missing is shown as the AI summary's Needed point (screen.request-page.ai-summary-toggle). Nothing on the request page asks for the check again); "Check what is missing" on Request page (**gone from the code: a control of the superseded layer**. It was an item of the request menu, which holds six items today and none of them checks. Asking for the check again is gone from the product too: screen.request-page.check-again left with LB-426, and what is still missing is the AI summary's Needed point); the Requester gave a date, whether or not the date stored is theirs kind on Where a due date came from; the Advice kind on Request types; the Contract review kind on Request types; the Drafting kind on Request types; the NDA kind on Request types; the Privacy kind on Request types; the Signature kind on Request types; the Termination kind on Request types; Clavia (agent); the action Submit a request.
- **Where the code starts it:** `6ae1a4eee88be842a1321ac6`, `screen.request-page.more-check`, `screen.request-page.check-again`.
- **Its own rules:** 7 (1 decided, 6 removed).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-request.l.deal → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-4-requests/obj-lb-request/lb-intake-check-details.md](../part-4-requests/obj-lb-request/lb-intake-check-details.md))

## 2. Rules it follows

#### obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing · The checklist for the type decides, and the labels are stored as the workspace wrote them
**When** a request's details are checked, **the system shall** read the checklist the workspace holds for that request's type, and store on the request every label it does not yet satisfy, word for word as the workspace wrote it.
- Status: removed.
- Example obj-lb-request.lb-intake-check-details.x.nda-missing-the-purpose: Given the workspace's NDA checklist asks for the counterparty, whether it is mutual, who signs for them, and what it is for; RQ-1052 names Northwind Ltd and carries no purpose. When Tom presses Check again on RQ-1052. Then the stored missing details hold the workspace's own label for what it is for; the panel lists that label exactly as the workspace wrote it, curly apostrophe included; the counterparty label is not listed, because Northwind Ltd is on the request.

#### obj-lb-request.lb-intake-check-details.r.a-date-counts-only-from-the-requester · A date detail counts as given only when the person who asked gave it
**While** every request carries a provisional due date from the moment it is made, **the system shall** count a date detail as given only when the request's due source is the requester, so a date nobody asked for never satisfies the checklist.
- Status: removed.
- Example obj-lb-request.lb-intake-check-details.x.when-it-is-needed: Given RQ-1052 carries a due date the create automation worked out, so its due source is the default; the NDA checklist asks when it is needed. When the details of RQ-1052 are checked. Then the label for when it is needed is reported as still missing, even though a date is stored; once Ana gives a date and it is stored with the requester as the source, the same check no longer reports it.

#### obj-lb-request.lb-intake-check-details.r.a-label-it-cannot-test-is-never-missing · A label it has no test for is reported as not checked, never as missing
**If** a checklist label is not one the run knows how to test, **then the system shall** leave it out of what is missing, list it as not checked by the run, and say so in its message, so nobody reads a silence as an answer.
- Status: removed.
- Example obj-lb-request.lb-intake-check-details.x.who-signs-for-them: Given the NDA checklist asks who signs for the other side, and the run has no test for it. When the details of RQ-1052 are checked. Then that label is not stored as missing; the message says it was not checked by the run, so a lawyer knows to look themselves.

#### obj-lb-request.lb-intake-check-details.r.no-checklist-clears-what-was-there · With no checklist to read, the stored list is emptied
**If** the request's type has no checklist, or the workspace carries no request detail settings, or those settings cannot be read, **then the system shall** store an empty list on the request and say nothing was checked, which clears anything an earlier run had recorded as missing; obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list is what must replace this.
- Status: removed.
- Example obj-lb-request.lb-intake-check-details.x.settings-cannot-be-read: Given RQ-1052 already has two labels stored as missing; the workspace's request detail settings have been left in a shape the run cannot read. When Tom presses Check again on RQ-1052. Then the two labels are gone from the request; the panel says nothing is missing, which is not what anybody meant; the message says the settings could not be read.

#### obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list · A run that could check nothing leaves the stored list alone
**If** the request's type has no checklist, or the workspace settings are missing or cannot be read, **then the system shall** leave the stored list of missing details exactly as it found it and say on screen that nothing was checked, so a request nobody has checked never reads as a request with nothing outstanding.
- Status: removed.
- Example obj-lb-request.lb-intake-check-details.x.a-check-that-checked-nothing: Given RQ-1052 already has two labels stored as missing; the workspace's request detail settings cannot be read. When Tom presses Check again on RQ-1052. Then the two labels are still stored, and still shown; the panel says nothing was checked, which is not the same as nothing being missing; Tom knows to look himself rather than reading silence as an answer.

#### obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others · This run resolves who is calling it and refuses a stranger
**If** a caller who may not touch the request calls this run on it, **then the system shall** refuse and write nothing, resolving the acting member first exactly as the other four intake automations do.
- Status: decided.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` was given the same test in its own words under LB-84, and lost it again in its version 5 (dec.2026-10-31.intake-people-are-platform-users). Since dec.2026-11-02.no-member-records the retired resolver no longer applies this test either: it reads no member row, and refuses only a caller who is not signed in. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request.lb-intake-check-details.x.the-guesser-is-refused: Given actor.link-guesser is signed in as a requester and did not submit RQ-1052. When the guesser calls this run on RQ-1052. Then the run resolves the acting member, finds they may not touch RQ-1052, and refuses; no missing details are written, and RQ-1052 is unchanged; the same caller is refused by all five intake automations rather than four of them.

#### obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor · Today this one run never asks who is calling it
**If** somebody who may not touch a request calls this run on it, **then the system shall** read that request and write to it anyway, because this is the one intake automation whose saved definition holds no call to the actor-resolving automation, and nothing outside it supplies one: the app that calls an intake run passes no actor of its own at all, so there is no acting member for the run to be refused against. obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others is what must replace this.
- Status: removed.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` was given the same test in its own words under LB-84, and lost it again in its version 5 (dec.2026-10-31.intake-people-are-platform-users). Since dec.2026-11-02.no-member-records the retired resolver no longer applies this test either: it reads no member row, and refuses only a caller who is not signed in. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request.lb-intake-check-details.x.guesser-can-run-it: Given actor.link-guesser is signed in as a requester and did not submit RQ-1052. When the guesser calls this run on RQ-1052. Then the run reads RQ-1052 and writes its missing details; nothing refuses the call, and nothing records who made it; the other four intake automations would have refused the same caller.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-request.l.deal** (obj-lb-request → n/a: the sales deal, stored in `OBJ_lb_deal`, whose thing page is not written this run): **keep**. The deal is read for its amount, to decide whether the deal value detail is satisfied, and is never written.
  - Rule [obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing](../part-4-requests/obj-lb-request/lb-intake-check-details.md) · The checklist for the type decides, and the labels are stored as the workspace wrote them (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Requester gave a date, whether or not the date stored is theirs (kind.obj-lb-request-due-source.requester): the Requester gave a date, whether or not the date stored is theirs kind on Where a due date came from. Home: [kind.obj-lb-request-due-source.requester](../part-4-requests/kinds-request-due-source.md).
- Advice (kind.obj-lb-request-type.advice): the Advice kind on Request types. Home: [kind.obj-lb-request-type.advice](../part-4-requests/kinds-request-type.md).
- Contract review (kind.obj-lb-request-type.contract-review): the Contract review kind on Request types. Home: [kind.obj-lb-request-type.contract-review](../part-4-requests/kinds-request-type.md).
- Drafting (kind.obj-lb-request-type.drafting): the Drafting kind on Request types. Home: [kind.obj-lb-request-type.drafting](../part-4-requests/kinds-request-type.md).
- NDA (kind.obj-lb-request-type.nda): the NDA kind on Request types. Home: [kind.obj-lb-request-type.nda](../part-4-requests/kinds-request-type.md).
- Privacy (kind.obj-lb-request-type.privacy): the Privacy kind on Request types. Home: [kind.obj-lb-request-type.privacy](../part-4-requests/kinds-request-type.md).
- Signature (kind.obj-lb-request-type.signature): the Signature kind on Request types. Home: [kind.obj-lb-request-type.signature](../part-4-requests/kinds-request-type.md).
- Termination (kind.obj-lb-request-type.termination): the Termination kind on Request types. Home: [kind.obj-lb-request-type.termination](../part-4-requests/kinds-request-type.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- obj-lb-request.l.deal: Salesforce (kind.obj-lb-request-source.salesforce).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open.
- **copy**: n/a, a request is never copied, so a checklist result is never copied either.
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs.
- **outside**: [obj-lb-request.lb-intake-check-details.x.nda-missing-the-purpose](../part-4-requests/obj-lb-request/lb-intake-check-details.md). Given the workspace's NDA checklist asks for the counterparty, whether it is mutual, who signs for them, and what it is for; RQ-1052 names Northwind Ltd and carries no purpose. When Tom presses Check again on RQ-1052. Then the stored missing details hold the workspace's own label for what it is for; the panel lists that label exactly as the workspace wrote it, curly apostrophe included; the counterparty label is not listed, because Northwind Ltd is on the request.
- **same-time**: [obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing](../part-4-requests/obj-lb-request/lb-intake-check-details.md) · The checklist for the type decides, and the labels are stored as the workspace wrote them (removed).
- **time**: [obj-lb-request.lb-intake-check-details.x.when-it-is-needed](../part-4-requests/obj-lb-request/lb-intake-check-details.md). Given RQ-1052 carries a due date the create automation worked out, so its due source is the default; the NDA checklist asks when it is needed. When the details of RQ-1052 are checked. Then the label for when it is needed is reported as still missing, even though a date is stored; once Ana gives a date and it is stored with the requester as the source, the same check no longer reports it.
- **who-may**: [obj-lb-request.lb-intake-check-details.r.is-gated-like-the-others](../part-4-requests/obj-lb-request/lb-intake-check-details.md) · This run resolves who is calling it and refuses a stranger (decided).

## 8. Where the screen says something else

- screen.request-page.check-again shows: What legal still needs, and below it Nothing is missing — no longer shown: the block left the Overview tab with LB-426. What really happens: the same words were shown when the type has no checklist and nothing was checked at all, so a request nobody has checked reads like a request with nothing outstanding; obj-lb-request.lb-intake-check-details.r.a-check-that-checked-nothing-leaves-the-list settles that the panel must say nothing was checked instead (rule [obj-lb-request.lb-intake-check-details.r.no-checklist-clears-what-was-there](../part-4-requests/obj-lb-request/lb-intake-check-details.md)).
- screen.request-page.more-check shows: Check what is missing. What really happens: the run also writes the result onto the request, so it changes the record and not only the panel (rule [obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing](../part-4-requests/obj-lb-request/lb-intake-check-details.md)).
- screen.request-page.ai-summary-toggle shows: AI Summary, with what is still needed from the requester inside it. What really happens: the summary's Needed point is read from the stored list this run keeps (Request Summary: "List miss = asList(req.missing)"), and since LB-426 nothing on the page runs this check again, so an item the requester gives after the request is made stays listed as needed (rule [obj-lb-request.lb-intake-check-details.r.stores-what-is-still-missing](../part-4-requests/obj-lb-request/lb-intake-check-details.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaced the whole follower list rather than adding to it (the Follow button, since taken out by LB-90, sent the list it had read with one id toggled), so one person's follow silently unfollowed everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (before LB-127 the hook read `if (statusOf(r) === status) return false`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-check-again-goes-with-the-block](../part-4-requests/obj-lb-request/lb-intake-check-details.md) (two-way door, answered): LB-426 takes the What legal still needs block off the Overview tab. Check again sits inside it and is the only control left that runs this check again. When the block goes, should Check again go too? If no answer: yes, remove both, as the prototype has neither; the check still runs once when a request is created.
- [q.obj-lb-request-check-clears-the-list](../part-4-requests/obj-lb-request/lb-intake-check-details.md) (two-way door, answered): When the run cannot read a checklist at all, it still writes an empty list over whatever was stored as missing, and the panel then reads Nothing is missing. Should a run that checked nothing leave the stored list alone? If no answer: keep writing the empty list, as the code does today.
- [q.obj-lb-request-check-details-gate](../part-4-requests/obj-lb-request/lb-intake-check-details.md) (two-way door, answered): Four of the five intake automations resolve the acting member and refuse somebody who may not touch the request. This one does not, so anybody signed in can run it on any request and change what it stores. Should it be gated like the others? If no answer: gate it like the others, and refuse a caller who may not touch the request.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disabled nothing at all and guarded in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label; that control left the request menu with LB-440. And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

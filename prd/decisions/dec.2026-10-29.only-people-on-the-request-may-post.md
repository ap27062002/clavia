---
id: dec.2026-10-29.only-people-on-the-request-may-post
kind: decision
title: Only the people on a request may post to its thread, and no code tests it
status: agreed
---

# Only the people on a request may post to its thread, and no code tests it

## 1. Question
A request's thread is where legal talks to itself, and the automation that writes to it has no idea
who is writing. `Legal Intake | Add Note` never loads the request it posts on, so there is nothing for
it to measure a person against; the single thing it checks before writing is that some words were
given (`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_0.json:243 "an empty note"`). Anybody
signed in to the workspace can therefore post on any request whose id they hold.

This was not always so. The automation LB-72 replaced resolved the acting member and turned away
anyone with no business on the request
(obj-lb-request-activity.lb-intake-post-activity.r.refuses-who-may-not-act, now superseded), so the
move to the new layer took a check away without replacing it. Who should be allowed to post?

## 2. Choice

```decision
id: dec.2026-10-29.only-people-on-the-request-may-post
question: Who may post a reply or an internal note on a request, now that the automation doing the writing never reads the request and so tests nobody?
options: [only the people on a request may post to it — the person who asked, the person it is assigned to, the deal team and legal — and anybody else is refused; anybody signed in to the workspace may post on any request, which is what the code does today; legal may post on any request, and the person who asked may post only on their own, with the deal team left out; only the person a request is assigned to, and legal admins, may post, so a requester answers through their own view alone]
chosen: only the people on a request may post to it — the person who asked, the person it is assigned to, the deal team and legal — and anybody else is refused
reason: the PM answered on 2026-10-29, pm:answers.md:30 "only the people on a request may post to it". The answer names the four who may — pm:answers.md:30 "the person who asked, the person it is assigned to, the deal team, and legal" — and then says what to do about the absence of any test for it: pm:answers.md:30 "No code tests this today, so the rule is what the app must do and the missing test is a gap for the developers". So this is the same shape as dec.2026-10-28.delete-is-a-hard-delete: the decision is the rule, and the code is the gap.
door: two-way
decided_by: Apoorva Ankit
date: 2026-10-29
answers: [q.obj-lb-request-activity-who-may-post]
changes: [obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post, obj-lb-request-activity.lb-intake-post-activity.k.who-may]
may_change_if: the deal team turns out to include people who should not read legal's internal notes, in which case who may post and who may read come apart and need deciding separately
```

## 3. Why

### It is a rule about what the app must do, not a reading of what it does
No line of code carries this, which is why the rule it produces is deliberately **not** written as
what the product does today. Neither posting nor the field writes beside it measure the caller at all.

One neighbouring thing *is* settled, and should not be confused with this: **whose name goes on the
row.** The run reads the acting person from the platform session and discards anything the caller
offers in their place, so an entry can never be pinned on a colleague who did not write it. That is
attribution, not authority. The entry is attributed correctly and accepted anyway.

### Why the gap is worse here than it looks
An internal note is held back from the person who asked by
one stored flag, and the read that fills the requester's own view asks for every row of the request
and drops the unmarked ones in the browser
(obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-every-row). So an unbounded
write sits beside an unbounded read, and `f.requester-view-leaks-every-request` in
`prd-work/findings.md` is the read half of the same fault. The two are recorded together as
`f.add-note-is-not-gated`, beside `f.check-details-is-not-gated`, which is this same class of fault on
the layer that is being retired: an automation that writes without asking who is asking.

### What this does not decide
Who may **read** a thread is not settled here, and neither is whether the deal team — people outside
legal, carried as a list on the request — should see an internal note at all.
q.obj-lb-request-activity-portal-is-the-only-boundary carries the read side, and the `may_change_if`
above is the seam between the two: this decision lets the deal team post, and if it turns out they
must not read what legal says to itself, then posting and reading stop having one answer.

---
id: dec.2026-10-29.only-people-on-the-request-may-post
kind: decision
title: Only the people on a request may post to its thread, and the code reaches all but the deal team
status: agreed
---

# Only the people on a request may post to its thread, and the code reaches all but the deal team

## 1. Question
A request's thread is where legal talks to itself, and when this was asked the automation that writes
to it had no idea who was writing. `Legal Intake | Add Note` did not load the request it posts on, so
there was nothing for it to measure a person against; the single thing it checked before writing was
that some words were given
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "an empty note"`). Anybody
signed in to the workspace could therefore post on any request whose id they held.

This was not always so. The automation LB-72 replaced resolved the acting member and turned away
anyone with no business on the request
(obj-lb-request-activity.lb-intake-post-activity.r.refuses-who-may-not-act, now superseded), so the
move to the new layer took a check away without replacing it. Who should be allowed to post?

**Since this was decided, the gate has been built.** LB-84 put the missing read and the missing test
back into `Legal Intake | Add Note`, which is the deployed definition the book now cites
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:22 "LB-84: authority gate"`). That
does not unmake this decision: the rule it carries is still the rule, and the code now meets most of
it. Where the two still part company is set out in §3.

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
changes: [obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post, obj-lb-request-activity.lb-intake-post-activity.k.who-may, legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post]
may_change_if: the deal team turns out to include people who should not read legal's internal notes, in which case who may post and who may read come apart and need deciding separately
```

## 3. Why

### It was a rule about what the app must do, and the code has since come most of the way to it
When the PM answered, no line of code carried this, which is why the rule it produces is written as
what the app must do and not as a reading of what it does. It stays written that way, because the
code still does not do the whole of it.

What LB-84 built is a role test, not a membership test. The run reads the request and the team, works
out which member row the signed-in person is, and refuses without writing when they have no member
row at all; a lawyer or an admin may act on any request, and a requester only on the request they
submitted
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:365 "verdict: mayAct ? 'allow' : 'deny'"`,
`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:446 "{{ n_3ba3q.outputs.result.message }}"`).
So three of the four the answer names are now enforced — the person who asked, the person it is
assigned to, and legal, the last two by way of their role. **The deal team is not.** Nobody is
matched against the request's `dealTeam` list, so a person outside legal who is on the deal team but
did not submit the request is refused by the code and allowed by this rule. That remainder is the
gap, and `f.add-note-is-not-gated` in `prd-work/findings.md` is narrowed to it rather than closed.

The field writes beside posting still measure nobody: `Legal Intake | Update Field` has no such gate.

One neighbouring thing *is* settled, and should not be confused with this: **whose name goes on the
row.** The run reads the acting person from the platform session and discards anything the caller
offers in their place, so an entry can never be pinned on a colleague who did not write it. That is
attribution, not authority. The entry is attributed correctly and accepted anyway.

### The read half has since been gated too
When this was decided, an internal note was held back from the person who asked by one stored flag,
and the read that filled the requester's own view asked for every row of the request and dropped the
unmarked ones in the browser. The write half of that pair had been gated and the read half had not,
which made the read the worse half of the two.

LB-85 closed it, in both of the ways it was open. The read now narrows on the flag at the server, so
an unmarked row is never sent
(obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows), and the
page asks who is looking before it draws anything
(obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking). So
`f.requester-view-leaks-every-request` in `prd-work/findings.md` is closed, and what is left of this
class of fault is the write that measures nobody — `Legal Intake | Update Field` — every
lawyer-facing read, and `f.check-details-is-not-gated` on the layer being retired: a run that reads
or writes without asking who is asking.

One thing LB-85 did not get right, and it belongs here because it is the same seam the `may_change_if`
above names: the new gate lets in legal and the submitter only, so it turns away a stakeholder, whom
obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own allows on the requester's
side of the thread on a PM's own answer row. Posting and reading have parted company in the opposite
direction from the one this decision worried about — this decision lets the deal team post while the
code refuses them, and the read now refuses a stakeholder the book admits.

### What this does not decide
Who may **read** a thread is not settled here, and neither is whether the deal team — people outside
legal, carried as a list on the request — should see an internal note at all.
q.obj-lb-request-activity-portal-is-the-only-boundary carries the read side, and the `may_change_if`
above is the seam between the two: this decision lets the deal team post, and if it turns out they
must not read what legal says to itself, then posting and reading stop having one answer.

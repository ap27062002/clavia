---
id: dec.2026-10-29.kept-for-ever-and-only-free-text-masked
kind: decision
title: A request and its thread are kept for ever, only free text is masked, and a member's name stays
status: agreed
---

# A request and its thread are kept for ever, only free text is masked, and a member's name stays

> **The masking half of this decision was replaced later the same day, by
> [dec.2026-10-29.nothing-is-masked-access-is-the-protection](dec.2026-10-29.nothing-is-masked-access-is-the-protection.md).**
> Nothing is masked at all now, at completion or ever: masking was judged the wrong tool and dropped in
> favour of making the access rules real. **The retention half of this page stands** — a request and its
> thread are kept for ever, nothing sweeps them away, and a member's name stays. Read the two together:
> this page for how long things are kept, that one for what is done to them.
>
> **The code went the other way for a while, and then came back.** `LB-95` shipped masking after the
> reversal: the run that changes one field of a request called `Legal Intake | Mask at completion` when
> the call was the one that moved the request into Done, up to version 5. LB-95 then took the call out
> (PR #121), so neither run that can finish a request masks anything now
> (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "No longer returned: nothing is masked at completion"),
> the app reads no masked count, and since 2026-10-31 those are the files on main. That
> never revived this half of the page: the PM reversed masking on 2026-10-29, on their own ground and not in
> answer to any code, and the code now does what the decision says.

## 1. Question
How long is a request and its activity thread kept, and what happens to the personal values in them when the period ends? Every option put to the PM had something expire at a date.

## 2. Choice

```decision
id: dec.2026-10-29.kept-for-ever-and-only-free-text-masked
question: What default keeping period does the product ship with for a request and its activity thread, and what is erased at the end of it?
options: [as long as the matter it belongs to, and then 6 years, under the customer's own records policy; 6 years from the day the request is done, under the limitation period; 12 months from the day the request is done, with anything that must outlive it carried on the contract the request produced; forever, with the personal values masked once the request is done]
chosen: forever, with the personal values masked once the request is done
reason: the PM answered on 2026-10-29, pm:answers.md "a request and its activity thread are kept for ever and nothing sweeps them away". The answer takes the fourth option and then narrows what "the personal values" means: pm:answers.md "what is masked once the request is done is the free text only, the words a requester typed and the bodies of messages". A member's name is outside that, expressly, pm:answers.md "the name of a member stays, because a member is staff acting in their job" — so the name a status row holds and the name composed into the routing sentence both stay for as long as the row does.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-29
answers: [q.intake-keep-years, q.obj-lb-request-embedded-people-kept-for-ever]
changes: [obj-lb-request.r.history-keeps-every-word-for-ever, obj-lb-request.keep.for-ever, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request.conflict.history-personal, obj-lb-request.f.detail, obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever, obj-lb-request-activity.keep.with-request, obj-lb-request-activity.history.timeline, obj-lb-request-activity.conflict.history-personal, duty.intake-keep-request, legal-request.keep.for-ever, legal-request.history.activity, legal-activity.r.a-thread-row-is-kept-whole-and-for-ever, legal-activity.history.thread, legal-activity.keep.with-request, legal-comment.keep.with-request]
may_change_if: a records rule is named that requires a request to be destroyed at a date, or a staff erasure request has to be met and no erase exists to meet it with
```

## 3. Why

### What this changes in dec.2026-10-28.history-keeps-a-name-until-erasure, and in what respect
[dec.2026-10-28.history-keeps-a-name-until-erasure](dec.2026-10-28.history-keeps-a-name-until-erasure.md) was made by the same person the day before. It said every name a history row holds is kept until the keeping period ends and is then erased, along with the routing sentence that has a name composed into it. **Both halves of that are now wrong, and this decision replaces them.**

- **There is no end to the period.** That decision's §3 said it settled *what* happens at the end of the keeping period and left *when* to this question. The answer to this question is that there is no end, so the erasure it promised has no date to run on and never will.
- **A member's name is not erased at all.** That decision erased every name. This one erases none: masking reaches the free text only, and a member's name is outside it because a member is staff acting in their job.

What survives from the older decision is the part this one does not touch: that a name may be stored in a history row in the first place, and why. The free-text half of it — the words a requester typed and the bodies of messages — is now the whole of what masking covers, which is narrower than "every name" and wider in time, because it happens when the request is done rather than at the end of a period.

**Its `may_change_if` did not cover this.** It read "a law or a customer's own policy says a name may not be stored in a log at all" — a change in the direction of keeping *less*. This change goes the other way: the names stay longer, for ever, and the erasure is gone. So this is not that decision changing under its own terms; it is a later decision replacing it, which is why the older page now points forward to this one rather than being amended in place.

### Delete is now the only erasure there is
Retention never sweeps, so `obj-lb-request.delete` under [dec.2026-10-28.delete-is-a-hard-delete](dec.2026-10-28.delete-is-a-hard-delete.md) becomes the book's only erasure. `duty.intake-keep-request` is where that is set out in full, and it recorded a clash between the two when the delete was decided; this answer dissolves the clash, because a delete cannot be early when nothing has a date.

### Reconfirmed on 2026-10-29, once people were embedded rather than pointed at
Later the same day, once the code embedded a submitter and an activity actor as a copied map (id, name,
email, team) rather than a pointer to a member row, Apoorva Ankit was asked whether this keeping
decision still stood on those larger facts. It does: pm:answers.md "the keeping decision stands as it
is, now that people are copied into the rows rather than pointed at: a name and an email sit on every
request row and a name on every thread entry, they are kept for ever, only the free text is masked at
completion, and no operation removes any of them. The wider exposure is accepted and is to be recorded
where a reader will meet it, not softened" (q.obj-lb-request-embedded-people-kept-for-ever). Nothing
here is undone: the wider exposure is accepted knowingly rather than softened.

### The exposure this leaves, stated rather than worked around
No erase of its own reaches a member's name, in the book or in the code. Every status row a departed colleague moved still carries their name in a field, and every routing sentence that gave them work still carries it inside free words. Staff may demand erasure as anybody may, so the gap is a real one. The choice was made knowingly and `q.obj-lb-request-member-name-erasure` carries what is left of it; the rows that hold the fact state it plainly, and were not reworded to quieten a check.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).

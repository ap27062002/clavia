---
id: dec.2026-10-29.a-stale-write-is-refused
kind: decision
title: A change made from a stale copy of a request is refused by the server, and the screen then reads it again
status: agreed
---

# A change made from a stale copy of a request is refused by the server, and the screen then reads it again

## 1. Question
A request page or a list row stays open while somebody else changes the same request, and nothing tells
it. Two writes then worked from that stale copy. Follow sent the whole follower list built from the row
on screen, so one person's follow silently unfollowed everybody who had followed since the page loaded.
The status move tested "is it already there?" against the row on screen, so it could skip a move that
was needed or send one already made. What should an open screen do when another person changes the
record on it?

## 2. Choice

```decision
id: dec.2026-10-29.a-stale-write-is-refused
question: What should an open Intake screen do when another person changes the request it shows?
options: [the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes; every write that replaces a list is turned into an add or a remove at the server, so a stale copy cannot lose another person's change, and the screen is otherwise left to go stale; the screen follows the record and redraws whenever anybody writes to it, leaving unsaved text alone; nothing changes: a screen goes stale until its own person writes, and a follower lost that way is accepted; the write carries what the screen saw, the server refuses it when the stored value moved meanwhile, and the screen then reads the record again]
chosen: the write carries what the screen saw, the server refuses it when the stored value moved meanwhile, and the screen then reads the record again
reason: not the recommended option, on purpose. The PM already answered the same question for the status, pm:answers.md:16 "the second run reads the request again just before it writes and refuses when the status has moved under it", and LB-127 asks for that answer to be applied to the follower list too rather than for each screen to re-read first. A screen re-read only narrows the window; a server check closes it, for every caller. The recommended option's second half (read the list fresh before writing a whole list) is what the server check does, at the one place every caller passes.
door: two-way
decided_by: build agent for LB-127 (delegated by Sujal Aggarwal, 2026-10-29); step: pm answer
date: 2026-10-29
answers: [q.obj-lb-request-another-writer-changes-it-while-open]
changes: [legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-activity.legal-intake-update-field.k.changed-while-open, legal-activity.legal-intake-update-field~legal-request.l.followers]
door_tests:
- stored data: no, the follower list keeps its shape; the call gains an optional input, `expected`, that is never stored
- people part way: no, a refused change leaves the request exactly as it was
- deletes data: no; it stops a stale list from dropping followers
- sends to real people: no
- money: no
- law or privacy: no
- permissions: no, the same people may make the same changes
may_change_if: refusals are frequent enough that people would rather a follow merged than was refused
```

## 3. Why
`Legal Intake | Update Field` takes an optional `expected`: the status, stage or follower list the
caller saw. When it is sent and the stored value differs, the run refuses and stores nothing; the status
menu and Follow send it, then read the request again whatever the answer, so the person sees where it
really stands. Whether or not `expected` comes, a second read of the request sits right before the write, and a
change to any of those four values between the two reads stops the run.
A caller that sends no `expected`, such as the assistant, keeps its old behaviour apart from that second
read. Undone by dropping the check, so two-way.

The status move no longer decides alone that a pick is a no-op from a stale row: a pick of the status
the screen already shows sends nothing but reads the request again.

---
id: dec.2026-11-30.a-deal-team-member-reads-the-requesters-rows
kind: decision
title: The gated activity read gives a deal-team member the rows marked for the requester
status: agreed
---

# The gated activity read gives a deal-team member the rows marked for the requester

## 1. Question
The automated QA run of 2026-11-28 filed Atlas LB-1291: a deal-team member opened the requester view and
read "No messages yet": the gated activity read opened its door to them, yet its requester layer was
switched on for the submitter alone. The PM decided long ago that a
deal-team member reads the requester's side
(pm:answers.md "as freely as the person who asked"; legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own).
How does the read build it?

## 2. Choice

```decision
id: dec.2026-11-30.a-deal-team-member-reads-the-requesters-rows
slice: slice.lb-1326-deal-team-remove-and-requester-reads
question: In the gated activity read, for whom does the access step ask for the rows marked for the requester?
options: [for the person who asked and for anybody on the deal team, and still never an internal note (recommended) | for the person who asked only, as before]
chosen: for the person who asked and for anybody on the deal team, and still never an internal note
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1291 - in the gated List Activity step, ask for the requester lines for deal team members too, so the lines marked for the requester come back for them. It carries out the PM's rule pm:answers.md "as freely as the person who asked" and widens nothing beyond it
door: one-way
decided_by: engineering (Harshal Kotti, 2026-11-30)
date: 2026-11-30
answers: []
changes: [legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own]
may_change_if: the PM narrows what a deal-team member reads
```

## 3. Why
Privacy, so a person decides it; the PM's rule already says who reads what, and this is how the read
builds it. QA has run it since the read's version 32 (6ae7293a2d67f044dba61625). Runs on QA: 6b0c91bc91f33f70ab7dddb1 (a deal-team member: total 1, the reply
marked for the requester returned, the internal note not returned), 6b0c91cb91f33f70ab7de178 (a person not on
the team: "Request not found", no rows). Left as it was: the read does not look at the assignee, so a
non-legal assignee who is not on the deal team is not let in.

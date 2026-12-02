---
id: dec.2026-11-30.only-the-assignee-or-a-legal-requester-removes
kind: decision
title: The server lets only the assignee, or a requester on the legal side, take somebody off a deal team
status: agreed
---

# The server lets only the assignee, or a requester on the legal side, take somebody off a deal team

## 1. Question
The automated QA run of 2026-11-28 filed Atlas LB-1326 and LB-1337: a Legal Admin who was neither the
assignee nor the requester, and a lawyer on the deal team who did not own the request, each took the
second requester off a deal team, and the call was accepted. The book already decides who removes
(legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes,
under dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away), but `Legal Intake | Change Deal Team`
still ran one legal-side test for both add and remove. What does the server build now?

## 2. Choice

```decision
id: dec.2026-11-30.only-the-assignee-or-a-legal-requester-removes
slice: slice.lb-1326-deal-team-remove-and-requester-reads
question: What caller test does Change Deal Team run on a removal, and what does it write when it refuses?
options: [a removal goes through only for the assignee, or for the requester when they hold a legal-side role; every other caller, a legal admin included, is refused before anything is written; the add keeps its legal-side test for now (recommended) | build the add half and the guard on the requester in the same change | leave the one legal-side test for both]
chosen: a removal goes through only for the assignee, or for the requester when they hold a legal-side role; every other caller, a legal admin included, is refused before anything is written; the add keeps its legal-side test for now
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1326 (and LB-1337, the same cause) - in the remove step of Change Deal Team allow only the person the request is assigned to, or a legal side requester; refuse everyone else, Legal Admin too; when it refuses, write nothing. It carries out the removal half of the PM's rule of 2026-11-23 and changes nothing the PM decided
door: one-way
decided_by: engineering (Harshal Kotti, 2026-11-30)
date: 2026-11-30
answers: []
changes: [legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes]
may_change_if: the add half and the guard that refuses a removal of the requester are built, which this decision leaves open
```

## 3. Why
It is a permission, so a person decides it; the rule itself was the PM's on 2026-11-23, and this is only
what the server builds first. Change Deal Team (6add009bf14ba609d4f885d9) holds this removal guard on QA from its version 44, and it finds the requester by their user id or their email. Runs on QA:
6b0c915291f33f70ab7dcdf3 (a caller who is neither: refused, record version unchanged, no line),
6b0c918691f33f70ab7dd6af (a requester not on the legal side: refused), 6b0c919891f33f70ab7dd928 (the
assignee removes: done, one line). Not built: the add half (still legal side only) and the guard on the
requester (f.change-deal-team-has-no-caller-test).

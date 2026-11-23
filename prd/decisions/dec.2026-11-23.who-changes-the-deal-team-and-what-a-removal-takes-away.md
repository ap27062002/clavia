---
id: dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away
kind: decision
title: The deal team adds its own members, the assignee or a legal requester removes them, the requester is never removed, and a removal takes the request away
status: agreed
---

# The deal team adds its own members, the assignee or a legal requester removes them, the requester is never removed, and a removal takes the request away

## 1. Question
Who may add to a request's deal team and who may remove from it, who is the "owner" the sheet names, and what does a removal take away from the person removed?

## 2. Choice

```decision
id: dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away
question: Who may add to a request's deal team and who may remove from it, who is the "owner" the sheet names, and what does a removal take away from the person removed?
options: [the legal side and the assignee change it, and nobody else, as answered on 2026-10-27 | adding is open to the assignee and the deal team; removing is the assignee's, or the requester's when a legal person raised it; the requester is never removed | the requester may change it whoever they are, legal or not]
chosen: adding is open to the assignee and the deal team; removing is the assignee's, or the requester's when a legal person raised it; the requester is never removed
reason: pm:answers.md "requester who is a legal team member"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-23
answers: [q.legal-activity-change-deal-team-who-may-add-and-who-may-remove, q.legal-request-who-the-owner-of-a-request-is, q.legal-request-who-the-owner-is-when-no-legal-person-raised-it, q.legal-request-what-a-deal-team-removal-takes-away]
changes: [legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes, legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away]
may_change_if: the PM wants adding closed to the legal side again, or an owner held as a field of its own
```

## 3. Why
Apoorva Ankit settled this on 2026-11-23 across three answers, from rows R-16 and R-30 of the role test sheet of 21 November.

**It supersedes her answer of 2026-10-27**, `pm:answers.md "legal, and the person the request is assigned to, and nobody else"`, which was carried into the book on 2026-11-23 and is rewritten the same day. The new split is not a narrowing or a widening of that one but a different shape: **adding** is wider — a deal-team member may add somebody, which the old answer refused in as many words — and **removing** is narrower, since a legal admin who is neither the assignee nor the requester no longer removes anybody.

**"Owner" is not a field, and on most requests there is none.** The sheet's "assignee/owner" uses a word the book does not have on a request: there is a requester (legal-request.f.submitter), an assignee, and a deal team, and the only owner written anywhere is the routing owner a Settings rule sets, which is a different thing. Asked who it meant, the PM said `pm:answers.md "requester who is a legal team member"` — so the owner is the person who raised the request, and only when that person is on the legal side. Asked what happens on the ordinary request, raised by a non-legal stakeholder, she said `pm:answers.md "no owner the requester"`: there is no owner on it, so removing falls to the assignee alone, and the person who can never be taken off the deal team is the requester, legal or not. No new stored field is needed — both halves read legal-request.f.submitter and the person's side role.

**A removal takes the request away, and may unassign it.** R-30 was marked Fail on the sheet, and nothing in the book said a removal revoked anything. It does now: the person removed loses the request, because what they could read was the request they were a team member on (legal-request.r.who-may-read-a-request, as dec.2026-11-23.a-level-narrows-which-requests-a-person-reads leaves it), and if the person removed was the assignee the request is left unassigned rather than assigned to somebody nobody put there.

**The tooltip on screen is wrong at both ends and has to be rewritten.** legal-activity.legal-intake-change-deal-team.t.remove reads "Only a legal admin can assign a request." That names the wrong action, and under this decision an admin is not who removes.

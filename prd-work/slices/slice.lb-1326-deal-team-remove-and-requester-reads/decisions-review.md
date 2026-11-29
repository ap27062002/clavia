---
slice: slice.lb-1326-deal-team-remove-and-requester-reads
kind: decision-review
round: 1
reviewer: lb-build
status: done
---

# Decision review, round 1: slice.lb-1326-deal-team-remove-and-requester-reads

| measure | count |
|---|---|
| outcomes checked | 3 |
| two-way doors re-tested | 1 |

All three are engineering's own decisions on Atlas (Harshal Kotti, 2026-11-30), not agent picks. Two of them carry out a rule the PM already decided (dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away; pm:answers.md "as freely as the person who asked") and widen nothing. The third (the stored name) is a two-way door.

## Findings
| id | outcome | kind | evidence | blocking |
|---|---|---|---|---|
| r.01 | the remove half is built, the add half and the requester guard are not | scope | today.md t.03, t.06 | no: kept as a confirmed gap row |
| r.02 | List Activity reads no assignee, so a non-legal assignee off the team is not let in | pre-existing | report of 2026-11-30 | no |

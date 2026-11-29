---
id: dec.2026-11-30.removing-the-assignee-clears-the-stored-name
kind: decision
title: Taking the assignee off the deal team clears the stored name as well as the key
status: agreed
---

# Taking the assignee off the deal team clears the stored name as well as the key

## 1. Question
The automated QA run of 2026-11-28 filed Atlas LB-1161: after the assignee was taken off the deal team,
the request had no assignee key but still held `assigneeName`, so it showed the old owner's name. The book
says the removal clears the assignee
(legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns) and did not say the stored
name was part of it.

## 2. Choice

```decision
id: dec.2026-11-30.removing-the-assignee-clears-the-stored-name
slice: slice.lb-1326-deal-team-remove-and-requester-reads
question: When the assignee is taken off the deal team, which stored fields does the removal clear?
options: [the assignee key and the stored assignee name, in the same write (recommended) | the key only, as before, and the screens read the name only when a key is set]
chosen: the assignee key and the stored assignee name, in the same write
reason: Harshal Kotti decided this for engineering on 2026-11-30, on Atlas LB-1161 - when the owner is taken off the deal team, the remove step also clears the owner's name, the stored name field of the request and not only the key, so the request no longer shows the old owner's name
door: two-way
decided_by: engineering (Harshal Kotti, 2026-11-30)
date: 2026-11-30
answers: []
changes: [legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns, legal-activity.legal-intake-change-deal-team~legal-request.l.assignee]
may_change_if: the screens stop reading the stored name and work it out from the key
```

## 3. Why
Two-way: the name is a copy of the key's person and can be written again at any time. QA has run it since
the run's version 44 (6add009bf14ba609d4f885d9); run
6b0c919891f33f70ab7dd928 wrote SET dealTeam, UNSET assignee, UNSET assigneeName, and the record read back
with neither.

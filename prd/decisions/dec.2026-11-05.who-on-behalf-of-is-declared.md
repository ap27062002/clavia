---
id: dec.2026-11-05.who-on-behalf-of-is-declared
kind: decision
title: An activity line's who.onBehalfOf is declared as a person's id and name
status: agreed
---

# An activity line's who.onBehalfOf is declared as a person's id and name

## 1. Question
When Clavia writes a note for someone, `Legal Intake | Add Note` records `who` as `{name: 'Clavia', agent: true, onBehalfOf: <caller>}`, and `Legal Intake | List Activity (gated)` shows that line to the person it acted for through a filter on `who.onBehalfOf.userId`. The store declared `who` with userId, name, email and team only. Its compiler now refuses a filter on an undeclared key, so List Activity could not be saved at all, and the LB-325 mention fix could not ship.

## 2. Choice

```decision
id: dec.2026-11-05.who-on-behalf-of-is-declared
question: Declare who.onBehalfOf on legal_activity, or drop the on-behalf filter from List Activity (gated)?
options: [declare who.onBehalfOf as {userId, name}, matching what the writers already store | drop the filter, so a person no longer sees the lines Clavia wrote for them]
chosen: declare who.onBehalfOf as {userId, name}, matching what the writers already store
reason: Vinay Khatri chose it on 2026-11-05 while building LB-325. It changes no stored value — rows already hold who.onBehalfOf — and keeps the lines Clavia writes for a person visible to that person. Dropping the filter would have taken those lines away.
door: one-way
decided_by: Vinay Khatri, building LB-325 on 2026-11-05
date: 2026-11-05
answers: []
changes: [legal-activity.f.who]
may_change_if: the PM rules that a line written on someone's behalf must not be shown to them
```

## 3. Why
**Done on orbit UAT, 2026-11-05.** `legal_activity` v5 declares `who.onBehalfOf` as an object with string `userId` and `name` (additionalProperties true), and `who.onBehalfOf.userId` can be filtered on. List Activity (gated) v6 filters on the real column `properties_who_onBehalfOf_userId`. The v5 name `properties.who.onBehalfOf.userId` is not a column, so the clause likely never matched (`f.2026-11-05-list-activity-on-behalf-names-no-column`).

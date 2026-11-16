---
finder: code
slice: slice.lb-900-intake-other-people
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The gated read's `where` takes only ANDed `{property, filter}` leaves, with no OR group | "not an app user" is one `NOT_IN` of the app's users' ids; "not an app user or Grace" cannot be sent, so Other people stands alone in its filter, as Unassigned does | be:6ae72a5f6c50a7193ca4b114 "'IN','NOT_IN'" |
| code.2 | `NOT_IN []` matches every request | until the app's users have loaded there is no list to leave out: the menu does not offer the choice, and a link that opens with it ticked sends a leaf no request passes (`removed EQUAL true`) instead | fe:data/intakeRecords.ts "export function otherPeopleWhere(" |
| code.3 | A name with no user id, and a missing submitter, must land in Other people | on UAT `NOT_IN` keeps a missing field (assignee MISSING 27 = MISSING and NOT_IN 27), so one leaf covers both; in Assigned to it is ANDed with `assigneeName REGEX '\S'`, the opposite of NOBODY_HAS_IT, so Unassigned and Other people never overlap | fe:data/intakeRecords.ts "export const SOMEONE_HAS_IT" |
| code.4 | The ids go into the read only when Other people is ticked | every other read, and its cache key, stays the same whether or not the app's users have loaded | fe:clavia/intake/peopleFilter.ts "export function withAppUsers(" |
| code.5 | A request with an app user's id and no name was counted by Unassigned and that person | on UAT one open request, RQ-1391, made the Open view's Assigned to counts 158 against 157; a person's choice now also sends SOMEONE_HAS_IT, so every choice tests the name and they are disjoint (157); finding F-2026-11-16-9e65e2, resolved | fe:data/intakeRecords.ts "export const NOBODY_HAS_IT" |
| code.6 | The row trims the stored name, so a blank one names nobody | `NOT_REGEX '.+'` would have called "   " held; `\S` (looked for anywhere in the name) treats it as blank, as the row does; on UAT `\S` and `.+` split the open requests the same (44 / 113) | fe:data/intakeRecords.ts "const NAME_HAS_A_CHARACTER" |

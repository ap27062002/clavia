---
finder: code
slice: slice.lb-900-intake-unassigned-empty-name
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The gated read's `where` takes only ANDed `{property, filter}` leaves, with no OR group | "name missing OR name empty" cannot be two leaves; one `NOT_REGEX '.+'` matches both (UAT, open requests: MISSING 20, EQUAL '' 93, NOT_REGEX '.+' 113) | be:6ae72a5f6c50a7193ca4b114 "'REGEX','NOT_REGEX'" |
| code.2 | Two writers leave a request unassigned in two ways | Update Field unsets `assigneeName`; Route Request SETs it to '' when no rule fits. The row reads both as Unassigned, so the read must too | be:6ae3110f56c6807dc1e6dbdf "String assigneeName = ownerUser == null ? '' : text(asMap(ownerUser).name)" |
| code.3 | The count beside each option is a separate read through the same automation (`count_only`) | it must use the same leaf as the list and the view; all three go through `requestWhere` and `NOBODY_HAS_IT` | fe:data/intakeRecords.ts "export function useRequestCount(" |
| code.4 | A request with an assignee id and no name (one on UAT) is counted by Unassigned and by that person | not changed here: the name-based leaf predates this fix; it is noted with the PM question about people who are not app users | fe:data/intakeRecords.ts "export const NOBODY_HAS_IT" |

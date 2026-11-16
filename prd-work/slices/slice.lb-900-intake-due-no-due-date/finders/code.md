---
finder: code
slice: slice.lb-900-intake-due-no-due-date
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The gated read's `where` takes only `{property, filter}` leaves, ANDed, with no OR group | No due date cannot be combined with a window ("Overdue or No due date"); the screen already ticks one Due option at a time, so it stays one at a time | be:6ae72a5f6c50a7193ca4b114 "Unsupported filter at position" |
| code.2 | `MISSING` must match a request whose `due` was never set; only older rows have none, since Create Request always stores a due date and Update Field cannot clear it | the Unassigned view relies on the same operator for `assigneeName`; check live on QA/UAT that an older request with no `due` is listed under No due date | fe:data/intakeRecords.ts "{ property: 'properties.assigneeName', filter: { operator: 'MISSING', value: true } }" |
| code.3 | The count beside each option is a separate read through the same automation (`count_only`) | it must use the same leaves as the list, or the count and the rows disagree; both go through `requestWhere` | fe:data/intakeRecords.ts "export function useRequestCount(" |

---
finder: code
slice: slice.legal-repository-list-end-date-range
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a shared address with a day that has the right shape but is not a date (from=2026-13-40) passes the address check, so the chip reads "— – —", the calendar opens on a rolled-over month and List is sent a day that does not exist | the range lives in the address and a shared link opens the same list, but the check is only the shape YYYY-MM-DD; formatDay drops the bad month to a blank while the filter still goes to the server | fe:data/repository.ts "if (!ISO_DAY.test(from)" · fe:clavia/repository/RepositoryListScreen.tsx "new Date(Number(first.slice(0, 4)), Number(first.slice(5, 7)) - 1, 1)" |
| code.2 | "today" is taken once, when the list opens, and sent to List; every window, every count and the calendar's mark keep that day for as long as the tab stays open, across midnight | the rule counts from the day the list is opened, so this is right, but a list left open overnight shows yesterday's In the next 90 days and Already passed, and a proof run near midnight or in a far-west time zone must pin the browser date | fe:clavia/repository/RepositoryListScreen.tsx "const [today] = useState(todayIso)" · legal-repository-document.x.late-evening-in-new-york |

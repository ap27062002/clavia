---
finder: reference
slice: slice.legal-repository-list-end-date-range
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | the window edges are an off-by-one trap: In the next 90 days ends on day 90 included, Later starts on day 91, Already passed is before today, and today itself is in the 90 days | the edges are worked out only by Legal Repository List on orbit from the today the browser sends; the browser shows only the counts, so only a proof with documents ending on today, day 90 and day 91 shows a wrong edge | pm:request-2026-11-12-repository.md "up to and including 90 days" · pm:request-2026-11-12-repository.md "More than 90 days from today" |

---
finder: scale
slice: slice.legal-activity-messages-column
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | Messages are read 50 lines a page, so a line and its answer can be on different pages | an answer whose line is off screen must keep its own place, and a self-reply must not loop | fe:data/intakeRecords.ts "export const ACTIVITY_PAGE_SIZE = 50" |

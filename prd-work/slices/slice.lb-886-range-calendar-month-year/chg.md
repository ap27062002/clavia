---
id: chg.2026-11-16.lb-886-range-calendar-month-year
kind: change
title: The Repository's custom-range calendar gets DatePicker.tsx's own month/year jump and weekday row
slice: slice.lb-886-range-calendar-month-year
status: open
---

# The Repository's custom-range calendar gets DatePicker.tsx's own month/year jump and weekday row

## 1. Why
LB-886: the custom-range calendar's header did nothing when clicked (reaching a date two years
out took 24 arrow clicks), and its weekday heads read "M T W T F S S" instead of the app's own
"Mo Tu We Th Fr Sa Su". The book already says this calendar is built like the app's own date
picker, "in look and keys" (screen.repository-end-date-calendar), quoting the PM request's own
words directly ("make sure this calendar picker and all is same as it is for the intake fields").
No book row changes; this is a code error — the fix reuses `DatePicker.tsx`'s own header
behaviour (day → month → year) and `WEEKDAYS` row wholesale.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.repository-end-date-calendar | n/a | screens/part-6-vault.md | kept as written; the calendar now actually matches it (day → month → year header, DatePicker.tsx's weekday row); why: rule-differs:screen.repository-end-date-calendar.header-and-weekdays-differ-from-datepicker, t.01/t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-886-range-calendar-month-year
why: the Repository's custom-range calendar had its own month-only header and one-letter weekday row, instead of DatePicker.tsx's; the book is kept
decisions: []
added: []
changed: []
removed: []
```

---
id: chg.2026-11-14.legal-repository-list-end-date-range
kind: change
title: The Repository list's End date chip and its range calendar
slice: slice.legal-repository-list-end-date-range
status: open
---

# The Repository list's End date chip and its range calendar

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its End date chip and range calendar were gap rows; the book's rows are right and keep their text, and the code now follows them. The code also adds an × that takes a chosen range off, which the book does not name (d.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-custom-range-includes-both-ends | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.03, t.04, t.05, t.06, t.07, t.08, t.09 |
| legal-repository-document.r.end-date-windows-count-from-today | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.01, t.02 |
| legal-repository-document.r.today-is-the-persons-own-date | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.10 |
| screen.repository-end-date-calendar.apply | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-end-date-calendar.apply, t.07, t.08 |
| screen.repository-end-date-calendar.back | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-end-date-calendar.back, t.07 |
| screen.repository-end-date-calendar.day | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-end-date-calendar.day, t.05, t.06 |
| screen.repository-end-date-calendar.next-month | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-end-date-calendar.next-month, t.04 |
| screen.repository-end-date-calendar.prev-month | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-end-date-calendar.prev-month, t.04 |
| screen.repository-list.filter-end-date | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.filter-end-date, t.01, t.02 |
| screen.repository-list.filter-end-date-custom | changed | screens/part-6-vault.md | target text kept; the code must follow it; the × beside a chosen range (d.01) is not in the book: open point o.01, a question for write-prd, not a row this slice adds; why: missing-screen-control:screen.repository-list.filter-end-date-custom, t.03, t.09, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-repository-list-end-date-range
why: the Repository list's End date chip and range calendar follow their seven controls and three rules
decisions: []
added: []
changed: [legal-repository-document.r.a-custom-range-includes-both-ends, legal-repository-document.r.end-date-windows-count-from-today, legal-repository-document.r.today-is-the-persons-own-date, screen.repository-end-date-calendar.apply, screen.repository-end-date-calendar.back, screen.repository-end-date-calendar.day, screen.repository-end-date-calendar.next-month, screen.repository-end-date-calendar.prev-month, screen.repository-list.filter-end-date, screen.repository-list.filter-end-date-custom]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-custom-range-includes-both-ends · A custom End date range includes both its days
**When** a Legal user picks a custom End date range, **the system shall** take the first click as the start and the second as the end (swapping them if the second is earlier), start over on a third click, keep Apply off until both days are picked, drop the picks on Back, replace any earlier range on Apply, and include both end days. The calendar shows Previous month and Next month arrows and the month title, starts its weeks on Monday and marks today; a line under it reads "Pick a start date", then "<start> – pick an end", then "<start> – <end>"; after Apply the chip reads "End date: <start> – <end>", the Custom range… row shows the range, and reopening it starts from that range.

#### legal-repository-document.r.end-date-windows-count-from-today · End date windows count from the day the list is opened
**The system shall** offer, in the End date chip, these windows, each with its count: In the next 90 days, which runs from today up to and including day 90; Later, beyond that; Already passed, before today; and No end date of its own, End date blank, then Custom range…, and shall let several windows and a custom range be ticked together, counting from the day the list is opened.

#### legal-repository-document.r.today-is-the-persons-own-date · "Today" is the date in the person's own browser
**The system shall** take "today", for the End date windows and the calendars, as the date in the person's own browser.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-end-date-calendar.apply | Apply, off until both days are picked | ours: under the calendar | no action: adds the range as a filter, replacing an earlier one | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Apply adds the range as a filter" |
| screen.repository-end-date-calendar.back | Back | ours: under the calendar | no action: returns to the option list and drops the picks | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "returns to the option list and drops the picks." |
| screen.repository-end-date-calendar.day | a day of the month | ours: the calendar grid | no action: picks the start, then the end, of the range (legal-repository-document.r.a-custom-range-includes-both-ends) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "First click picks the start, second click the end" |
| screen.repository-end-date-calendar.next-month | Next month arrow | ours: beside the month title | no action: shows the month after | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Previous month / Next month arrows and the month title; weekdays start on Monday; today is marked." |
| screen.repository-end-date-calendar.prev-month | Previous month arrow | ours: beside the month title | no action: shows the month before | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Previous month / Next month arrows and the month title; weekdays start on Monday; today is marked." |
| screen.repository-list.filter-end-date | End date, or End date: the first value +N | ours: the toolbar, fourth chip | no action: opens its menu of windows and Custom range… (legal-repository-document.r.end-date-windows-count-from-today) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Five chips, in this order:" |
| screen.repository-list.filter-end-date-custom | Custom range…, or the chosen range, from which reopening starts | ours: the last row of the End date chip's menu | no action: opens screen.repository-end-date-calendar | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "swaps the option list for a calendar inside the same menu." · pm:request-2026-11-12-repository.md "reopening it starts from that range" |

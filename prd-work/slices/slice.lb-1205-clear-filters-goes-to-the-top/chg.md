---
id: chg.2026-11-28.lb-1205-clear-filters-goes-to-the-top
kind: change
title: Clear filters takes the Intake list back to its top
slice: slice.lb-1205-clear-filters-goes-to-the-top
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Clear filters takes the Intake list back to its top

## 1. Why
LB-1205 (automated QA run, 2026-11-28): after Clear filters, the Intake list keeps the page scrolled
where the filtered list was. The book is right (legal-request.r.the-intake-list-loads-in-three-reads:
it shall start again at the top of the view, with every request in it, when the filters are cleared,
still in the sort it had). The code clears the filters and keeps the sort, but never moves the page's
scroller (t.04, d.01). This is a code error: the book text is kept, and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-intake-list-loads-in-three-reads | changed | part-4-requests/legal-request/00-about.md | the book text is kept; the code follows it: Clear filters, from the toolbar or the empty state, also takes the page's scroller back to the top; why: t.04, d.01 |
| legal-request.x.a-shared-link-opens-the-same-list | changed | part-4-requests/legal-request/00-about.md | the book text is kept; the code follows it: the line "Clear filters ... starts again at the top of Following" holds; why: t.03, t.04, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1205-clear-filters-goes-to-the-top
why: Clear filters on the Intake list kept the page scrolled where the filtered list was; the book text is kept, and the code takes the page back to the top when the filters are cleared
decisions: []
added: []
changed: [legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list]
removed: []
```

### part-4-requests/legal-request/00-about.md, 9. Always-true rules

#### legal-request.r.the-intake-list-loads-in-three-reads · The Intake list draws its rows, its counts and its people from separate reads, and its address holds what is asked for
**The system shall** draw the Intake list's rows, the count of each view and filter choice, and the people its Assigned to and Submitted by menus offer from separate reads, showing the ring with the words Loading the list… beside it in the table until the first batch of rows answers, each count still out showing its last number, or 0 before its first (see legal-request.r.the-intake-list-counts-what-the-server-counts), and Loading people… in a people menu still waiting; it **shall** keep the view, the filters, the search and the sort a column heading picked in the address, so a link, and ← Intake from a request opened from the list, opens the same list in the same order, and never how far the list was scrolled, so a link opens at the top; an old link's page number is dropped. It **shall** start again at the top of the view, with every request in it, when the filters are cleared, still in the sort it had.

```example
id: legal-request.x.a-shared-link-opens-the-same-list
rules: [legal-request.r.the-intake-list-loads-in-three-reads]
case: outside
states: []
given:
  - Priya is on the Following view, scrolled down past the first 25 requests, with Waiting ticked under Status, and the list sorted by Due date turned round
when: she sends the address to Tom, who opens it, and then presses Clear filters
then:
  - Tom's list opens on Following at the top, with Waiting ticked and sorted by Due date turned round, and shows the ring with Loading the list… beside it until its rows answer
  - each count beside a view says 0 until its own read answers, never blank
  - Clear filters takes the ticks off and starts again at the top of Following, with every request he follows, still sorted by Due date turned round
proof: none
```

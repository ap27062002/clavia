---
id: chg.2026-11-18.lb-904-search-box-keeps-spaces
kind: change
title: The search box keeps a space typed after a pause (Atlas LB-904)
slice: slice.lb-904-search-box-keeps-spaces
status: open
---

# The search box keeps a space typed after a pause (Atlas LB-904)

## 1. Why
LB-904: in Repository and Intake, a space typed after a pause was taken out of the search box. The address
keeps the search trimmed and the screen's own copy of what it sent did not, so the screen took its own
search for an outside move of the address (t.02, t.04). screen.intake-list.search and
screen.repository-list.search never say the box text changes, so the code is fixed. The fix touches
app/src only. No backend change.

## 2. Rows
No rows are added, changed or removed in `prd/`: the book is right.

## 3. New and changed rows in full

```change
id: chg.2026-11-18.lb-904-search-box-keeps-spaces
why: the Repository and Intake search boxes took out a space typed after a pause (Atlas LB-904); screen.intake-list.search and screen.repository-list.search never say the box text changes
decisions: []
added: []
changed: []
removed: []
```

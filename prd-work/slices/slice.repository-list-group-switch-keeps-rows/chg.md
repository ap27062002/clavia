---
slice: slice.repository-list-group-switch-keeps-rows
title: "LB-881: Group by keeps the rows on screen, faded, instead of blanking the table"
written_by: dev-loop LB-881 (short path)
---

# The code follows the book's own "keeps what it shows" rule for every change

## 1. Why
The book already says the Repository list shows its loading state the way the Intake list does
(legal-repository-document.r.the-list-loads-as-the-intake-list-does;
feat.repository-list.scope.same-as-intake), and LB-850 already decided that a new read keeps the
rows or groups last shown, faded, until it answers, rather than blanking the table. The code
carved one change out of that rule by name: switching Group by (into grouping from none, or
from one grouping to another) always showed the list's own loading spinner. The target words are
kept; the code now follows them for this case too (gap row
rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.group-switch).

## 2. Rows
No rows are added, changed or removed.

## 3. New and changed rows in full

```change
id: chg.2026-11-16.repository-list-group-switch-keeps-rows
why: the code disagreed with its own already-decided LB-850 rule (and so with legal-repository-document.r.the-list-loads-as-the-intake-list-does); the book is right, so only the code changes
decisions: []
added: []
changed: [legal-repository-document.r.the-list-loads-as-the-intake-list-does]
removed: []
```

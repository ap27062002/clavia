---
id: chg.2026-11-15.lb-835-playbook-search
kind: change
title: the playbook search row's text is kept; the code must follow it, at the cost this slice fixed
slice: slice.lb-835-playbook-search
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# The playbook search row's text is kept; the code must follow it

## 1. Why
LB-835 is a code bug (today.md, section 5): the book's `screen.playbook-view.search` row says what
search finds and shows, and that stays true — it says nothing about how fast a keystroke must be
marked, on a playbook of any size. This is a gap-driven slice where the target book already has
the row right; the row below is `changed` only to carry that forward unchanged, as check-today's
own convention asks ("a row the slice builds is changed, its text copied unchanged; target text
kept; the code must follow it"). The fix itself changes only how `findMarks.ts` lays its marks and
how `PlaybookView.tsx` schedules the filter, not what the search finds, shows, or stores.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-view.search | changed | screens/part-2-playbooks.md | target text kept; the code must follow it; why: sibling-differs:screen.playbook-view.search.performance |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-835-playbook-search
why: LB-835 — the in-playbook search locked up on a 100-clause playbook; the row's text is kept, the code now follows it at the cost the row always implied
decisions: []
added: []
changed: [screen.playbook-view.search]
removed: []
```

### screens/part-2-playbooks.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.playbook-view.search | Search clauses, or the / key | the sheet's bar | no action: view only; it shows the clauses that hold the words, marks each place they sit, and Enter or Shift+Enter moves between the marks (LB-207) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/playbooks/PlaybookView.tsx "onChange={(e) => setQuery(e.target.value)}" |

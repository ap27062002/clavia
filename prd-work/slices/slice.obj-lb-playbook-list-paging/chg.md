---
id: chg.2026-11-02.obj-lb-playbook-list-paging
kind: change
title: The Playbooks list says what went wrong, and never shows a cut count as true
slice: slice.obj-lb-playbook-list-paging
status: open
skill_version: git:none files:e3b0c442
---

# The Playbooks list says what went wrong, and never shows a cut count as true

## 1. Why
LB-308: the list hides a refusal's reason, a failed clause count, a count cut at 300 rows, and takes an answer with no status as success. The book's screen page writes today's behaviour as the answer, so the book must change first (bugs.md, book class).

Once the book is decided, the fix touches app/src only: `fe:clavia/playbooks/PlaybooksListScreen.tsx` (status line with the reason; read `error` and `complete` from `usePlaybookClauseCounts`), `fe:data/playbooks.ts` (return `hasMore` from `useAllPlaybooks` if o.04 is in), and `fe:data/callable.ts` only if o.03 picks `unwrap`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbooks-list-screen | changed | screens/part-2-playbooks.md | its Error state and its piece-fails case must name a decided answer for a refused, failed, cut and status-less answer, not today's words; decided in decide-cases (o.01, o.02, o.03); why: rule-differs:screen.playbooks-list-screen.not-ok-answer, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.obj-lb-playbook-list-paging
why: the list hides a refusal's reason and shows failed or cut counts as true
decisions: []
added: []
changed: [screen.playbooks-list-screen]
removed: []
```

### screens/part-2-playbooks.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.playbooks-list-screen | Playbooks list | the Playbooks item in the nav rail, route /playbooks | fe:clavia/screens/PlaybooksScreen.tsx "<Route index element={<PlaybooksListScreen />} />" |

The row keeps its text. What changes is its Error state and its piece-fails case, decided in decide-cases (o.01, o.02, o.03, o.04) through write-prd first.

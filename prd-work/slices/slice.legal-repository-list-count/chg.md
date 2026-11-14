---
id: chg.2026-11-14.legal-repository-list-count
kind: change
title: The All N count on the Repository list clears only the filters
slice: slice.legal-repository-list-count
status: open
---

# The All N count on the Repository list clears only the filters

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its All N control was a gap row; the book's rows are right and keep their text, and the code now follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.all-n-clears-filters-only | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.01, t.02 |
| screen.repository-list.all | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.all, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-repository-list-count
why: the Repository list's All N control follows screen.repository-list.all and the rule it names
decisions: []
added: []
changed: [legal-repository-document.r.all-n-clears-filters-only, screen.repository-list.all]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.all-n-clears-filters-only · "All N" counts what the person can see and clears only the filters
**When** a Legal user clicks "All N", **the system shall** clear every filter and keep the search, the grouping and the sort; N is the number of documents the person can see.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.all | All N, N the number of documents the person can see | ours: the toolbar, first on the left | no action: clears every filter and keeps search, grouping and sort (legal-repository-document.r.all-n-clears-filters-only) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "followed by the number of documents the person can see." |

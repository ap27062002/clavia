---
id: chg.2026-11-14.repository-list-empty-clear-filters
kind: change
title: The Repository list says why it is empty, with Clear filters
slice: slice.repository-list-empty-clear-filters
status: open
---

# The Repository list says why it is empty, with Clear filters

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its empty-filters Clear filters was a gap row; the book's rows are right and keep their text, and the code now follows them. The code also says "No documents yet." for an empty Repository, which the book lacks (d.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.nothing-matches-says-why | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; the empty Repository's own words (d.01) are not in the book: open point o.01, a question for write-prd, not a row this slice adds; why: t.01, t.02, t.03, t.04, d.01 |
| screen.repository-list.empty-clear-filters | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.empty-clear-filters, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-list-empty-clear-filters
why: the Repository list's empty states follow screen.repository-list.empty-clear-filters and the rule they name
decisions: []
added: []
changed: [legal-repository-document.r.nothing-matches-says-why, screen.repository-list.empty-clear-filters]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.nothing-matches-says-why · An empty result says whether filters or search caused it
**If** filters leave no document, **the system shall** show "No documents match these filters" with a Clear filters button; **if** a search finds nothing, it shall show "Nothing matches" with the text and a hint to clear the search.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.empty-clear-filters | Clear filters | ours: under "No documents match these filters", in place of the rows | no action: empties all five chips | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Take a filter off, or clear them all to see every document in this view." |

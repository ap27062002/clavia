---
id: chg.2026-11-14.repository-list-search
kind: change
title: The Repository list's search box
slice: slice.repository-list-search
status: open
---

# The Repository list's search box

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its search box was a gap row; the book's rows are right and keep their text, and the code now follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.search-matches-name-counterparty-and-type | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.03, t.04, t.05 |
| screen.repository-list.search | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.search, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-list-search
why: the Repository list's search follows screen.repository-list.search and its rule
decisions: []
added: []
changed: [legal-repository-document.r.search-matches-name-counterparty-and-type, screen.repository-list.search]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.search-matches-name-counterparty-and-type · Search matches name, counterparty and type, any case
**When** a Legal user types in "Search documents", **the system shall** match the text in a document's name, counterparty or type, treating upper and lower case the same, combine it with the filters, and keep it when "All N" or "Clear filters" is used; Escape clears it. It runs when Intake's does (see feat.intake-list.scope.search).

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.search | Search documents (the placeholder) | ours: the toolbar, at the right end | no action: searches name, counterparty and type after a pause in typing (see screen.intake-list.search) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "A box at the right of the toolbar with the placeholder" |

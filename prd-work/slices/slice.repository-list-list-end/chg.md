---
id: chg.2026-11-14.repository-list-list-end
kind: change
title: The Repository list reads the next batch as you scroll
slice: slice.repository-list-list-end
status: open
---

# The Repository list reads the next batch as you scroll

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Reading the next batch at the end of the rows was a gap row; the book's rows are right and keep their text, and the code now follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.01, t.04, t.05, t.06 |
| screen.repository-list.list-end | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.list-end, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-list-list-end
why: the Repository list reads its next batch as screen.repository-list.list-end and its rule say
decisions: []
added: []
changed: [legal-repository-document.r.the-list-loads-as-the-intake-list-does, screen.repository-list.list-end]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.the-list-loads-as-the-intake-list-does · The list loads, scrolls, keeps its address and fails as the Intake list does
**The system shall** load, scroll, re-sort, keep its filters and search in the page address, run its search, and show its loading and error states the way the Intake list does (see legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list, feat.intake-list.scope.paging, screen.intake-list.column-sort and screen.intake-list.k.piece-fails), reading documents instead of requests.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.list-end | the end of the rows read so far (scrolling) | ours: the bottom of the table | no action: reads the next batch (see screen.intake-list.list-end) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "how it loads and scrolls" |

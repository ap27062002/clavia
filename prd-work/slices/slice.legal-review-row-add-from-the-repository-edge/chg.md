---
id: chg.2026-12-03.lb-1825-add-from-the-repository-edge
kind: change
title: The Add from Repository picker's empty words and its left-out count follow the book
slice: slice.legal-review-row-add-from-the-repository-edge
status: open
---

# The Add from Repository picker's empty words and its left-out count follow the book

## 1. Why
Atlas LB-1825 (parent LB-1985, after LB-1988's merged PR #1293) closes the two Add from Repository picker
rules the code does not follow: the picker's empty list draws 'No documents match.' rather than the book's
"No documents match these filters. Clear a filter to see more.", and a ticked Repository document gone before
Add N rows is pressed is skipped silently, with no count of what was left out. Two of the ticket's four asks
already hold in the picker built by LB-1988 — the search matches name or counterparty within the filters, and
the header tick takes every match of the current filters and search — and are kept. No book page changes:
both rules keep their text and the code follows them. No stored field, object, automation or agent changes:
review tables are sample data in the app by decision (Harshal Kotti, 2 Dec 2026), so the store stands in for
the server and the left-out count is said on the screen.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match | changed | part-10-review-tables/legal-review-row/add-from-the-repository.md | target text kept; the code must follow it: the empty list says "No documents match these filters. Clear a filter to see more." with Add N rows off; why: d.01, rule-differs:legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match.lb-1825 |
| legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out | changed | part-10-review-tables/legal-review-row/add-from-the-repository.md | target text kept; the code must follow it: a ticked document gone before the add is left out, the others are added, and the person is told how many were left out; why: d.02, d.03, rule-differs:legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out.lb-1825 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-1825-add-from-the-repository-edge
why: the Add from Repository picker's empty words and its left-out count follow the book; both rows keep their text
decisions: []
added: []
changed: [legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match, legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out]
removed: []
```

### part-10-review-tables/legal-review-row/add-from-the-repository.md, 2. Rules

#### legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match · The picker says when nothing matches
**While** no Repository document matches the picker's filters, **the system shall** show "No documents match these filters. Clear a filter to see more." with Add N rows off.

#### legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out · A document gone before the add is left out
**If** a ticked Repository document is deleted, or the person may no longer open it, by the time Add N rows is pressed, **then the system shall** refuse it on the server, add the others, and say how many were left out.

Both rules above are the book's own rows, quoted word for word; no page of `prd/` changes, and the code follows
them.

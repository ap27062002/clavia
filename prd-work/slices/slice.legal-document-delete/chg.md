---
id: chg.2026-11-24.deleted-document-leaves-the-tab
kind: change
title: A deleted document leaves the request's Documents tab
slice: slice.legal-document-delete
status: open
skill_version: git:746d10f0 files:882d9a07
---

# A deleted document leaves the request's Documents tab

## 1. Why
A QA tester (LB-1020, R-20, 21 Nov 2026) deleted a document and it stayed in the request's Documents tab until a manual reload. The book says it disappears; the code only re-reads the list.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.delete.k.changed-while-open | changed | part-4-requests/legal-document/delete.md | target text kept; the code must follow it; the write-prd fix of bug.deleted-document-stays-in-tab states the outcome as a rule and replaces this text (o.02); why: seed:f-2026-11-21-a-deleted, d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.deleted-document-leaves-the-tab
why: a deleted document must leave the Documents tab without a reload (seed:f-2026-11-21-a-deleted)
decisions: []
added: []
changed: [legal-document.delete.k.changed-while-open]
removed: []
```

### part-4-requests/legal-document/delete.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-document.delete.k.changed-while-open | changed-while-open | n/a: the request page reloads its document list after the delete call, so the deleted document simply disappears from the tab; there is no unsaved edit on the Delete menu item itself to lose |

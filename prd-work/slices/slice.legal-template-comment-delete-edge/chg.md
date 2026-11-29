---
id: chg.2026-11-30.legal-template-comment-delete-edge
kind: change
title: Delete thread asks first, then offers Undo for 10 seconds
slice: slice.legal-template-comment-delete-edge
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Delete thread asks first, then offers Undo for 10 seconds

## 1. Why
The Template review feature (feat.template-review) asks that delete thread asks first, then offers Undo for 10 seconds. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template-comment.delete.r.delete-thread-asks-first · Delete thread asks first, then offers Undo
- legal-template.r.undo-messages-stay-ten-seconds · legal-template.r.undo-messages-stay-ten-seconds
- legal-template.r.what-undo-takes-back · legal-template.r.what-undo-takes-back

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-comment-delete-edge
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```

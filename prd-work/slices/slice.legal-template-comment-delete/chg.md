---
id: chg.2026-11-30.legal-template-comment-delete
kind: change
title: A thread's author, the owner or a Legal Admin deletes a thread
slice: slice.legal-template-comment-delete
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# A thread's author, the owner or a Legal Admin deletes a thread

## 1. Why
The Template review feature (feat.template-review) asks that a thread's author, the owner or a Legal Admin deletes a thread. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template-comment.delete · legal-template-comment.delete
- legal-template-comment.delete.r.who-may · A thread is deleted by its author, the owner or a Legal Admin
- legal-template-comment.delete.r.delete-takes-the-whole-thread · Delete thread takes the thread and all its replies
- legal-template-comment.delete.r.the-commented-line-stays · The template's commented line stays, marked deleted, and the delete writes its own line

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-comment-delete
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```

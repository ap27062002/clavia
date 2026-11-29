---
id: chg.2026-11-30.legal-template-comment-reply
kind: change
title: People reply in a template's comment thread
slice: slice.legal-template-comment-reply
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# People reply in a template's comment thread

## 1. Why
The Template review feature (feat.template-review) asks that people reply in a template's comment thread. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template-comment.reply · legal-template-comment.reply
- legal-template-comment.reply.r.a-reply-joins-the-thread · A reply is added at the end of the thread

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-comment-reply
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```

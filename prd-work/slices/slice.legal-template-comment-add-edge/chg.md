---
id: chg.2026-11-30.legal-template-comment-add-edge
kind: change
title: Comments made in Word come back as threads; empty ones are not sent; a lost answer is looked for once
slice: slice.legal-template-comment-add-edge
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Comments made in Word come back as threads; empty ones are not sent; a lost answer is looked for once

## 1. Why
The Template review feature (feat.template-review) asks that comments made in Word come back as threads; empty ones are not sent; a lost answer is looked for once. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template-comment.add.r.a-comment-made-in-word · A comment made in Word comes back as a thread, and threads show in Word
- legal-template-comment.add.r.a-lost-answer · A comment whose answer is lost is looked for once before it is called not sent
- legal-template-comment.add.r.an-empty-comment-is-not-sent · An empty comment or reply is not sent
- legal-template-comment.add.r.comments-on-an-older-version · No comment on an older version's words
- legal-template-comment.add.r.each-comment-action-writes-its-own-line · A new thread, a reply, a resolve, a reopen and a delete each write their own Activity line
- legal-template-comment.add.r.where-a-whole-template-thread-sits · Where a thread on the whole template sits in the pane

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-comment-add-edge
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```

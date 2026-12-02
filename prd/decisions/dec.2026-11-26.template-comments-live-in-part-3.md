---
id: dec.2026-11-26.template-comments-live-in-part-3
kind: decision
title: A template's comment threads live in Templates, with their own actions
status: agreed
---

# A template's comment threads live in Templates, with their own actions

## 1. Question
The Comments pane is all on the template page, while playbook comments are stored as Intake's legal_comment rows. Where do template comment threads live in the book?

## 2. Choice

```decision
id: dec.2026-11-26.template-comments-live-in-part-3
question: The Comments pane is all on the template page, while playbook comments are stored as Intake's legal_comment rows. Where do template comment threads live in the book?
options: [in Templates: a legal-template-comment folder in part-3 with its own actions, how they are stored a question for engineering; new actions on part-4's legal-comment folder]
chosen: in Templates: a legal-template-comment folder in part-3 with its own actions, how they are stored a question for engineering
reason: Hitansh Chandra answered at the plan check in chat on 2026-11-27, pm:request-2026-11-26-templates.md "In Templates (Recommended)".
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-template-comment, legal-template-comment.conflict.two-homes-for-comments, legal-template-comment.add, legal-template-comment.reply, legal-template-comment.resolve, legal-template-comment.reopen, legal-template-comment.delete, feat.template-review.scope.comments]
may_change_if: engineering stores template comments as legal_comment rows and the actions are better kept beside Intake's
```

## 3. Why
It places the pages, not the store: q.legal-template-comment-store, a one-way door for engineering, says how the threads are kept. A folder can move later with old_ids.

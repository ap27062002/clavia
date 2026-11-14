---
id: decisions-review.legal-comment-word-tags-and-deal-team
kind: decisions-review
slice: slice.legal-comment-word-tags-and-deal-team
status: draft
---

# Decisions review: slice.legal-comment-word-tags-and-deal-team

No decision page is written: every door here is one-way (privacy, permissions, stored data, messages to people) except the drawing of a mention, and each is a PM question. The build takes each recommended option, so a different answer is a small change:

| question | door | built as | to change it |
|---|---|---|---|
| q.legal-comment-word-tag-off-the-team-stored | one-way | stored, listed | drop the mention in n_w4ypr |
| q.legal-comment-word-tag-dismiss | one-way | per reader, in the browser | a write op on Change Comment |
| q.legal-comment-word-tag-who-is-asked | one-way | all of legal | a filter in `wordTagsToAsk` |
| q.legal-comment-word-tag-add-grants-the-request | one-way | Change Deal Team add | n/a unless the answer is no |
| q.legal-comment-word-tag-tell-the-person | one-way | not built | a notification row or email (see the PR's scope) |
| q.legal-comment-word-tag-before-word-people-proven | one-way | deploy after 605 is proven | deploy order |
| q.legal-comment-word-mention-drawn-as-written | two-way | Word's words | `mentionParts` |

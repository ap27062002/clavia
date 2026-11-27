---
id: dec.2026-11-27.a-deleted-threads-line-stays-marked-and-the-delete-is-logged
kind: decision
title: A deleted thread's commented line stays with a deleted mark, and the delete writes its own Activity line
status: agreed
---

# A deleted thread's commented line stays with a deleted mark, and the delete writes its own Activity line

## 1. Question
A thread is deleted, and its Undo is gone. The template's Activity has a line saying who commented and when (ids only, never the words). Does that line stay?

## 2. Choice

```decision
id: dec.2026-11-27.a-deleted-threads-line-stays-marked-and-the-delete-is-logged
question: A thread is deleted, and its Undo is gone. The template's Activity has a line saying who commented and when (ids only, never the words). Does that line stay?
options: [it stays, showing who commented and when, with no link to the gone thread | it is erased with the thread | it stays, with a deleted mark on the original commented line, and the delete of the comment is written to Activity as its own line]
chosen: it stays, with a deleted mark on the original commented line, and the delete of the comment is written to Activity as its own line
reason: Hitansh Chandra on a card, 2026-11-27, pm:answers.md "It stays, also delete comment activity should be logged. Basically in the original comment there can be a delete marker / tag /etc"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: [q.legal-template-comment-delete-and-its-activity-line]
changes: [legal-template-comment.delete.r.the-commented-line-stays, legal-template-comment.delete~legal-template-comment.l.template, kind.legal-template-activity.comment-deleted, legal-template.history.comment-deleted, legal-template.history.commented]
may_change_if: the PM wants the line erased with the thread
```

## 3. Why
Hitansh Chandra answered q.legal-template-comment-delete-and-its-activity-line on a card on 2026-11-27, for the PM team. He took the first option and added to it, in his own words: the commented line stays, the line shows a delete marker or tag, and the delete itself is logged. So the Activity list gets an eighteenth event, kind.legal-template-activity.comment-deleted, written by legal-template-comment.delete with ids only, never the comment's words; where it is kept is q.legal-template-activity-store-and-keep, as for every other line. It is one-way: what history keeps after a delete.

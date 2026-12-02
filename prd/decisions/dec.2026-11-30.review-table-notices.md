---
id: dec.2026-11-30.review-table-notices
kind: decision
title: Review tables tell people of a mention, an assignment, a share and an emailed export, in the app and by email
status: agreed
---

# Review tables tell people of a mention, an assignment, a share and an emailed export, in the app and by email

## 1. Question
Who is told of what in Review tables, and how?

## 2. Choice

```decision
id: dec.2026-11-30.review-table-notices
question: Who is told of what in Review tables, and how?
options: [a person mentioned, a person assigned rows and a person newly shared are told in the app and by email, and the person who asked for a large export gets it by email; only in the app]
chosen: a person mentioned, a person assigned rows and a person newly shared are told in the app and by email, and the person who asked for a large export gets it by email
reason: Hitansh Chandra, for the PM team, 2026-11-30: pm:request-2026-11-30-review-tables.md "a mention notifies in the app and by email"; assignments pm:request-2026-11-30-review-tables.md "in the app at once, in their daily digest, and by email straight away"; shares pm:request-2026-11-30-review-tables.md "are told: in the app and by email"; exports over 10,000 cells pm:request-2026-11-30-review-tables.md "We’ll email you the file when it’s ready, usually within 10 minutes."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed, legal-review-table.tell-new-people.r.only-people-newly-added-are-told, legal-review-comment.tell-the-mentioned.r.a-mention-notifies-in-the-app-and-by-email, feat.review-table-comments.scope.notices, feat.review-table-assign.scope.notices, feat.review-table-share-and-export.scope.after-done, feat.review-table-share-and-export.scope.email-export, legal-review-comment.tell-the-mentioned.t.is-notified, legal-review-comment.tell-the-mentioned~legal-review-comment.l.mentions, legal-review-comment.tell-the-mentioned~legal-review-comment.l.reply-mentions, legal-review-table.email-export.t.well-email-you, legal-review-table.tell-new-people.t.shared-with-you]
may_change_if: people find the emails too many
```

## 3. Why
Messages sent to real people are a one-way door. The digest section for assigned rows is dec.2026-11-30.the-daily-digest-has-a-review-table-section; whether a person’s notification switches cover these notices is q.legal-review-notices-and-the-switches on legal-review-row/tell-the-assignee.md.

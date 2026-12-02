---
id: dec.2026-11-30.only-those-who-may-share-share-by-mention
kind: decision
title: Only the owner, Edit and Legal Admins share by mention; View and Review are not shown Legal people without access
status: agreed
---

# Only the owner, Edit and Legal Admins share by mention; View and Review are not shown Legal people without access

## 1. Question
A View or Review person, who may comment but not share, @mentions a Legal person who has no access to the table. Is the table shared with that person as View?

## 2. Choice

```decision
id: dec.2026-11-30.only-those-who-may-share-share-by-mention
question: A View or Review person, who may comment but not share, @mentions a Legal person who has no access to the table. Is the table shared with that person as View?
options: [no: only those who may share get Share with <name>?; for View and Review, Legal people without access are listed but cannot be picked | no: only those who may share get Share with <name>?; for View and Review people, Legal people without access are not shown in the @ list at all | yes: any mention by anyone on the table shares it with View, after the ask]
chosen: no: only those who may share get Share with <name>?; for View and Review people, Legal people without access are not shown in the @ list at all
reason: Hitansh Chandra, for the PM team, in chat, 2026-11-30: pm:request-2026-11-30-review-tables.md "Your recommendation, but legal people without access should not be shown in the list" (answering q.legal-review-comment-who-may-share-by-mention).
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view, legal-review-comment.add.r.at-lists-people-with-access-then-legal-people-without, legal-review-comment.add~legal-review-comment.l.mentions, legal-review-comment.add.t.share-with, feat.review-table-comments.scope.mentions]
may_change_if: View and Review people need to bring others into a table
```

## 3. Why
Hitansh Chandra took the recommended option and changed it: Legal people without access are not listed at all for a View or Review person, rather than listed and not pickable. The second option above is his answer in the words of the question; the first was the recommended one. The server also refuses a View or Review person's comment that mentions a person who cannot open the table. The answer is saved word for word in prd-work/pm/request-2026-11-30-review-tables.md, under One-way answers in chat, 2026-11-30.

---
id: dec.2026-12-02.non-legal-status-view-hides-draft-and-archived
kind: decision
title: A Non-legal person's status view hides Draft and Archived unless one is shared with them
status: agreed
---

# A Non-legal person's status view hides Draft and Archived unless one is shared with them

## 1. Question
The Templates list's status view offers All Status, Draft, Published and Archived, each with a count, to
everyone. A Non-legal person sees only published templates and the drafts and archived templates shared with
them, so most read "Draft 0" and "Archived 0". What does their status view show?

## 2. Choice

```decision
id: dec.2026-12-02.non-legal-status-view-hides-draft-and-archived
question: What does a Non-legal person's status view on the Templates list offer?
options: [All Status and Published; Draft and Archived only while a template of that status is shared with them | All Status and Published only, always | All four, as for everyone, each with its count]
chosen: All Status and Published; Draft and Archived only while a template of that status is shared with them
reason: Hitansh Chandra in chat on 2026-12-02, on a Non-legal person's "Draft 0" and "Archived 0", pm:request-2026-12-02-templates-status-menus.md "Hide these details from them"; the coordinator kept a row while one is shared, since legal-template.r.a-non-legal-person-sees-published-and-shared-drafts lets them see such a draft
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [legal-template.r.the-status-view-counts, legal-template.x.nora-sees-no-draft-view, feat.templates-list.scope.status-view, screen.templates-list.status-option]
may_change_if: the PM team wants Draft and Archived hidden from a Non-legal person even when one is shared with them
```

## 3. Why
Two-way: it is what a menu offers, and who may see which template is unchanged
(legal-template.c.may-see). His words name the empty rows a Non-legal person cannot fill. A Non-legal Editor or
Commenter may still see a draft or an archived template shared with them
(dec.2026-11-27.an-archived-template-is-seen-as-a-draft), so its row shows while it holds one; whether such a
row should also be hidden is left open in may_change_if, and the PM team may reverse it. All Status stays, as
the default. A Legal role sees all four rows, as before. The ticket he asked for is raised outside the book.

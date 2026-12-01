---
id: chg.2026-12-02.templates-non-legal-status-view
kind: change
title: A Non-legal person's status view on the Templates list hides Draft and Archived
status: open
---

# A Non-legal person's status view on the Templates list hides Draft and Archived

## 1. Why
Hitansh Chandra, for the PM team, on 2026-12-02, on a Non-legal person's status view reading "Draft 0" and
"Archived 0": "Hide these details from them" (word for word in
`prd-work/pm/request-2026-12-02-templates-status-menus.md`). It is
dec.2026-12-02.non-legal-status-view-hides-draft-and-archived.

A Non-legal person's status view offers All Status, the default, and Published. Draft and Archived show only
while a template of that status is shared with them: the book lets a Non-legal Editor or Commenter see a draft
or an archived template shared with them (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts),
so the row stays while it can hold one. A Legal role sees all four rows, as before. The ticket he asked for is
raised outside the book.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.r.the-status-view-counts | changed | part-3-templates/legal-template/00-about.md | a Non-legal person gets All Status and Published, and Draft or Archived only while one is shared |
| legal-template.x.nora-sees-no-draft-view | added | part-3-templates/legal-template/00-about.md | new |
| feat.templates-list.scope.status-view | changed | part-3-templates/feature-templates-list.md | the Non-legal view |
| screen.templates-list.status-option | changed | screens/part-3-templates.md | the Non-legal view |
| dec.2026-12-02.non-legal-status-view-hides-draft-and-archived | added | decisions/dec.2026-12-02.non-legal-status-view-hides-draft-and-archived.md | new |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.templates-non-legal-status-view
why: Hitansh Chandra asked that a Non-legal person's status view not show Draft and Archived rows they cannot fill
decisions: [dec.2026-12-02.non-legal-status-view-hides-draft-and-archived]
added: [legal-template.x.nora-sees-no-draft-view, dec.2026-12-02.non-legal-status-view-hides-draft-and-archived]
changed: [legal-template.r.the-status-view-counts, feat.templates-list.scope.status-view, screen.templates-list.status-option]
removed: []
```

The rows are written in the book as section 2 gives them. Nothing here is built; the note stays open until
the ticket is built.

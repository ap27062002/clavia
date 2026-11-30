---
id: dec.2026-11-30.review-table-roles
kind: decision
title: Five roles decide what a person may do on a review table, and the server checks every action
status: agreed
---

# Five roles decide what a person may do on a review table, and the server checks every action

## 1. Question
Who may do what on a review table?

## 2. Choice

```decision
id: dec.2026-11-30.review-table-roles
question: Who may do what on a review table?
options: [the request’s five roles (Owner, Legal Admin, Edit, Review, View) and its role table, Legal people only, every control shown only to who may use it and checked by the server; one Editor role and one Commenter role, as Templates]
chosen: the request’s five roles (Owner, Legal Admin, Edit, Review, View) and its role table, Legal people only, every control shown only to who may use it and checked by the server
reason: Hitansh Chandra, for the PM team, 2026-11-30, in the request’s sections 3.2 to 3.5: pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it, and the server checks every action." Round 7 kept the three shared roles: pm:request-2026-11-30-review-tables.md "S6 Keep Edit / Review / View; no verified-only box; View doesn't export."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-template.create.r.save-save-template-owner-edit-legal, legal-review-table.start-from-found-documents.r.a-legal-person-is-asked-with-the-card, legal-review-table.share.r.who-shares, legal-review-table.share.r.only-legal-people-legal-teams-can, legal-review-table.share.r.add-people-teams-role-new-people, legal-review-table.share.r.people-with-access-and-their-roles, legal-review-table.share.r.general-access, legal-review-table.archive.r.owner-and-legal-admins-only, legal-review-table.archive.r.read-only-owner-legal-admins-only, legal-review-table.duplicate.r.list-row-owner-edit-legal-admin, legal-review-table.restore.r.list-row-archived-note-restore-table, legal-review-table.r.for-the-legal-team-only, legal-review-table.r.two-things-decide-what-a-person-can-do, legal-review-table.r.the-owner-never-changes, legal-review-table.r.a-legal-admin-is-on-every-table, legal-review-table.r.what-each-role-can-do, legal-review-table.r.every-control-shows-only-to-who-may, legal-review-table.r.the-server-checks-every-action, legal-review-table.r.non-legal-people-never-see-a-table, legal-review-table.r.only-legal-people-and-teams-can-be-added, legal-review-table.r.archived-tables-only-for-owner-and-legal-admins, legal-review-table.rename.r.pencil-beside-table-name-chat-owner, legal-review-table.delete.r.list-row-active-archived-owner-legal, legal-review-table.delete.r.owner-and-legal-admins-only, legal-review-table.export.r.who-exports-what, legal-review-table.export.r.owner-edit-legal-admins-export-whole, legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar, legal-review-row.assign.r.owner-edit-legal-admins-assign-review, legal-review-row.assign.r.a-person-without-review-is-asked-about-and-given-it, legal-review-row.add-from-chat.r.owner-edit-legal-admin, legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads, legal-review-row.remove-from-chat.r.only-who-may-remove-asks, legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents, legal-review-row.r.a-review-person-works-only-on-their-rows, legal-review-row.assign-from-chat.r.owner-edit-legal-admin, legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove, legal-review-row.unassign.r.only-who-may-assign-unassigns, legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin, legal-review-table.c.may-see, legal-review-table.c.may-use-the-chat, legal-review-table.c.may-change-their-own-view, legal-review-table.c.may-open-a-card, legal-review-table.c.may-open-a-citation, legal-review-table.c.may-open-the-document, legal-review-table.c.may-comment, legal-review-table.c.may-review-the-row, legal-review-table.c.may-use-review-mode, legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents, legal-review-table.c.may-assign, legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.c.may-share, legal-review-table.c.may-export, legal-review-table.c.may-archive-and-delete, legal-review-table.c.is-read-only, legal-review-table.l.owner, legal-review-table.share.t.role-notes, feat.review-table-access.scope.roles, feat.review-table-access.scope.what-each-role-can-do, feat.review-table-access.scope.non-legal, feat.review-table-access.scope.who-sees-which, legal-review-row.add-from-chat.t.not-allowed, legal-review-row.assign.t.give-review, legal-review-row.assign.t.who-now-has-review, legal-review-table.export~legal-review-row.s.assigned]
may_change_if: a release opens review tables to Non-legal people, or adds a role
```

## 3. Why
Permissions are a one-way door. One condition per row of the role table lives on legal-review-table/00-about.md (legal-review-table.c.*); every action’s who-may rule names one. Owner and Legal Admin are not stored roles; Edit, Review and View are.

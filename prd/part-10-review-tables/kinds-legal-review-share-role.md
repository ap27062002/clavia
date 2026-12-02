---
id: kind.legal-review-share-role
kind: kinds
title: Roles a review table is shared with
of: legal-review-table.f.people (the role of each person)
closed: yes
status: draft
---

# Roles a review table is shared with

## 1. What the list is
The three roles a Legal person can hold on a review table, stored with each item of
legal-review-table.f.people. Two more roles are not stored: the **Owner** (legal-review-table.c.is-owner),
the person who made the table, who never changes, and every **Legal Admin** (legal-review-table.c.is-legal-admin),
on every table without being shared; each can do everything. General access set to Everyone in Legal lets
every Legal person view the table without being an item of the list (legal-review-table.f.general-access).
What each role may do, control by control, is legal-review-table.r.what-each-role-can-do, and the server
checks every action; these roles are a one-way door, decided by the request
(dec.2026-11-30.review-table-roles).
The 2 Dec design shows only Owner, Editor and Viewer; the roles stay Edit, Review and View, because assigning
rows needs Review (dec.2026-12-02.review-tables-follow-the-new-design; pm:request-2026-12-02-review-tables-new-design.md "the Review role stays, because assigning rows needs it.").

A role is given on the Share tab, where the default for new people is View (legal-review-table.share); Edit
people can give any role, Edit included, and nobody can change or remove the owner. Assigning a row to a
Legal person without access or with View gives them Review (legal-review-row.assign,
legal-review-row.assign-from-chat), and the owner, Edit and Legal Admins
mentioning a Legal person without access in a comment shares the table with them as View
(legal-review-comment.add.r.mentioning-someone-without-access-asks-and-shares-with-view); a View or Review person is not
shown Legal people without access in the @ list.
Only Legal people can hold a role; there are no teams in review tables for now (legal-review-table.r.only-legal-people-can-be-added).
The list is closed: the request names the roles in its sections A3 and S6. A role reaches nothing outside the app; being
told of a new share is legal-review-table.tell-new-people. Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-share-role.edit | `edit` | Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner | planned | n/a: a role calls nothing; it is given by legal-review-table.share | n/a: the person it is given to is the item's id (legal-review-table.l.people) | no | n/a: a role is not a trigger | pm:request-2026-11-30-review-tables.md "Can change the table and review every answer" · pm:request-2026-11-30-review-tables.md "Everything the owner can, except Archive, Restore and Delete" · pm:request-2026-11-30-review-tables.md "N3 Edit = everything the owner can except Archive, Restore, Delete; can share with any role; can't remove the owner." |
| kind.legal-review-share-role.review | `review` | Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet | planned | n/a: a role calls nothing; it is given by legal-review-table.share, or by legal-review-row.assign and legal-review-row.assign-from-chat when a row is assigned | n/a: the person it is given to is the item's id (legal-review-table.l.people) | no | n/a: a role is not a trigger | pm:request-2026-11-30-review-tables.md "Can review the rows assigned to them" · pm:request-2026-11-30-review-tables.md "Shared as Review, or given rows to review (24)" · pm:request-2026-11-30-review-tables.md "N4 Review = answer work only on rows assigned to them" |
| kind.legal-review-share-role.view | `view` | View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people | planned | n/a: a role calls nothing; it is given by legal-review-table.share, or by legal-review-comment.add when a mention shares the table | n/a: the person it is given to is the item's id (legal-review-table.l.people) | no | n/a: a role is not a trigger | pm:request-2026-11-30-review-tables.md "Can look at the table" · pm:request-2026-11-30-review-tables.md "Shared as View, or through General access" · pm:request-2026-11-30-review-tables.md "The default role is **View**." · pm:request-2026-11-30-review-tables.md "S6 Keep Edit / Review / View; no verified-only box; View doesn't export." |

## 3. Open questions
None of its own: the request names the three roles and what each may do.

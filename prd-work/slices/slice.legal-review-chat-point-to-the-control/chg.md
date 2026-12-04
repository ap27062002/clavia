---
id: chg.2026-12-04.legal-review-chat-point-to-the-control
kind: change
title: The table chat says who may share and save, and answers restore with the Restore line
slice: slice.legal-review-chat-point-to-the-control
status: open
skill_version: git:217936b40 files:15578cd5
---

# The table chat says who may share and save, and answers restore with the Restore line

## 1. Why
Atlas LB-1901: on QA the review_table_overview tool (LB | Review Table Chat Table v4) told Clavia that Edit people may
not share or save as template (t.02, d.02), and skill review-table-chat v7 answered a restore ask with the archived
words (t.01, d.01). The book rows are right and decided (chg.2026-11-30.review-tables-feature; Hitansh Chandra's group
1 answer "Yes, model it (Rec.)" settles q.legal-review-chat-share-or-save-words-for-review and
q.legal-review-chat-restore-pointer-words). Chat Table v5 and skill v8 follow them; no book text changes. The agent
clavia_review_tables_agent v14, published on 2026-12-04, carries the same lines (t.08).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: d.01, t.05, t.08 |
| legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: t.06 |
| legal-review-chat.point-to-the-control.r.share-use-share-top-table-add | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: t.07, d.02 |
| legal-review-chat.point-to-the-control.t.use-share | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: t.07 |
| legal-review-chat.point-to-the-control.x.grace-asks-to-restore | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: t.05 |
| legal-review-chat.point-to-the-control.x.lena-asks-to-share-and-save | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: t.06 |
| legal-review-chat.point-to-the-control.x.share-export-and-save | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: t.07 |
| legal-review-chat.point-to-the-control | changed | part-10-review-tables/legal-review-chat/point-to-the-control.md | target text kept; the code must follow it; why: t.05, t.06, t.07 |
| legal-review-table.c.may-share | changed | part-10-review-tables/legal-review-table/00-about.md | target text kept; the code must follow it; why: d.02, t.03 |
| legal-review-table.c.may-rename-duplicate-and-save | changed | part-10-review-tables/legal-review-table/00-about.md | target text kept; the code must follow it; why: t.03 |
| legal-review-table.c.may-archive-and-delete | changed | part-10-review-tables/legal-review-table/00-about.md | target text kept; the code must follow it; why: t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-chat-point-to-the-control
why: LB-1901, the table chat told Edit people they could not share and answered restore with the archived words; the code follows the book
decisions: []
added: []
changed: [legal-review-chat.point-to-the-control, legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table, legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not, legal-review-chat.point-to-the-control.r.share-use-share-top-table-add, legal-review-chat.point-to-the-control.t.use-share, legal-review-chat.point-to-the-control.x.grace-asks-to-restore, legal-review-chat.point-to-the-control.x.lena-asks-to-share-and-save, legal-review-chat.point-to-the-control.x.share-export-and-save, legal-review-table.c.may-share, legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.c.may-archive-and-delete]
removed: []
```

### part-10-review-tables/legal-review-chat/point-to-the-control.md, 2. Rules

#### legal-review-chat.point-to-the-control.r.share-use-share-top-table-add · Share asked: use Share at the top of the table
**When** a person who may share the table (legal-review-table.c.may-share) asks Clavia to share it with someone, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-share, naming the person, and the role words when the person gave them; nobody is added. A person who may not share is answered by legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not.

#### legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not · Share or save as template asked by someone who may not: who can
**If** someone without legal-review-table.c.may-share asks Clavia to share the table, or someone without legal-review-table.c.may-rename-duplicate-and-save asks it to save the table as a template, **then the system shall** point to no control and reply in the role words of conv.review-table-chat.x.not-allowed-by-role, their job named as share it or save it as a template and the owner named; nothing is shared or saved. On an archived table the archived words answer instead (conv.review-table-chat.r.archived-owner-legal-admins-clavia-still).

#### legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table · Restore asked: the list row's ⋯, with Restore named
**When** the owner or a Legal Admin asks Clavia to restore an archived table, **the system shall** reply Use ⋯ on this table’s row in the Review Tables list: Restore or Delete., and restore nothing.

### part-10-review-tables/legal-review-chat/point-to-the-control.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.point-to-the-control.t.use-share | screen.bot-turn | Use Share at the top of the table to add <name>. | nobody is added; Share is in the table header (screen.review-table.share), shown to those who may share | legal-review-chat.point-to-the-control.r.share-use-share-top-table-add | n/a: no code yet |

### part-10-review-tables/legal-review-table/00-about.md, 8. Conditions

| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-table.c.may-rename-duplicate-and-save | may rename, duplicate and save as template | the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only, and Duplicate needs it Active: an archived table is restored first (legal-review-table.duplicate.r.an-archived-table-is-restored-first) | pm:request-2026-11-30-review-tables.md "Rename, Duplicate, Save as template" |
| legal-review-table.c.may-share | may share | the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner | pm:request-2026-11-30-review-tables.md "F1 Owner, Edit and Legal Admins share; Legal people only" · pm:request-2026-11-30-review-tables.md "Edit people can give any role, Edit included; nobody can remove or change the owner." |
| legal-review-table.c.may-archive-and-delete | may archive, restore and delete | the person is the owner or a Legal Admin (legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin), in either status. Never Edit, Review or View | pm:request-2026-11-30-review-tables.md "Archive, Restore, Delete" |

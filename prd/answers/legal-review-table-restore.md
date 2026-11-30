---
id: book.answer-legal-review-table-restore
kind: generated
title: What happens when someone does this: Restore an archived review table
status: generated
---

# What happens when: Restore an archived review table

Action `legal-review-table.restore`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/restore.md](../part-10-review-tables/legal-review-table/restore.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Restore" on The review table (ours: the archived note, after its words); "Restore" on Review Tables list (ours: the row ⋯ menu, after the divider, on an Archived table, in Archive's place).
- **Where the code starts it:** `screen.review-tables-list.row-restore`, `screen.review-table.archived-restore`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-table.l.people → keep; legal-review-watched-folder.l.table → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner of an Archived table, or a Legal Admin, restores it from its row ⋯ on the Review Tables list, or
with Restore on the archived note in the table. The table is Active again: everyone on it gets their role
back and it returns to their list. Its watched folders are watched again, and files that arrived in them
while it was archived show as new (legal-review-watched-folder.notice-changes). "<name> is restored."
shows, with no Undo. Undo of an archive calls this action too. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/restore.md](../part-10-review-tables/legal-review-table/restore.md))

## 2. Rules it follows

#### legal-review-table.restore.r.list-row-archived-note-restore-table · Who restores, and from where
**The system shall** offer Restore in the row ⋯ of an Archived table and on its archived note only to its owner and Legal Admins, and accept a restore only from them.
- Status: decided.
- Uses the test [legal-review-table.c.may-archive-and-delete](../part-10-review-tables/legal-review-table/00-about.md) (may archive, restore and delete): the person is the owner or a Legal Admin (legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin), in either status. Never Edit, Review or View
- Example legal-review-table.restore.x.matt-restores-old-ndas: Given "Old NDAs" is Archived; it was shared with Grace (Edit) and Omar (Review, 10 rows); it watches a SharePoint folder where 3 files arrived while it was archived. When Matt, its owner, presses Restore on the archived note. Then "Old NDAs is restored." shows, with no Undo, and the archived note is gone; the table shows "3 new files in the folders this table uses." with Add and read them; read back: Grace and Omar reload their lists; "Old NDAs" reads Active, Grace has Edit, and Omar's 10 rows are his.
- Example legal-review-table.restore.x.only-the-owner-and-admins-see-it: Given "Old NDAs" is Archived; Grace had Edit on it. When Grace looks for it on her list, and a restore call is sent for her straight to the server. Then the table is not on her list, so no Restore shows for her; the call is refused, and "Old NDAs" stays Archived.

#### legal-review-table.restore.r.table-active-again-everyone-gets-role · Restore makes it Active, gives every role back and watches its folders again
**When** the owner or a Legal Admin restores an Archived table, **the system shall** set it Active, put it back on the list of everyone on it with the role they had, through their people entry or General access, watch each of its folders again (legal-review-watched-folder.f.watching set true), count the files that arrived meanwhile as new (legal-review-watched-folder.notice-changes), and show legal-review-table.restore.t.restored with no Undo.
- Status: decided.
- Example legal-review-table.restore.x.matt-restores-old-ndas: Given "Old NDAs" is Archived; it was shared with Grace (Edit) and Omar (Review, 10 rows); it watches a SharePoint folder where 3 files arrived while it was archived. When Matt, its owner, presses Restore on the archived note. Then "Old NDAs is restored." shows, with no Undo, and the archived note is gone; the table shows "3 new files in the folders this table uses." with Add and read them; read back: Grace and Omar reload their lists; "Old NDAs" reads Active, Grace has Edit, and Omar's 10 rows are his.

#### legal-review-table.restore.r.only-an-archived-table-is-restored · Only an Archived table is restored
**If** a restore arrives for a table that is already Active (two people restored it at once, or a page still showed it Archived), **then the system shall** change nothing and show the table as it is now.
- Status: decided.
- Example legal-review-table.restore.x.restored-twice: Given "Old NDAs" is Archived; Matt and Roger (Legal Admin) both have it open. When both press Restore at once. Then it is Active once; the restore that lands second changes nothing, and that person's page shows the table Active; read back: Matt reloads the list; "Old NDAs" reads Active.
- Example legal-review-table.restore.x.matt-restores-old-ndas: Given "Old NDAs" is Archived; it was shared with Grace (Edit) and Omar (Review, 10 rows); it watches a SharePoint folder where 3 files arrived while it was archived. When Matt, its owner, presses Restore on the archived note. Then "Old NDAs is restored." shows, with no Undo, and the archived note is gone; the table shows "3 new files in the folders this table uses." with Add and read them; read back: Grace and Omar reload their lists; "Old NDAs" reads Active, Grace has Edit, and Omar's 10 rows are his.

## 3. What happens to linked things

### Links this action changes

- **legal-review-table.l.people** (legal-review-table → n/a: a platform user or a platform team of the tenant, neither a record of this app): **keep**. Everyone on the table has their role again, as it was before the archive.
  - Rule [legal-review-table.restore.r.table-active-again-everyone-gets-role](../part-10-review-tables/legal-review-table/restore.md) · Restore makes it Active, gives every role back and watches its folders again (its words are above).
- **legal-review-watched-folder.l.table** (legal-review-watched-folder → legal-review-table): **keep**. Each folder is watched again, and the files that arrived meanwhile count as new.
  - Rule [legal-review-table.restore.r.table-active-again-everyone-gets-role](../part-10-review-tables/legal-review-table/restore.md) · Restore makes it Active, gives every role back and watches its folders again (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A Review person has the table on their list again with their assigned rows and their work as they left them.
  - Rule [legal-review-table.restore.r.table-active-again-everyone-gets-role](../part-10-review-tables/legal-review-table/restore.md) · Restore makes it Active, gives every role back and watches its folders again (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.people: Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner (kind.legal-review-share-role.edit), Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review), View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people (kind.legal-review-share-role.view).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-table-status-and-folders-apart](../part-10-review-tables/legal-review-table/archive.md). Open question: An archive or a restore saves the table's status, but pausing or restarting its watched folders fails. What is left?
- **changed-while-open**: [legal-review-table.restore.r.only-an-archived-table-is-restored](../part-10-review-tables/legal-review-table/restore.md) · Only an Archived table is restored (decided).
- **copy**: n/a, a restore copies nothing; it changes the status of the one table.
- **deleted-link**: [q.legal-review-watched-folder-the-folder-is-gone](../part-10-review-tables/legal-review-watched-folder/00-about.md). Open question: A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do?
- **empty-input**: n/a, Restore takes no input; it acts on the one table whose row ⋯ or note it is on.
- **outside**: n/a, a restore sends nothing out and tells nobody; the folders are watched again, which reads SharePoint or Google Drive and changes nothing there.
- **part-done**: [q.legal-review-table-status-and-folders-apart](../part-10-review-tables/legal-review-table/archive.md). Open question: An archive or a restore saves the table's status, but pausing or restarting its watched folders fails. What is left?
- **read-cap**: n/a, it reads only the watched folders of the one table restored, one row per folder.
- **same-time**: [legal-review-table.restore.r.only-an-archived-table-is-restored](../part-10-review-tables/legal-review-table/restore.md) · Only an Archived table is restored (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, a restore takes effect at once and its message has no Undo.
- **who-may**: [legal-review-table.restore.r.list-row-archived-note-restore-table](../part-10-review-tables/legal-review-table/restore.md) · Who restores, and from where (decided).

## 8. Where the screen says something else

- screen.review-tables-list.row-restore shows: <name> is restored.. What really happens: the table is Active again for everyone on it, with their roles, and its folders are watched again; the same words follow Restore on the archived note (screen.review-table.archived-restore); no Undo (rule [legal-review-table.restore.r.table-active-again-everyone-gets-role](../part-10-review-tables/legal-review-table/restore.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-table-status-and-folders-apart](../part-10-review-tables/legal-review-table/archive.md) (two-way door, open): An archive or a restore saves the table's status, but pausing or restarting its watched folders fails. What is left? If no answer: the status and the folders are saved together: if either fails, nothing changes and the person is told to try again.
- [q.legal-review-watched-folder-the-folder-is-gone](../part-10-review-tables/legal-review-watched-folder/00-about.md) (two-way door, open): A watched folder is deleted in SharePoint or Google Drive, or the company connection loses access to it. What does the table do? If no answer: nothing changes in the table; each of its rows reads No longer in the folder, and nothing new is counted.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: legal-review-table
kind: thing
title: Review table
part: part-10-review-tables
features: [feat.review-tables-list, feat.review-table-start, feat.review-table-access, feat.review-table-screen, feat.review-table-share-and-export, feat.review-table-lifecycle]
stored_as: planned, legal_review_table, one row per review table (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-review-table.r.only-legal-people-and-teams-can-be-added -> legal-review-table.r.only-legal-people-can-be-added, legal-review-table.r.vault-reads-as-the-repository -> legal-review-table.r.documents-come-from-the-repository-and-the-vault-is-later]
---

# Review table

## 1. What it is
A review table puts many documents side by side and asks the same questions of each one: each
document is a row (legal-review-row), each question a column (legal-review-column), and every cell
holds Clavia's answer, read from the document with its source (legal-review-answer). People then
review the answers (legal-review-table.r.one-row-per-document-one-column-per-question). A table has a
name, an owner who never changes, a status (Active or Archived), its people with their roles, its
instructions, and one chat it lives beside, shared by its people (legal-review-table.r.lives-beside-chat-table-chat-shared).
It is for the Legal team only (legal-review-table.r.for-the-legal-team-only).

What hangs off it, each with its own page: its rows, its columns and their answers; the readings that
fill the answers (legal-review-reading); the SharePoint and Google Drive folders it watches
(legal-review-watched-folder); each person's own view of it (legal-review-view); the templates it was
built from (legal-review-template); and its chat, seen from the table (legal-review-chat). Who may do
what is one condition per row of the request's role table (section 8), and every action's who-may rule
names one of them.

People see it on two screens: the Review Tables list, whose behaviour lives on this page because the
book has no page for a read, and the table screen beside its chat. **Nothing of it is built.** No code
does Review tables (inventory of 2026-11-30): every rule here is `decided` from Hitansh Chandra's request
of 30 Nov 2026 for the PM team (pm:request-2026-11-30-review-tables.md "A review table puts many documents side by side and asks the same questions of each one."),
or `unknown` with a question, and every action page is `ours: no-code-yet`. A table is its own object, as are its rows, columns, answers, instructions, templates, watched folders,
views and readings (dec.2026-12-03.review-tables-are-stored-as-their-own-objects); each `stored as` below names the planned key.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-table.f.name | Name | planned `name` | text | yes | no | n/a: words, not an id | the table's name, up to 100 characters; names need not be unique (legal-review-table.r.table-name-100-characters-empty-name, legal-review-table.r.names-need-not-unique-clavia-names). Set when the table is made, by Clavia in a fixed order (legal-review-table.r.clavia-names-the-table-in-this-order), or as "<name> (copy)" by legal-review-table.duplicate; changed after by legal-review-table.rename, from the pencil or the chat, by whoever legal-review-table.c.may-rename-duplicate-and-save holds for. Shown on the list, in the header (in full on hover) and on the table card in the chat; there is no table switcher (dec.2026-12-02.no-table-switcher) | pm:request-2026-11-30-review-tables.md "Has a **name**, an **owner**, a **status** (Active or Archived)" · pm:request-2026-11-30-review-tables.md "A table's name is up to 100 characters. An empty name keeps the old one." |
| legal-review-table.f.owner | Owner | planned `ownerId` | id | yes | yes | legal-review-table.l.owner | the person who made the table: whoever asked for it (legal-review-table.r.the-person-who-asked-owns-it), or whoever duplicated it. Written once by the four start actions (legal-review-table.start-from-sent-documents, .start-from-found-documents, .start-from-a-question, .start-from-a-template) and legal-review-table.duplicate, and by no other action: the owner never changes (legal-review-table.r.the-owner-never-changes). Decides who may archive, restore and delete (legal-review-table.c.is-owner). Marked personal: it names a person | pm:request-2026-11-30-review-tables.md "The person who made the table. The owner never changes." · pm:request-2026-11-30-review-tables.md "The person who asked owns it." |
| legal-review-table.f.status | Status | planned `status` | choice: active, archived | yes | no | n/a: a choice, not an id | where the table stands: one of the two states in section 3. Set to active when a table is made or duplicated (legal-review-table.r.a-new-table-is-active-and-there-is-no-draft); changed by legal-review-table.archive (to archived) and legal-review-table.restore (to active), by the owner or a Legal Admin only (legal-review-table.c.may-archive-and-delete). A deleted table is gone, not a status. Shown in the list's Status column and read by the status view | pm:request-2026-11-30-review-tables.md "Has a **name**, an **owner**, a **status** (Active or Archived)" · pm:request-2026-11-30-review-tables.md "A new table is Active." |
| legal-review-table.f.chat | Chat | planned `chatId` | id | yes | no | legal-review-table.l.chat | the one chat the table lives beside, shared by its people (legal-review-table.r.lives-beside-chat-table-chat-shared). Written once when the table is made in a chat: the chat it was asked in, or the new chat Send opens from the Create page (or from the Start in chat page); a duplicate opens beside a new chat (legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns). One chat may hold several tables (legal-review-chat.f.tables). No action moves a table to another chat; when its chat is deleted from History, the table keeps working and the next Edit with Chat writes the new chat here (legal-review-table.r.a-deleted-chat-leaves-the-table-working) | pm:request-2026-11-30-review-tables.md "Lives beside **one chat**, the table's chat, shared by the people on the table (B5). A chat can hold several tables (10.5)." |
| legal-review-table.f.people | People | planned `people` | list | no | yes | n/a: each item is a Legal person and a role (edit, review or view, kind.legal-review-share-role); the ids are the link legal-review-table.l.people | the Legal people the table is shared with, each with a role on the table: Edit, Review or View (kinds-legal-review-share-role.md). The owner and Legal Admins are not items of it: their roles come from legal-review-table.c.is-owner and legal-review-table.c.is-legal-admin. Written by legal-review-table.share (add, change role, remove access), by legal-review-row.assign when it gives a person Review, and by legal-review-row.assign-from-chat. Only Legal people may be items, never a team (legal-review-table.r.only-legal-people-can-be-added). Read by every legal-review-table.c.may-* and by the list (legal-review-table.r.who-sees-which-tables-on-the-list). A duplicate carries none of it. Marked personal: it names people | pm:request-2026-11-30-review-tables.md "its **people** (Share, 25)" · pm:request-2026-11-30-review-tables.md "Two things decide what a person can do: their **side and level**" |
| legal-review-table.f.general-access | General access | planned `generalAccess` | choice: restricted, everyone-in-legal | yes | no | n/a: a choice, not an id | who else may open the table: restricted (the default: only the people above) or everyone-in-legal (every Legal person may view it, as View). Set to restricted when a table is made; changed by legal-review-table.share on Done (legal-review-table.share.r.general-access). Read by legal-review-table.c.may-see | pm:request-2026-11-30-review-tables.md "Only the people above can open it" · pm:request-2026-11-30-review-tables.md "Every Legal person can view it" |
| legal-review-table.f.instructions | Instructions | not stored on the table: each instruction stores this table's id | list | no | no | n/a: each item is a legal-review-instruction, which stores this table's id; the table stores none of theirs | the table's standing rules, set, listed, changed and removed only in the chat (legal-review-instruction.save, .change, .remove). They apply to columns added or re-run afterwards. Copied by legal-review-table.duplicate; a template saved from the table keeps none of them (dec.2026-11-30.a-review-template-holds-only-its-columns) | pm:request-2026-11-30-review-tables.md "its **instructions** (standing rules set in the chat, 15.9)" |
| legal-review-table.f.templates-used | Templates used | planned `templatesUsed` | list | no | no | n/a: each item is a review-table template id; the ids are the link legal-review-table.l.templates-used | the review-table templates whose columns were added to this table, at the start (legal-review-table.start-from-a-template) or from the toolbar's Add columns › From a template (legal-review-column.add-from-templates), which writes it. Read by the template picker in the table, where a field already in the table says Already in the table (legal-review-column.add-from-templates; dec.2026-12-02.templates-are-picked-field-by-field). A duplicate keeps it (legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders) | pm:request-2026-11-30-review-tables.md "A template already used in this table shows" |
| legal-review-table.f.created-on | Created | planned `createdOn` | date | yes | no | n/a: a timestamp, not an id | when the table was made. Written once by the four start actions and legal-review-table.duplicate. Read by the sort that puts a table just made where it belongs and by nothing on screen | pm:request-2026-11-30-review-tables.md "A table just made (by Create, Duplicate or an Undo) is highlighted once." |
| legal-review-table.f.sources | Source | planned `sources`, stored on the table (dec.2026-12-02.the-ways-in-are-kept-on-the-table) | list | no | no | n/a: each item is a way documents were brought in (kind.legal-review-source), not an id | every way the table's documents were brought in, in the order each was first used, shown in the list's Source column (legal-review-table.r.the-source-column-lists-every-way). Each add of rows that uses a way not yet listed adds it at the end; a way stays listed even when every row it brought in is removed, and a duplicate copies the list (dec.2026-12-02.the-ways-in-are-kept-on-the-table) | pm:request-2026-12-02-review-tables-new-design.md "It lists every way the table's documents were brought in, in the order first used, for example " · pm:request-2026-12-02-review-tables-new-design.md "stored on the table. A way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed. A duplicate copies the list." |
| legal-review-table.f.last-updated | Last updated | planned `lastUpdated` | date | yes | no | n/a: a timestamp, not an id | when anyone last changed anything in the table: documents, columns, answers, review states, comments (legal-review-table.r.last-updated-moves-on-any-change). Set when the table is made; moved by every action of this part that writes the table or a row, column, answer or comment of it. A list column, in the Templates list's date words (legal-review-table.r.dates-in-the-list), the list's default sort (legal-review-table.r.default-last-updated-newest-first) and the only + Add filter field (legal-review-table.r.last-updated-buckets-and-the-custom-range) | pm:request-2026-11-30-review-tables.md "When anyone last changed anything in the table (documents, columns, answers, review states, comments)" |

## 3. States
The status is stored in `status`. Read only is worked out from it (legal-review-table.c.is-read-only).
A deleted table is gone; its link and its place in its chat say so (legal-review-table.delete).

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-review-table.s.active | Active | in use: everyone on the table sees it and may change it by their role | `status = active` | legal-review-table.start-from-sent-documents, legal-review-table.start-from-found-documents, legal-review-table.start-from-a-question, legal-review-table.start-from-a-template and legal-review-table.duplicate (a new table is Active); legal-review-table.restore, from Archived | legal-review-table.archive, to Archived; legal-review-table.delete | no | pm:request-2026-11-30-review-tables.md "A new table is Active." |
| legal-review-table.s.archived | Archived | kept for the record: only the owner and Legal Admins see and open it, read only for them too; its folders are not watched; it is not duplicated until it is restored | `status = archived` | legal-review-table.archive, from Active | legal-review-table.restore, to Active; legal-review-table.delete | no | pm:request-2026-11-30-review-tables.md "No — read only for them too" |

## 4. Part-way states
None: a table holds nobody part way through anything of its own. The people part way through
something reach it through its rows: the rows assigned to a person for review
(legal-review-row.s.assigned), in section 5. A reading that waits or runs is part way
(legal-review-reading.s.waiting, legal-review-reading.s.running) but holds no person; what each table
action does to one is the ripple row of that action on legal-review-reading.l.table.

## 5. Part-way things that reach it
| id | part-way states | through link | source |
|---|---|---|---|
| legal-review-table.reach.assigned-rows | legal-review-row.s.assigned | legal-review-row.l.table | pm:request-2026-11-30-review-tables.md "A Review person works **only on the rows assigned to them** (3.3)." |

## 6. Links it stores
Its rows, columns, readings, watched folders, views and instructions store this table's id; it stores
none of theirs. A role is one of three fixed values (kind.legal-review-share-role), not a record.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-table.l.owner | n/a: a platform user of the tenant, which is not a record of this app and has no page | `ownerId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays, and Legal Admins still do everything an owner may (legal-review-table.r.a-legal-admin-is-on-every-table) | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | clear legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns | pm:request-2026-11-30-review-tables.md "The person who made the table. The owner never changes." |
| legal-review-table.l.people | n/a: a platform user of the tenant, not a record of this app | `people[].id` | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a user who is gone cannot sign in, so sees nothing | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | clear legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | pm:request-2026-11-30-review-tables.md "its **people** (Share, 25)" |
| legal-review-table.l.chat | legal-review-chat | `chatId` | one | nothing | id only | clear legal-review-table.r.a-deleted-chat-leaves-the-table-working | n/a: a chat has no archive and no archived state | n/a: chats are never merged | clear legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns | pm:request-2026-11-30-review-tables.md "Lives beside **one chat**, the table's chat, shared by the people on the table (B5). A chat can hold several tables (10.5)." |
| legal-review-table.l.templates-used | legal-review-template | `templatesUsed[]` | many | nothing | id only | n/a: a review-table template has no delete in this version | n/a: a review-table template has no archive | n/a: templates are never merged | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Archive a review table](../../answers/legal-review-table-archive.md), [Delete a review table for good](../../answers/legal-review-table-delete.md), [Duplicate a review table](../../answers/legal-review-table-duplicate.md), [Email a large export when it is ready](../../answers/legal-review-table-email-export.md), [Export a review table to Excel, CSV or a PDF report](../../answers/legal-review-table-export.md), [Rename a review table](../../answers/legal-review-table-rename.md), [Restore an archived review table](../../answers/legal-review-table-restore.md), [Read words as a Repository search and say what is found](../../answers/legal-review-table-search-for-documents.md), [Share a review table and set who may do what](../../answers/legal-review-table-share.md), [Make a review table from a question, from the Start in chat page](../../answers/legal-review-table-start-from-a-question.md), [Search the Repository and put what is found in a review table](../../answers/legal-review-table-start-from-a-search.md), [Start a review table from one or more templates](../../answers/legal-review-table-start-from-a-template.md), [Put the documents a search found in a review table, from the question card](../../answers/legal-review-table-start-from-found-documents.md), [Make a review table from documents sent in the chat](../../answers/legal-review-table-start-from-sent-documents.md), [Tell the people newly added to a review table](../../answers/legal-review-table-tell-new-people.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| canvas.l.review-table | [canvas](../../part-1-chat/canvas/00-about.md) | id only | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place | n/a: review tables are never merged; no review-table action folds two into one |
| legal-review-chat.l.open-table | [legal-review-chat](../legal-review-chat/00-about.md) | id only | keep legal-review-table.delete.r.name-deleted-no-undo-table-leaves | keep legal-review-table.archive.r.leaves-everyone-else-list-link-place | n/a: tables are never merged |
| legal-review-column.l.table | [legal-review-column](../legal-review-column/00-about.md) | id only | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing | n/a: tables are never merged |
| legal-review-instruction.l.table | [legal-review-instruction](../legal-review-instruction/00-about.md) | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it | n/a: tables are never merged |
| legal-review-reading.l.table | [legal-review-reading](../legal-review-reading/00-about.md) | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | clear legal-review-reading.r.archiving-the-table-stops-its-readings | n/a: tables are never merged |
| legal-review-row.l.table | [legal-review-row](../legal-review-row/00-about.md) | id only | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing | n/a: tables are never merged |
| legal-review-view.l.table | [legal-review-view](../legal-review-view/00-about.md) | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-view.r.settings-kept-per-person-per-table | n/a: tables are never merged |
| legal-review-watched-folder.l.table | [legal-review-watched-folder](../legal-review-watched-folder/00-about.md) | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-table.archive.r.stops-watching-folders | n/a: tables are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-review-reading, legal-review-row). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-chat.open-a-table (Open a review table beside its chat, from the list, a link, History or its card) | canvas.l.review-table | keep | the canvas shows the new table in the place of the old one; neither table is changed | legal-review-chat.open-a-table.r.chat-can-hold-several-tables-made | [open](../../answers/legal-review-chat-open-a-table.md) |
| legal-review-chat.open-a-table (Open a review table beside its chat, from the list, a link, History or its card) | legal-review-chat.l.open-table | keep | the table that was open is not changed; only which table is open beside the chat changes | legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | [open](../../answers/legal-review-chat-open-a-table.md) |
| legal-review-column.add-from-templates (Add the fields picked from a review-table template to a table) | legal-review-table.l.templates-used | keep | the template itself is not changed; the table now names it, and its fields added say Already in the table in the picker | legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so | [open](../../answers/legal-review-column-add-from-templates.md) |
| legal-review-reading.read-the-rest (Read the other N after a reading was stopped) | legal-review-reading.l.table | keep | the table itself is not changed; only the cells left unread get answers | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | [open](../../answers/legal-review-reading-read-the-rest.md) |
| legal-review-reading.rerun-after-an-instruction (Re-run the columns a new or changed instruction affects) | legal-review-reading.l.table | keep | the table and its instructions are not changed by the re-run; only the answers of the named columns change, each by its outcome | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | [open](../../answers/legal-review-reading-rerun-after-an-instruction.md) |
| legal-review-reading.rerun-from-chat (Ask Clavia in the table's chat to re-run a column, a row or one answer) | legal-review-reading.l.table | keep | the table itself is not changed; its answers change only by each answer's outcome | legal-review-reading.rerun-from-chat.r.outcomes-same-answer-stays-changed-unverified | [open](../../answers/legal-review-reading-rerun-from-chat.md) |
| legal-review-reading.rerun (Re-run a column, a row or the ticked rows of a review table) | legal-review-reading.l.table | keep | the table itself is not changed; its answers change only by each answer's outcome (legal-review-answer.reread) | legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column | [open](../../answers/legal-review-reading-rerun.md) |
| legal-review-reading.start (A reading of a review table starts, waits its turn, shows its progress and ends) | legal-review-reading.l.table | keep | the table is not changed by the reading itself; its cells change through legal-review-answer.read and legal-review-answer.reread | legal-review-reading.start.r.makes-a-reading-for-what-started-it | [open](../../answers/legal-review-reading-start.md) |
| legal-review-reading.stop (Stop a reading of a review table, keeping what was read) | legal-review-reading.l.table | keep | the table keeps every answer read so far; the next waiting reading of it runs | legal-review-reading.stop.r.stop-keeps-what-was-read | [open](../../answers/legal-review-reading-stop.md) |
| legal-review-reading.update-changed-files (Read again the changed files of a review table's watched folders, on Sync) | legal-review-reading.l.table | keep | the table itself is not changed; only the rows of the changed files and their answers are | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | [open](../../answers/legal-review-reading-update-changed-files.md) |
| legal-review-row.add-as-rows (Make rows of the documents added to a review table, and read them) | legal-review-row.l.table | keep | the table gains rows at its end; its name, columns, people and other rows stay; its Last updated moves (legal-review-table.r.last-updated-moves-on-any-change) | legal-review-row.add-as-rows.r.documents-become-rows-end-table | [open](../../answers/legal-review-row-add-as-rows.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-row.l.table | keep | the table gains rows at its end; its other rows, columns and people stay | legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-watched-folder.l.table | keep | the table gains a watched folder; what is in SharePoint, Google Drive, OneDrive or Dropbox is not changed | legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-chat (Add documents to a review table by asking Clavia in its chat) | legal-review-row.l.table | keep | the table open beside the chat gains rows at its end; nothing else of it changes | legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them | [open](../../answers/legal-review-row-add-from-chat.md) |
| legal-review-row.add-from-watched-folders (Add the new files of a table's watched folders, and read them) | legal-review-row.l.table | keep | the table gains rows at its end; its other rows, columns and people stay | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-row.l.table | keep | the table stays, with its other rows and columns | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-row.l.table | keep | the table stays, with its other rows and its columns; its Last updated moves | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from | [open](../../answers/legal-review-row-remove.md) |
| legal-review-row.upload-a-better-copy (Upload a better copy of a review table document Clavia could not read) | legal-review-row.l.table | keep | the table keeps its rows and columns; only this row's file and answers change | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | [open](../../answers/legal-review-row-upload-a-better-copy.md) |
| legal-review-view.set-wrap (Turn Wrap text on or off for a review table, for yourself) | legal-review-view.l.table | keep | the table and its answers are not changed; only this person's view of it wraps or not | legal-review-view.set-wrap.r.wrap-is-each-persons-own | [open](../../answers/legal-review-view-set-wrap.md) |
| legal-review-row.add-as-rows (Make rows of the documents added to a review table, and read them) | legal-review-row.s.assigned | keep | people's assigned rows stay theirs; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-as-rows.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-chat (Add documents to a review table by asking Clavia in its chat) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-chat.md) |
| legal-review-row.add-from-watched-folders (Add the new files of a table's watched folders, and read them) | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| legal-review-row.assign-from-chat (Assign or unassign review table rows by asking Clavia in its chat) | legal-review-row.s.assigned | clear | a listed row's earlier assignee loses it, keeping their work on it | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does | [open](../../answers/legal-review-row-assign-from-chat.md) |
| legal-review-row.assign (Assign review table rows to a person to review) | legal-review-row.s.assigned | clear | the earlier assignee of a row assigned from its ⋯, the selection bar or the answers panel loses it, keeping their work on it; from the toolbar with nothing ticked their rows stay theirs | legal-review-row.assign.r.one-assignee-per-row | [open](../../answers/legal-review-row-assign.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-row.s.assigned | clear | each removed row leaves its assignee's grid and counts live; Undo gives it back | legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-row.s.assigned | clear | the assignee no longer has the row: it leaves their grid and their counts live; Undo gives it back to them | legal-review-row.remove.r.undo-puts-the-rows-back | [open](../../answers/legal-review-row-remove.md) |
| legal-review-row.tell-the-assignee (Tell a person they have been given review table rows) | legal-review-row.s.assigned | keep | the person who now has the rows is told; rows they already had are not told again | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | [open](../../answers/legal-review-row-tell-the-assignee.md) |
| legal-review-row.unassign (Take review table rows back from the person they are assigned to) | legal-review-row.s.assigned | clear | the person no longer has those rows to review; what they did on them stays | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay | [open](../../answers/legal-review-row-unassign.md) |
| legal-review-row.upload-a-better-copy (Upload a better copy of a review table document Clavia could not read) | legal-review-row.s.assigned | keep | the row stays its assignee's; they get its answers to review once read | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | [open](../../answers/legal-review-row-upload-a-better-copy.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links kind on Export formats of a review table (`kind.legal-review-export-format.csv`) | legal-review-table.email-export | [open](../../answers/legal-review-table-email-export.md) |
| the Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access kind on Export formats of a review table (`kind.legal-review-export-format.excel`) | legal-review-table.email-export | [open](../../answers/legal-review-table-email-export.md) |
| the PDF report — each document, then each answer with its status and its clause quoted kind on Export formats of a review table (`kind.legal-review-export-format.pdf-report`) | legal-review-table.email-export | [open](../../answers/legal-review-table-email-export.md) |
| the action Export a review table to Excel, CSV or a PDF report (`legal-review-table.export`) | legal-review-table.email-export | [open](../../answers/legal-review-table-email-export.md) |
| the CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links kind on Export formats of a review table (`kind.legal-review-export-format.csv`) | legal-review-table.export | [open](../../answers/legal-review-table-export.md) |
| the Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access kind on Export formats of a review table (`kind.legal-review-export-format.excel`) | legal-review-table.export | [open](../../answers/legal-review-table-export.md) |
| the PDF report — each document, then each answer with its status and its clause quoted kind on Export formats of a review table (`kind.legal-review-export-format.pdf-report`) | legal-review-table.export | [open](../../answers/legal-review-table-export.md) |
| the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.column-change`) | legal-review-table.rename | [open](../../answers/legal-review-table-rename.md) |
| the 9. A search across documents (a type, counterparties, a date window, a clause topic, all our contracts) kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.search-across-documents`) | legal-review-table.search-for-documents | [open](../../answers/legal-review-table-search-for-documents.md) |
| the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.searched-the-repository`) | legal-review-table.search-for-documents | [open](../../answers/legal-review-table-search-for-documents.md) |
| the Sorted them by renewal date, soonest first. kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.sorted-by-renewal-date`) | legal-review-table.search-for-documents | [open](../../answers/legal-review-table-search-for-documents.md) |
| the action Send from the Create page, which opens a new chat for the table (`legal-review-chat.send-from-the-create-page`) | legal-review-table.search-for-documents | [open](../../answers/legal-review-table-search-for-documents.md) |
| the Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner kind on Roles a review table is shared with (`kind.legal-review-share-role.edit`) | legal-review-table.share | [open](../../answers/legal-review-table-share.md) |
| the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with (`kind.legal-review-share-role.review`) | legal-review-table.share | [open](../../answers/legal-review-table-share.md) |
| the View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people kind on Roles a review table is shared with (`kind.legal-review-share-role.view`) | legal-review-table.share | [open](../../answers/legal-review-table-share.md) |
| the action Comment on an answer of a review table, and @mention people (`legal-review-comment.add`) | legal-review-table.share | [open](../../answers/legal-review-table-share.md) |
| the action Assign review table rows to a person to review (`legal-review-row.assign`) | legal-review-table.share | [open](../../answers/legal-review-table-share.md) |
| the action Assign or unassign review table rows by asking Clavia in its chat (`legal-review-row.assign-from-chat`) | legal-review-table.share | [open](../../answers/legal-review-table-share.md) |
| the action Ask a question on the Start in chat page, which starts a table from it (`legal-review-chat.send-from-the-question-page`) | legal-review-table.start-from-a-question | [open](../../answers/legal-review-table-start-from-a-question.md) |
| the action Send from the Create page, which opens a new chat for the table (`legal-review-chat.send-from-the-create-page`) | legal-review-table.start-from-a-search | [open](../../answers/legal-review-table-start-from-a-search.md) |
| the action Send from the Create page, which opens a new chat for the table (`legal-review-chat.send-from-the-create-page`) | legal-review-table.start-from-a-template | [open](../../answers/legal-review-table-start-from-a-template.md) |
| the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.add-these-or-start-a-new-table`) | legal-review-table.start-from-found-documents | [open](../../answers/legal-review-table-start-from-found-documents.md) |
| the Put these documents in a review table? (Put this document in a review table? for one; Use the documents you added earlier? when attached earlier) — when a search found documents; Use these documents (Recommended), Choose other documents; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.put-these-documents-in-a-review-table`) | legal-review-table.start-from-found-documents | [open](../../answers/legal-review-table-start-from-found-documents.md) |
| the 11. Documents sent with or without words kind on What Clavia does with each kind of message on Home, for review tables (`kind.review-home-message.documents-sent`) | legal-review-table.start-from-sent-documents | [open](../../answers/legal-review-table-start-from-sent-documents.md) |
| the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.add-these-or-start-a-new-table`) | legal-review-table.start-from-sent-documents | [open](../../answers/legal-review-table-start-from-sent-documents.md) |
| the Adding rows… / Added rows: N documents to <table> · N rows kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.added-rows`) | legal-review-table.start-from-sent-documents | [open](../../answers/legal-review-table-start-from-sent-documents.md) |
| the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.read-the-documents`) | legal-review-table.start-from-sent-documents | [open](../../answers/legal-review-table-start-from-sent-documents.md) |
| the action Send from the Create page, which opens a new chat for the table (`legal-review-chat.send-from-the-create-page`) | legal-review-table.start-from-sent-documents | [open](../../answers/legal-review-table-start-from-sent-documents.md) |
| the action Share a review table and set who may do what (`legal-review-table.share`) | legal-review-table.tell-new-people | [open](../../answers/legal-review-table-tell-new-people.md) |

<!-- made by build.py: end -->

## 8. Conditions
One condition per row of the request's role table (A3.3), plus who the person is on the table and
whether the table is read only. "Own rows" means the rows assigned to that person
(legal-review-row.f.assignee). Every test also needs the table to be one the person may see. A role
holds only for a person on the Legal side (dec.2026-11-19.side-and-level-roles-given-by-six-teams);
a Non-legal person holds none of them. The server checks each one on every call
(legal-review-table.r.the-server-checks-every-action).

| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-table.c.is-owner | is the owner | the person is the table's owner (legal-review-table.f.owner) | pm:request-2026-11-30-review-tables.md "The person who made the table. The owner never changes." |
| legal-review-table.c.is-legal-admin | is a Legal Admin | the person is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin is on every table without being shared, with everything the owner can | pm:request-2026-11-30-review-tables.md "Every Legal Admin, on every table, without being shared" |
| legal-review-table.c.may-see | may see the table and open it | the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins) | pm:request-2026-11-30-review-tables.md "See the table on the list and open it" · pm:request-2026-11-30-review-tables.md "**Archived tables:** only the owner and Legal Admins (28.3)." |
| legal-review-table.c.may-use-the-chat | may use the table's chat | the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat | pm:request-2026-11-30-review-tables.md "Yes (acts on own rows)" |
| legal-review-table.c.may-change-their-own-view | may sort, filter, search, hide columns and wrap text for themselves | the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). It holds on an archived table too, for the owner and Legal Admins who see it (legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table) | pm:request-2026-11-30-review-tables.md "Sort, filter, search, hide columns, wrap text (for themselves)" |
| legal-review-table.c.may-open-a-card | may open a cell's card | the person may see the table, whatever their role. The card is read only for View, for Review on rows not their own, and for everyone while the table is read only: nothing on it can be acted on, not even a citation's hover, but comments (legal-review-table.c.may-comment) | pm:request-2026-11-30-review-tables.md "Yes (read only on other rows)" · pm:request-2026-11-30-review-tables.md "can open a cell card read only — nothing on it can be actioned, not even citation hover" |
| legal-review-table.c.may-open-a-citation | may hover or open a citation | the person is the owner, a Legal Admin or Edit; or Review, and the row is their own. Never View | pm:request-2026-11-30-review-tables.md "Hover or open a citation" |
| legal-review-table.c.may-open-the-document | may open the document view and download a document | the person is the owner, a Legal Admin or Edit, for every document in the table; or Review, for the documents of their own rows. Never View | pm:request-2026-11-30-review-tables.md "Open the document view, download a document" · pm:request-2026-11-30-review-tables.md "F2 Owner, Edit, Legal Admins open and download every document in the table; Review only their rows' documents; View none." |
| legal-review-table.c.may-comment | may comment on any cell and reply | the person may see the table, whatever their role, on any row, and the table is not read only (legal-review-table.c.is-read-only). Commenting is the one act on a card that View and Review on other rows may do | pm:request-2026-11-30-review-tables.md "Comment on any cell; reply" · pm:request-2026-11-30-review-tables.md "Can comment (Q2)." |
| legal-review-table.c.may-review-the-row | may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer | the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View | pm:request-2026-11-30-review-tables.md "Verify, unverify, flag, edit, restore an answer; re-run one answer" |
| legal-review-table.c.may-use-review-mode | may use review mode and Verify all | the same people as legal-review-table.c.may-review-the-row: owner, Legal Admin and Edit on every row; Review on their own rows; never View; and not while read only | pm:request-2026-11-30-review-tables.md "Review mode, Verify all" |
| legal-review-table.c.may-change-columns | may add, edit, re-run, reorder and remove columns, and set instructions | the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View | pm:request-2026-11-30-review-tables.md "Add, edit, re-run, reorder, remove columns; instructions" |
| legal-review-table.c.may-change-documents | may add or remove documents and re-run a row | the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents) | pm:request-2026-11-30-review-tables.md "Add or remove documents; re-run a row" |
| legal-review-table.c.may-assign | may assign rows | the table is not read only, and the person is the owner, a Legal Admin or Edit. Review and View can't assign or pass rows on | pm:request-2026-11-30-review-tables.md "P4 Owner, Edit and Legal Admins assign; Review can't assign or pass on." |
| legal-review-table.c.may-rename-duplicate-and-save | may rename, duplicate and save as template | the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only, and Duplicate needs it Active: an archived table is restored first (legal-review-table.duplicate.r.an-archived-table-is-restored-first) | pm:request-2026-11-30-review-tables.md "Rename, Duplicate, Save as template" |
| legal-review-table.c.may-share | may share | the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner | pm:request-2026-11-30-review-tables.md "F1 Owner, Edit and Legal Admins share; Legal people only" · pm:request-2026-11-30-review-tables.md "Edit people can give any role, Edit included; nobody can remove or change the owner." |
| legal-review-table.c.may-export | may export | the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins | pm:request-2026-11-30-review-tables.md "F3 Owner, Edit, Legal Admins export the whole table; Review their own rows; View none." · pm:request-2026-11-30-review-tables.md "An archived table can still be exported by the owner and Legal Admins." |
| legal-review-table.c.may-archive-and-delete | may archive, restore and delete | the person is the owner or a Legal Admin (legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin), in either status. Never Edit, Review or View | pm:request-2026-11-30-review-tables.md "Archive, Restore, Delete" |
| legal-review-table.c.is-read-only | is read only | the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them | pm:request-2026-11-30-review-tables.md "No — read only for them too" |

## 9. Always-true rules

### What a table is

#### legal-review-table.r.one-row-per-document-one-column-per-question · Each document is a row and each question a column
**The system shall** keep a review table as a grid of many documents side by side, one row per document and one column per question, and shall fill every cell with Clavia's answer, with the clause it took the answer from.

```rule
id: legal-review-table.r.one-row-per-document-one-column-per-question
ears: ubiquitous
uses: [legal-review-row, legal-review-column]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.three-ndas-two-questions]
sources:
  - pm:request-2026-11-30-review-tables.md "A review table puts many documents side by side and asks the same questions of each one."
  - pm:request-2026-11-30-review-tables.md "**Each document is a row. Each question is a column.**"
```

```example
id: legal-review-table.x.three-ndas-two-questions
rules: [legal-review-table.r.one-row-per-document-one-column-per-question]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt Rivera, a Legal Senior, has a table with three NDAs and the columns Governing law and Term
when: he opens the table
then:
  - the grid shows three rows and two columns, six cells
  - each answer has the clause it came from in its card
proof: none
```

#### legal-review-table.r.for-the-legal-team-only · Review tables are for the Legal team only
**The system shall** show Review Tables, in the navigation after the Repository, its list and every table only to people on the Legal side (Legal Admin, Legal Senior, Legal Junior), and to no Non-legal person.

```rule
id: legal-review-table.r.for-the-legal-team-only
ears: ubiquitous
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.priya-sees-no-item]
sources:
  - pm:request-2026-11-30-review-tables.md "Review tables are for the **Legal team only**. Non-legal people never see them (3.4)."
  - pm:request-2026-11-30-review-tables.md "is a top-level item in the navigation, after the Repository, shown to Legal roles only."
  - pm:request-2026-11-30-review-tables.md "A1 Only Legal roles (Legal Admin, Senior, Junior) see Review tables."
```

```example
id: legal-review-table.x.priya-sees-no-item
rules: [legal-review-table.r.for-the-legal-team-only]
case: who-may
states: []
given:
  - Priya, a Non-legal requester, and Matt, a Legal Senior, sign in
when: each looks at the navigation
then:
  - Matt sees Review Tables after the Repository
  - Priya sees no Review Tables item
proof: none
```

#### legal-review-table.r.lives-beside-chat-table-chat-shared · A table lives beside one chat, and a chat may hold several tables
**The system shall** keep each review table beside one chat, the table's chat, shared by the people on the table, and shall let one chat hold several tables.

```rule
id: legal-review-table.r.lives-beside-chat-table-chat-shared
ears: ubiquitous
uses: [legal-review-table.f.chat, legal-review-chat.f.tables]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.two-tables-one-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "Lives beside **one chat**, the table's chat, shared by the people on the table (B5). A chat can hold several tables (10.5)."
```

```example
id: legal-review-table.x.two-tables-one-chat
rules: [legal-review-table.r.lives-beside-chat-table-chat-shared]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt made "Supplier renewals" and then "NDA review" in the same chat
when: he opens that chat
then:
  - both tables' cards are in the chat, each opening its table
  - each table names that one chat as its own
proof: none
```

#### legal-review-table.r.a-deleted-chat-leaves-the-table-working · A table whose chat is deleted keeps working
**When** a review table's chat is deleted from History while the table lives, **the system shall** keep the table working as it was, and Edit with Chat shall then start a new chat for it, which becomes its chat.

```rule
id: legal-review-table.r.a-deleted-chat-leaves-the-table-working
ears: event
uses: [legal-review-table.f.chat, legal-review-table.l.chat, legal-review-chat.l.chat-thread]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.matt-deletes-the-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "Table keeps working (Rec.)"
```

```example
id: legal-review-table.x.matt-deletes-the-chat
rules: [legal-review-table.r.a-deleted-chat-leaves-the-table-working]
case: deleted-link
states: []
given:
  - "Supplier renewals" lives beside Matt's chat "Renewals"
when: Matt deletes the chat "Renewals" from History, then picks Edit with Chat in the table's row ⋯
then:
  - the table stays on the list with its rows, columns, answers and people
  - Edit with Chat opens the table beside a new chat, which is now its chat
  - read back: Grace opens the table; it opens beside the new chat
proof: none
```

#### legal-review-table.r.every-change-document-added-column-added · Every change is saved at once and shows to everyone without reloading
**When** anything in a table changes (a document added, a column added, an answer read, edited, verified or flagged, a comment), **the system shall** save it at once and show it to everyone on the table without a reload.

```rule
id: legal-review-table.r.every-change-document-added-column-added
ears: event
uses: [legal-review-table.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.grace-sees-matts-verify]
sources:
  - pm:request-2026-11-30-review-tables.md "is saved at once and shows to everyone on the table without reloading (29)."
```

```example
id: legal-review-table.x.grace-sees-matts-verify
rules: [legal-review-table.r.every-change-document-added-column-added]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt and Grace both have "Supplier renewals" open
when: Matt verifies an answer
then:
  - the change is saved with no Save button
  - Grace sees the Verified mark on that cell without reloading
proof: none
```

#### legal-review-table.r.a-change-is-not-saved-as-a-new-version · A change made by chat is not saved as a new version
**When** a change is made to a table, by chat or by hand, **the system shall** save it into the table itself (legal-review-table.r.every-change-document-added-column-added), and shall not save it as a new version of the table, say that it was, or offer a Versions list.

```rule
id: legal-review-table.r.a-change-is-not-saved-as-a-new-version
ears: event
uses: [legal-review-table.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-12-02.no-table-versions
questions: []
examples: [legal-review-table.x.a-column-added-by-chat-is-no-version]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**No table versions.** A change made by chat is not "
  - pm:request-2026-12-02-review-tables-new-design.md "; there is no Versions list."
```

```example
id: legal-review-table.x.a-column-added-by-chat-is-no-version
rules: [legal-review-table.r.a-change-is-not-saved-as-a-new-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace asks the chat of "Supplier renewals" to add a Governing law column
when: Clavia adds it
then:
  - the column is in the table, and Clavia's reply says nothing of a new version
  - read back: Grace reloads the table; it has no Versions list and no version number
proof: none
```

#### legal-review-table.r.a-new-table-is-active-and-there-is-no-draft · A new table is Active, and there is no Draft or Publish
**The system shall** make every new table Active, and shall have no Draft, Published, Publish or versions of a table.

```rule
id: legal-review-table.r.a-new-table-is-active-and-there-is-no-draft
ears: ubiquitous
uses: [legal-review-table.f.status]
cases: []
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.a-new-table-reads-active]
sources:
  - pm:request-2026-11-30-review-tables.md "A new table is Active."
  - pm:request-2026-11-30-review-tables.md "There is no Draft, Published, Publish or versions."
  - pm:request-2026-11-30-review-tables.md "B1 Two statuses: Active and Archived."
```

```example
id: legal-review-table.x.a-new-table-reads-active
rules: [legal-review-table.r.a-new-table-is-active-and-there-is-no-draft]
case: n/a: an always-true rule, not a case
states: [legal-review-table.s.active]
given:
  - Matt sends three NDAs on Home
when: Clavia makes the table
then:
  - the table is Active
  - nothing offers Publish, and no version number shows
proof: none
```

#### legal-review-table.r.the-request-wins-over-the-prototype · The request wins over the prototype, and the prototype's faults are not copied
**Where** the prototype and the request differ, **the system shall** do what the request says, and shall not copy a fault of the prototype.

```rule
id: legal-review-table.r.the-request-wins-over-the-prototype
ears: optional
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.copy-link-says-the-chosen-setting]
sources:
  - pm:request-2026-11-30-review-tables.md "Where this description and the prototype differ, this description wins."
  - pm:request-2026-11-30-review-tables.md "Faults in the prototype are fixed here, not copied"
  - pm:request-2026-11-30-review-tables.md "#23 Prototype faults fixed, not copied"
```

```example
id: legal-review-table.x.copy-link-says-the-chosen-setting
rules: [legal-review-table.r.the-request-wins-over-the-prototype]
case: n/a: an always-true rule, not a case
states: []
given:
  - the prototype's Copy link reports the saved General access; the request says the setting chosen in the box
when: Grace picks Everyone in Legal in the box and presses Copy link before Done
then:
  - the message reads for Everyone in Legal, as the request says
proof: none
```

#### legal-review-table.r.documents-come-from-the-repository-and-the-vault-is-later · Documents come from the Repository; the Vault is a later, separate store
**The system shall** let documents be added from the Repository, which holds signed documents only ("Add from Repository"), and offer no Save to Repository; **and shall** show nothing of the Vault, a later and separate store of documents of every kind that Review tables will import from and save to: no Review a Vault and no Save to Vault until the Vault exists.

```rule
id: legal-review-table.r.documents-come-from-the-repository-and-the-vault-is-later
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.repository-is-import-only-and-the-vault-is-later
questions: []
examples: [legal-review-table.x.add-from-repository]
sources:
  - pm:request-2026-11-30-review-tables.md "for now instead of import from Vault, we would just have import from Repository everywhere"
  - pm:request-2026-12-02-review-tables-new-design.md "Currently we have Repository (which only has signed docs)... in future we would also have Vault (all type of docs)..."
  - pm:request-2026-12-02-review-tables-new-design.md "So today: add documents from the Repository, and there is no save to the Repository."
  - pm:request-2026-12-02-review-tables-new-design.md "Save to Vault and anything else about the Vault is later work, hidden until the Vault exists."
  - pm:request-2026-12-02-review-tables-new-design.md "**Review a Vault is hidden** until the Vault exists."
```

```example
id: legal-review-table.x.add-from-repository
rules: [legal-review-table.r.documents-come-from-the-repository-and-the-vault-is-later]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace opens Add files in a table
when: she reads the menu and the Save menu
then:
  - the menu says Add from Repository and its picker is titled Add from Repository
  - the Save menu holds Save as template only; no Vault appears, and New review table offers no Review a Vault
proof: none
```

#### legal-review-table.r.opening-a-table-never-folds-the-navigation · Opening a table never folds the navigation
**The system shall** fold the navigation only when the person folds it, and shall never fold it on opening a table.

```rule
id: legal-review-table.r.opening-a-table-never-folds-the-navigation
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-rail-stays-open]
sources:
  - pm:request-2026-11-30-review-tables.md "The navigation folds only when the person folds it. Opening a table never folds it."
```

```example
id: legal-review-table.x.the-rail-stays-open
rules: [legal-review-table.r.opening-a-table-never-folds-the-navigation]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt has the navigation open in full
when: he opens a table from the list
then:
  - the navigation stays open in full
  - it folds only when he folds it
proof: none
```

### Names, dates and limits

#### legal-review-table.r.table-name-100-characters-empty-name · A name is up to 100 characters, and an empty name keeps the old one
**If** a name is longer than 100 characters, or a rename leaves it empty, **the system shall** keep a table name to at most 100 characters and keep the old name in place of an empty one.

```rule
id: legal-review-table.r.table-name-100-characters-empty-name
ears: complex
uses: [legal-review-table.f.name]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.empty-rename-keeps-it]
sources:
  - pm:request-2026-11-30-review-tables.md "A table's name is up to 100 characters. An empty name keeps the old one."
```

```example
id: legal-review-table.x.empty-rename-keeps-it
rules: [legal-review-table.r.table-name-100-characters-empty-name]
case: empty-input
states: []
given:
  - the table is named "Supplier renewals"
when: Grace clears the name in Rename table and presses Rename
then:
  - the table is still named "Supplier renewals"
proof: none
```

#### legal-review-table.r.names-need-not-unique-clavia-names · Names need not be unique; Clavia numbers a name the person already has
**When** Clavia names a table with a name the person already has a table of, **the system shall** add a number, as "Supplier renewals (2)"; two tables may otherwise share a name.

```rule
id: legal-review-table.r.names-need-not-unique-clavia-names
ears: complex
uses: [legal-review-table.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.a-second-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "Names need not be unique. When Clavia names a table and the person already has a table of that name, it adds a number:"
```

```example
id: legal-review-table.x.a-second-supplier-renewals
rules: [legal-review-table.r.names-need-not-unique-clavia-names]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt already has a table named "Supplier renewals"
when: Clavia makes him another table it would name the same
then:
  - the new table is named "Supplier renewals (2)"
  - Grace may still rename her own table "Supplier renewals" with no number
proof: none
```

#### legal-review-table.r.clavia-names-the-table-in-this-order · How Clavia names a new table
**When** Clavia makes a table, **the system shall** name it with the first of these that fits: the name the chat already has from a search ("Signed master agreements"); "<Counterparty> contracts" when every row has one counterparty; "<Type> review" when every row has one type ("DPA review"); else from the request: "Supplier contract review", "Customer contract review", "NDA review" or "Contract review"; a chat with no name takes the table's name; and a name the person already has gets a number ("NDA review (2)").

```rule
id: legal-review-table.r.clavia-names-the-table-in-this-order
ears: event
uses: [legal-review-table.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.every-row-one-type]
sources:
  - pm:request-2026-11-30-review-tables.md "In order: the name the chat already has from a search"
  - pm:request-2026-11-30-review-tables.md "when every row has one counterparty;"
  - pm:request-2026-11-30-review-tables.md "A chat with no name takes the table's name."
  - pm:request-2026-11-30-review-tables.md "Taken already by the person: a number is added"
```

```example
id: legal-review-table.x.every-row-one-type
rules: [legal-review-table.r.clavia-names-the-table-in-this-order]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt sends five DPAs from five counterparties in a new chat with no name
when: Clavia makes the table
then:
  - the table is named "DPA review"
  - the chat takes the name "DPA review" too
proof: none
```

#### legal-review-table.r.dates-in-the-list · Dates on the list read as the Templates list
**The system shall** show the list's dates as the Templates list does (legal-template.r.dates-in-the-list): "Today, 14:05" or "24 Sep".

```rule
id: legal-review-table.r.dates-in-the-list
ears: ubiquitous
uses: [legal-review-table.f.last-updated, legal-template.r.dates-in-the-list]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.two-dates]
sources:
  - pm:request-2026-11-30-review-tables.md "Dates on the list follow the Templates list"
```

```example
id: legal-review-table.x.two-dates
rules: [legal-review-table.r.dates-in-the-list]
case: time
states: []
given:
  - today is 30 Nov 2026; one table was last changed today at 14:05, another on 24 Sep 2026
when: Matt opens the list
then:
  - Last updated reads "Today, 14:05" and "24 Sep"
proof: none
```

#### legal-review-table.r.the-limits · The limits of a table
**The system shall** hold a table to 10,000 documents and 100 columns, preview a column on the first 5 documents in the table's current order, and send an export of over 10,000 cells by email; the chat says the same limits in its own words and never hangs on them.

```rule
id: legal-review-table.r.the-limits
ears: ubiquitous
uses: [legal-review-table.r.at-most-10000-documents, legal-review-table.r.at-most-100-columns, legal-review-table.r.preview-reads-the-first-5-in-the-current-order, legal-review-table.r.an-export-over-10000-cells-is-emailed]
cases: [numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-chat-says-the-column-limit]
sources:
  - pm:request-2026-11-30-review-tables.md "C6 Limits: 10,000 documents, 100 columns, preview on 5 documents, export over 10,000 cells sent by email."
  - pm:request-2026-11-30-review-tables.md "The chat says the same limits in its own words and never hangs on them (B6)."
```

```example
id: legal-review-table.x.the-chat-says-the-column-limit
rules: [legal-review-table.r.the-limits]
case: numeric-range
states: []
given:
  - a table has 100 columns
when: Grace asks the chat to add a column
then:
  - Clavia says in its own words that a table can have up to 100 columns, and adds none
  - the chat goes on answering
proof: none
```

#### legal-review-table.r.at-most-10000-documents · At most 10,000 documents in a table
**If** an add would take a table over 10,000 documents, **the system shall** add none of them and show legal-review-row.add-from-the-repository.t.over-the-document-limit.

```rule
id: legal-review-table.r.at-most-10000-documents
ears: unwanted
uses: [legal-review-row, legal-review-row.add-from-the-repository.t.over-the-document-limit]
cases: [numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.one-too-many]
sources:
  - pm:request-2026-11-30-review-tables.md "That would take the table over 10,000 documents."
```

```example
id: legal-review-table.x.one-too-many
rules: [legal-review-table.r.at-most-10000-documents]
case: numeric-range
states: []
given:
  - a table has 9,998 rows
when: Grace uploads three files
then:
  - no row is added
  - the message reads "That would take the table over 10,000 documents."
proof: none
```

#### legal-review-table.r.at-most-100-columns · At most 100 columns in a table
**If** a table already has 100 columns, columns still in preview counted with the rest, **the system shall** add no column and show legal-review-column.add.t.column-limit.

```rule
id: legal-review-table.r.at-most-100-columns
ears: unwanted
uses: [legal-review-column, legal-review-column.add.t.column-limit]
cases: [numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-hundred-and-first]
sources:
  - pm:request-2026-11-30-review-tables.md "A table can have up to 100 columns. Remove one first."
  - pm:request-2026-11-30-review-tables.md "Yes, they count (Rec.)"
```

```example
id: legal-review-table.x.the-hundred-and-first
rules: [legal-review-table.r.at-most-100-columns]
case: numeric-range
states: []
given:
  - a table has 100 columns
when: Grace presses Add in the column card
then:
  - no column is added
  - the message reads "A table can have up to 100 columns. Remove one first."
proof: none
```

#### legal-review-table.r.preview-reads-the-first-5-in-the-current-order · A preview reads the first 5 documents in the current order
**The system shall** read a preview column for the first 5 documents in the table's current order only (legal-review-column.preview).

```rule
id: legal-review-table.r.preview-reads-the-first-5-in-the-current-order
ears: ubiquitous
uses: [legal-review-column.preview, legal-review-view.f.sort]
cases: [numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.sorted-by-name]
sources:
  - pm:request-2026-11-30-review-tables.md "the first 5 documents in the table's current order"
```

```example
id: legal-review-table.x.sorted-by-name
rules: [legal-review-table.r.preview-reads-the-first-5-in-the-current-order]
case: numeric-range
states: []
given:
  - Grace has the table sorted by Document name, A to Z, and it has 54 rows
when: she previews a new column
then:
  - the first 5 rows in that order are read
  - the other 49 show "···"
proof: none
```

#### legal-review-table.r.an-export-over-10000-cells-is-emailed · An export of over 10,000 cells is emailed
**When** an export holds over 10,000 cells (rows × columns), **the system shall** email the file to the person instead of handing it over at once (legal-review-table.email-export).

```rule
id: legal-review-table.r.an-export-over-10000-cells-is-emailed
ears: event
uses: [legal-review-table.email-export]
cases: [numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.six-hundred-by-twenty]
sources:
  - pm:request-2026-11-30-review-tables.md "over 10,000 cells (rows × columns)"
```

```example
id: legal-review-table.x.six-hundred-by-twenty
rules: [legal-review-table.r.an-export-over-10000-cells-is-emailed]
case: numeric-range
states: []
given:
  - Matt exports 600 rows with 20 columns shown, 12,000 cells
when: he presses Export
then:
  - the file is not downloaded at once
  - he is told it will be emailed to him
proof: none
```

### Who may do what

#### legal-review-table.r.two-things-decide-what-a-person-can-do · Two things decide what a person can do
**The system shall** decide what a person may do on a table from their side and level (Legal Admin, Legal Senior, Legal Junior; Non-legal Admin, Senior, Junior) taken with their role on the table (Owner, Legal Admin, Edit, Review, View).

```rule
id: legal-review-table.r.two-things-decide-what-a-person-can-do
ears: ubiquitous
uses: [legal-review-table.f.people, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.a-senior-with-view]
sources:
  - pm:request-2026-11-30-review-tables.md "Two things decide what a person can do: their **side and level**"
  - pm:request-2026-11-30-review-tables.md "and their **role on the table**."
```

```example
id: legal-review-table.x.a-senior-with-view
rules: [legal-review-table.r.two-things-decide-what-a-person-can-do]
case: who-may
states: []
given:
  - Grace is a Legal Senior; the table is shared with her as View
when: she opens it
then:
  - she sees the grid and no chat, as View
  - being a Legal Senior lets her see Review tables at all, and gives her no more on this table
proof: none
```

#### legal-review-table.r.the-owner-never-changes · The owner never changes
**The system shall** keep the person who made a table as its owner for as long as the table lives, and shall offer no way to change or remove the owner.

```rule
id: legal-review-table.r.the-owner-never-changes
ears: ubiquitous
uses: [legal-review-table.f.owner, legal-review-table.c.is-owner]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.grace-cannot-change-the-owner]
sources:
  - pm:request-2026-11-30-review-tables.md "The person who made the table. The owner never changes."
  - pm:request-2026-11-30-review-tables.md "nobody can remove or change the owner."
```

```example
id: legal-review-table.x.grace-cannot-change-the-owner
rules: [legal-review-table.r.the-owner-never-changes]
case: who-may
states: []
given:
  - Grace has Edit on Matt's table
when: she opens People with access in the Share box
then:
  - Matt is listed first as Owner, with no role menu
  - nothing lets her change or remove him
proof: none
```

#### legal-review-table.r.a-legal-admin-is-on-every-table · A Legal Admin is on every table
**The system shall** give every Legal Admin, on every table, without being shared, everything the owner can do.

```rule
id: legal-review-table.r.a-legal-admin-is-on-every-table
ears: ubiquitous
uses: [legal-review-table.c.is-legal-admin]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.roger-archives-matts-table]
sources:
  - pm:request-2026-11-30-review-tables.md "Every Legal Admin, on every table, without being shared"
  - pm:request-2026-11-30-review-tables.md "A2 A Legal Admin can do everything the owner can, on every table."
```

```example
id: legal-review-table.x.roger-archives-matts-table
rules: [legal-review-table.r.a-legal-admin-is-on-every-table]
case: who-may
states: []
given:
  - Roger Bennett is a Legal Admin; Matt's table is not shared with him
when: Roger opens it and archives it from the list
then:
  - he can open it and do everything Matt can, archive included
proof: none
```

#### legal-review-table.r.what-each-role-can-do · What each role can do
**The system shall** let each role on a table do exactly what the role table says, one condition per row: Owner and Legal Admin everything; Edit everything the owner can except Archive, Restore and Delete; Review the review work on the rows assigned to them only; View look at the table only (legal-review-table.c.may-see to legal-review-table.c.may-archive-and-delete), where "own rows" means the rows assigned to that person.

```rule
id: legal-review-table.r.what-each-role-can-do
ears: ubiquitous
uses: [legal-review-table.c.may-see, legal-review-table.c.may-use-the-chat, legal-review-table.c.may-change-their-own-view, legal-review-table.c.may-open-a-card, legal-review-table.c.may-open-a-citation, legal-review-table.c.may-open-the-document, legal-review-table.c.may-comment, legal-review-table.c.may-review-the-row, legal-review-table.c.may-use-review-mode, legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents, legal-review-table.c.may-assign, legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.c.may-share, legal-review-table.c.may-export, legal-review-table.c.may-archive-and-delete, legal-review-table.f.people, legal-review-row.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.four-people-one-table]
sources:
  - pm:request-2026-11-30-review-tables.md "Everything the owner can, except Archive, Restore and Delete"
  - pm:request-2026-11-30-review-tables.md "Review work on the rows assigned to them only"
  - pm:request-2026-11-30-review-tables.md "Look at the table only"
  - pm:request-2026-11-30-review-tables.md "means rows assigned to that person."
```

```example
id: legal-review-table.x.four-people-one-table
rules: [legal-review-table.r.what-each-role-can-do]
case: who-may
states: []
given:
  - on Matt's table Grace has Edit, Nina has Review with two rows assigned, and Tom has View
when: each opens the table
then:
  - Grace sees every control but Archive, Restore and Delete
  - Nina can verify only on her two rows
  - Tom sees the grid only, with no chat and no export
proof: none
```

#### legal-review-table.r.every-control-shows-only-to-who-may · Every control shows only to who may use it
**The system shall** show each control, on the list, its row menu, the table header and the toolbar, only to the people who may use it.

```rule
id: legal-review-table.r.every-control-shows-only-to-who-may
ears: ubiquitous
uses: [legal-review-table.r.what-each-role-can-do]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.tom-sees-no-add-files]
sources:
  - pm:request-2026-11-30-review-tables.md "Every control is shown only to the people who may use it"
  - pm:request-2026-11-30-review-tables.md "Each item shows only to the people who may use it:"
  - pm:request-2026-11-30-review-tables.md "Left to right. Each control shows only to who may use it."
```

```example
id: legal-review-table.x.tom-sees-no-add-files
rules: [legal-review-table.r.every-control-shows-only-to-who-may]
case: who-may
states: []
given:
  - Tom has View on a table
when: he opens it
then:
  - the toolbar shows no Add files, Add columns, Assign or Sync
  - the header shows no Rename, Save or Share
proof: none
```

#### legal-review-table.r.the-server-checks-every-action · The server checks every action
**If** someone calls an action that their role does not allow, **the system shall** refuse it on the server and change nothing, whether or not the screen showed its control.

```rule
id: legal-review-table.r.the-server-checks-every-action
ears: unwanted
uses: [legal-review-table.r.what-each-role-can-do]
cases: [server-check, who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.tom-calls-delete]
sources:
  - pm:request-2026-11-30-review-tables.md "and the server checks every action."
```

```example
id: legal-review-table.x.tom-calls-delete
rules: [legal-review-table.r.the-server-checks-every-action]
case: server-check
states: []
given:
  - Tom has View on a table
when: a delete call for the table is sent with Tom's sign-in
then:
  - the call is refused
  - the table stays as it was
proof: none
```

#### legal-review-table.r.non-legal-people-never-see-a-table · A Non-legal person never sees a table or gets a role
**The system shall** never show a Non-legal person the Review Tables item, the list or any table, and shall never let a Non-legal person be given any role on a table, even in a chat shared with them.

```rule
id: legal-review-table.r.non-legal-people-never-see-a-table
ears: ubiquitous
uses: [legal-review-table.c.may-see, legal-review-table.f.people]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.priya-opens-a-link]
sources:
  - pm:request-2026-11-30-review-tables.md "Never see the Review tables item, the list, or any table, and can't be given any role."
  - pm:request-2026-11-30-review-tables.md "A4 Non-legal people get no role and never see a review table, even in a chat shared with them"
```

```example
id: legal-review-table.x.priya-opens-a-link
rules: [legal-review-table.r.non-legal-people-never-see-a-table]
case: who-may
states: []
given:
  - Priya is a Non-legal requester; Matt sends her a table's link
when: she opens it
then:
  - the table does not open for her
  - she sees no table and no item for Review tables
proof: none
```

#### legal-review-table.r.only-legal-people-can-be-added · Only Legal people can be added
**The system shall** offer only Legal people in a table's share list, and no teams, in this version.

```rule
id: legal-review-table.r.only-legal-people-can-be-added
ears: ubiquitous
uses: [legal-review-table.f.people]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-30.no-teams-in-review-tables
questions: []
examples: [legal-review-table.x.priya-is-not-offered]
sources:
  - pm:request-2026-11-30-review-tables.md "Share list offers Legal people only"
  - pm:request-2026-11-30-review-tables.md "No teams concept for now"
```

The request's line that a share list also offers Legal teams no longer holds: there are no teams in review
tables for now (dec.2026-11-30.no-teams-in-review-tables).

```example
id: legal-review-table.x.priya-is-not-offered
rules: [legal-review-table.r.only-legal-people-can-be-added]
case: who-may
states: []
given:
  - Priya is a Non-legal requester
when: Grace types "Pri" in the Share box
then:
  - Priya is not offered
proof: none
```

### The list

#### legal-review-table.r.who-sees-which-tables-on-the-list · Who sees which tables on the list
**The system shall** show the owner, and each Edit, Review and View person, the Active tables shared with them and their own on the list.

```rule
id: legal-review-table.r.who-sees-which-tables-on-the-list
ears: ubiquitous
uses: [legal-review-table.c.may-see, legal-review-table.f.people, legal-review-table.f.owner, legal-review-table.f.general-access, legal-review-table.f.status]
cases: [who-may]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.nina-sees-shared-active]
sources:
  - pm:request-2026-11-30-review-tables.md "**Owner, Edit, Review, View:** the Active tables shared with them, and their own."
```

```example
id: legal-review-table.x.nina-sees-shared-active
rules: [legal-review-table.r.who-sees-which-tables-on-the-list]
case: who-may
states: [legal-review-table.s.active]
given:
  - Nina has Review on an Active table and on an Archived one; she owns no table
when: she opens the list
then:
  - she sees the Active table only
proof: none
```

#### legal-review-table.r.a-legal-admin-sees-every-table · A Legal Admin sees every table
**The system shall** show a Legal Admin every table on the list, Active and Archived.

```rule
id: legal-review-table.r.a-legal-admin-sees-every-table
ears: ubiquitous
uses: [legal-review-table.c.is-legal-admin]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.roger-sees-all]
sources:
  - pm:request-2026-11-30-review-tables.md "**Legal Admin:** every table."
```

```example
id: legal-review-table.x.roger-sees-all
rules: [legal-review-table.r.a-legal-admin-sees-every-table]
case: who-may
states: []
given:
  - the company has 40 tables, 3 of them Archived, none shared with Roger
when: Roger, a Legal Admin, opens the list on All status
then:
  - he sees all 40
proof: none
```

#### legal-review-table.r.archived-tables-only-for-owner-and-legal-admins · Archived tables are seen only by the owner and Legal Admins
**While** a table is Archived, **the system shall** show it on the list, and open it, only for its owner and Legal Admins, read only for them too.

```rule
id: legal-review-table.r.archived-tables-only-for-owner-and-legal-admins
ears: state
uses: [legal-review-table.f.status, legal-review-table.c.may-see, legal-review-table.c.is-read-only]
cases: [who-may]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.x.grace-loses-the-archived-one]
sources:
  - pm:request-2026-11-30-review-tables.md "**Archived tables:** only the owner and Legal Admins (28.3)."
  - pm:request-2026-11-30-review-tables.md "No — read only for them too"
```

```example
id: legal-review-table.x.grace-loses-the-archived-one
rules: [legal-review-table.r.archived-tables-only-for-owner-and-legal-admins]
case: who-may
states: [legal-review-table.s.archived]
given:
  - Grace has Edit on Matt's table; Matt archives it
when: Grace and Matt each open the list on All status
then:
  - Matt sees it as Archived and opens it read only
  - Grace no longer sees it
proof: none
```

#### legal-review-table.r.single-choice-menu-all-status-default · The status view: All status, Active, Archived
**The system shall** offer the status view as a single-choice menu of All status (the default), Active and Archived, each with a count, and shall offer Archived only to the owner of an archived table and to Legal Admins.

```rule
id: legal-review-table.r.single-choice-menu-all-status-default
ears: ubiquitous
uses: [legal-review-table.f.status]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.grace-has-no-archived-choice]
sources:
  - pm:request-2026-11-30-review-tables.md "A single-choice menu: **All status** (default), **Active**, **Archived**, each with a count. Archived is offered only to the owner of an archived table and to Legal Admins."
```

```example
id: legal-review-table.x.grace-has-no-archived-choice
rules: [legal-review-table.r.single-choice-menu-all-status-default]
case: who-may
states: []
given:
  - Grace owns no archived table and is not a Legal Admin
when: she opens the status view
then:
  - it offers All status and Active, each with a count
  - the view picked to begin with is All status
proof: none
```

#### legal-review-table.r.button-reads-chosen-view-active · The status button reads the chosen view
**When** a status view is chosen, **the system shall** show its name on the button.

```rule
id: legal-review-table.r.button-reads-chosen-view-active
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.active-on-the-button]
sources:
  - pm:request-2026-11-30-review-tables.md "The button reads the chosen view"
```

```example
id: legal-review-table.x.active-on-the-button
rules: [legal-review-table.r.button-reads-chosen-view-active]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt is on All status
when: he picks Active
then:
  - the button reads "Active"
proof: none
```

#### legal-review-table.r.all-status-shows-every-table-person · All status shows every table the person may see
**The system shall** show, under All status, every table the person may see, archived ones included for those who may see them.

```rule
id: legal-review-table.r.all-status-shows-every-table-person
ears: ubiquitous
uses: [legal-review-table.c.may-see]
cases: []
states: [legal-review-table.s.active, legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.matt-sees-his-archived]
sources:
  - pm:request-2026-11-30-review-tables.md "All status shows every table the person may see, archived ones included (for those who may see them)."
```

```example
id: legal-review-table.x.matt-sees-his-archived
rules: [legal-review-table.r.all-status-shows-every-table-person]
case: n/a: an always-true rule, not a case
states: [legal-review-table.s.active, legal-review-table.s.archived]
given:
  - Matt owns one Archived and four Active tables
when: he opens All status
then:
  - he sees all five
proof: none
```

#### legal-review-table.r.a-menu-closes-on-outside-escape-or-a-second-click · The New Review Table menu closes on a click outside, Escape or a second click
**When** the New Review Table menu is open and the person clicks outside it, presses Escape or clicks the button again, **the system shall** close it.

```rule
id: legal-review-table.r.a-menu-closes-on-outside-escape-or-a-second-click
ears: event
uses: []
cases: [keyboard]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.escape-closes-the-ways]
sources:
  - pm:request-2026-11-30-review-tables.md "The menu closes on a click outside, Escape, or a second click on the button."
```

```example
id: legal-review-table.x.escape-closes-the-ways
rules: [legal-review-table.r.a-menu-closes-on-outside-escape-or-a-second-click]
case: keyboard
states: []
given:
  - Matt opened New review table and sees its two ways
when: he presses Escape
then:
  - the menu closes and nothing opens
proof: none
```

#### legal-review-table.r.new-review-table-offers-two-ways · New review table offers two ways: Start in chat and Start from a template
**When** a Legal person presses New review table on the list, **the system shall** open a menu of two ways: Start in chat, which opens the question-first Start in chat page (legal-review-chat.send-from-the-question-page), and Start from a template, which opens the template picker and then the Create page (legal-review-table.start-from-a-template); it offers no Start from the Repository and no Review a Vault.

```rule
id: legal-review-table.r.new-review-table-offers-two-ways
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.new-review-table-has-two-ways
questions: []
examples: [legal-review-table.x.matt-sees-two-ways]
sources:
  - pm:request-2026-11-30-review-tables.md "the page's only primary button, for every Legal role."
  - pm:request-2026-12-02-review-tables-new-design.md "The New review table menu has two choices: Start in chat, and Start from a template."
  - pm:request-2026-12-02-review-tables-new-design.md "Start from the Repository goes too, because Start in chat already searches every source."
```

```example
id: legal-review-table.x.matt-sees-two-ways
rules: [legal-review-table.r.new-review-table-offers-two-ways]
case: happy path
states: []
given:
  - Matt, a Legal Admin, is on the Review tables list
when: he presses New review table
then:
  - the menu holds Start in chat and Start from a template, and nothing else
  - Start in chat opens the page What do you want to find out?
proof: none
```

#### legal-review-table.r.opens-menu-search-box-owners-tables · The Owner menu lists the owners, the signed-in person first
**The system shall** open, from Owner, a menu with a search box and then the owners of the tables the person can see, each with a count, the signed-in person first as "<Name> (You)" and the rest A to Z.

```rule
id: legal-review-table.r.opens-menu-search-box-owners-tables
ears: ubiquitous
uses: [legal-review-table.f.owner, legal-review-table.c.may-see]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.matt-first]
sources:
  - pm:request-2026-11-30-review-tables.md "Opens a menu with a search box, then the owners of the tables the person can see, each with a count."
  - pm:request-2026-11-30-review-tables.md "The signed-in person is first, as"
  - pm:request-2026-11-30-review-tables.md "the rest A–Z."
```

```example
id: legal-review-table.x.matt-first
rules: [legal-review-table.r.opens-menu-search-box-owners-tables]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt can see tables owned by himself, Grace and Anil
when: he opens Owner
then:
  - the menu reads "Matt Rivera (You)", then Anil and Grace, each with a count
proof: none
```

#### legal-review-table.r.multi-select-several-ticks-mean-status · Owner ticks mean OR; views, filters and search combine with AND
**The system shall** let Owner take several ticks, read them as OR, and combine the status view, the filters and the search with AND.

```rule
id: legal-review-table.r.multi-select-several-ticks-mean-status
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.two-owners-active]
sources:
  - pm:request-2026-11-30-review-tables.md "Multi-select. Several ticks mean OR. The status view, filters and search combine with AND."
```

```example
id: legal-review-table.x.two-owners-active
rules: [legal-review-table.r.multi-select-several-ticks-mean-status]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt ticks himself and Grace in Owner, with the status view on Active
when: the list refreshes
then:
  - it shows the Active tables owned by Matt or by Grace
proof: none
```

#### legal-review-table.r.something-ticked-button-reads-owner-matt · The Owner button reads what is ticked
**While** something is ticked in Owner, **the system shall** show "Owner: <name>" or "Owner: <name> +N" on the button, and "N selected · Clear" in the menu.

```rule
id: legal-review-table.r.something-ticked-button-reads-owner-matt
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.owner-plus-one]
sources:
  - pm:request-2026-11-30-review-tables.md "With something ticked the button reads"
  - pm:request-2026-11-30-review-tables.md "and the menu shows"
```

```example
id: legal-review-table.x.owner-plus-one
rules: [legal-review-table.r.something-ticked-button-reads-owner-matt]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt ticks Matt Rivera and Grace in Owner
when: he looks at the button and the menu
then:
  - the button reads "Owner: Matt Rivera +1"
  - the menu shows "2 selected · Clear"
proof: none
```

#### legal-review-table.r.menu-closes-click-outside-escape-second · The Owner menu closes on a click outside, Escape, a second click or another menu
**When** the Owner menu is open and the person clicks outside it, presses Escape, clicks the button again or opens another menu, **the system shall** close it.

```rule
id: legal-review-table.r.menu-closes-click-outside-escape-second
ears: event
uses: []
cases: [keyboard]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.status-view-closes-owner]
sources:
  - pm:request-2026-11-30-review-tables.md "The menu closes on a click outside, Escape, a second click on the button, or another menu opening."
```

```example
id: legal-review-table.x.status-view-closes-owner
rules: [legal-review-table.r.menu-closes-click-outside-escape-second]
case: keyboard
states: []
given:
  - Matt has Owner open
when: he opens the status view
then:
  - Owner closes and the status view opens
proof: none
```

#### legal-review-table.r.offers-last-updated-only-version-picking · + Add filter offers Last updated only
**When** + Add filter is opened, **the system shall** offer Last updated only, in this version: picking it adds it to the bar and opens it, and closing it with nothing chosen takes it off the bar again.

```rule
id: legal-review-table.r.offers-last-updated-only-version-picking
ears: complex
uses: [legal-review-table.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.closed-empty-goes]
sources:
  - pm:request-2026-11-30-review-tables.md "Offers **Last updated** only, in this version. Picking it adds it to the bar and opens it; closing it with nothing chosen takes it off again."
```

```example
id: legal-review-table.x.closed-empty-goes
rules: [legal-review-table.r.offers-last-updated-only-version-picking]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt picks Last updated in + Add filter
when: he closes it with nothing chosen
then:
  - Last updated is no longer on the bar
proof: none
```

#### legal-review-table.r.last-updated-buckets-and-the-custom-range · The Last updated filter and its custom range
**The system shall** offer in Last updated: This week, This month, Past 3 months, Older and Custom range…, the custom range as the Templates list's calendar (legal-template.r.the-custom-range-calendar): Monday first, "Pick a start date", then "<start> – pick an end", then "<start> – <end>", Back and Apply, Apply off until both ends are picked, a range of two or more days read as "3–17 Nov", and a range whose start and end are the same day read as that single day, "3 Dec".

```rule
id: legal-review-table.r.last-updated-buckets-and-the-custom-range
ears: ubiquitous
uses: [legal-review-table.f.last-updated, legal-template.r.the-custom-range-calendar]
cases: [time]
states: []
status: decided
decision: dec.2026-12-02.a-one-day-range-reads-its-day
questions: []
examples: [legal-review-table.x.three-to-seventeen, legal-review-table.x.one-day]
sources:
  - pm:request-2026-11-30-review-tables.md "Past 3 months"
  - pm:request-2026-11-30-review-tables.md "Apply off until both ends are picked"
  - pm:request-2026-11-30-review-tables.md "A range reads"
  - pm:request-2026-12-02-lb-1780-one-day-range.md "the first option: a one-day range reads its single day"
```

```example
id: legal-review-table.x.one-day
rules: [legal-review-table.r.last-updated-buckets-and-the-custom-range]
case: time
states: []
given:
  - Matt opens Custom range…
when: he picks 3 Dec, then 3 Dec again, and presses Apply
then:
  - the filter reads "3 Dec", with the day once, and the list shows the tables last updated on 3 Dec
proof: none
```

```example
id: legal-review-table.x.three-to-seventeen
rules: [legal-review-table.r.last-updated-buckets-and-the-custom-range]
case: time
states: []
given:
  - Matt opens Custom range…
when: he picks 3 Nov, then 17 Nov, and presses Apply
then:
  - Apply stayed off until 17 Nov was picked
  - the filter reads "3–17 Nov" and the list shows tables last updated in that range
proof: none
```

#### legal-review-table.r.clear-filters-keeps-view-search-and-sort · Clear filters keeps the status view, search and sort
**When** a filter is set, **the system shall** show Clear filters, and **when** it is pressed, **the system shall** empty the filters and keep the status view, the search and the sort.

```rule
id: legal-review-table.r.clear-filters-keeps-view-search-and-sort
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.clear-keeps-search]
sources:
  - pm:request-2026-11-30-review-tables.md "appears once a filter is set and empties the filters. It keeps the status view, search and sort."
```

```example
id: legal-review-table.x.clear-keeps-search
rules: [legal-review-table.r.clear-filters-keeps-view-search-and-sort]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt has Active, the search "renewal", sort by Name and a Last updated filter
when: he presses Clear filters
then:
  - the Last updated filter goes
  - Active, "renewal" and the sort by Name stay
proof: none
```

#### legal-review-table.r.glass-opens-box-search-review-tables · Search is a glass that opens a box
**The system shall** show search as a glass that opens a box reading "Search review tables".

```rule
id: legal-review-table.r.glass-opens-box-search-review-tables
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-box-opens]
sources:
  - pm:request-2026-11-30-review-tables.md "A glass that opens a box"
```

```example
id: legal-review-table.x.the-box-opens
rules: [legal-review-table.r.glass-opens-box-search-review-tables]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt is on the list
when: he clicks the glass
then:
  - a box opens with "Search review tables" in it
proof: none
```

#### legal-review-table.r.matches-table-name-owner-name-upper · Search matches the table's name and its owner's name
**The system shall** match a search on the table's name and its owner's name, upper and lower case the same, as Intake's search does (feat.intake-list.scope.search).

```rule
id: legal-review-table.r.matches-table-name-owner-name-upper
ears: ubiquitous
uses: [legal-review-table.f.name, legal-review-table.f.owner, feat.intake-list.scope.search]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.rivera-finds-matts]
sources:
  - pm:request-2026-11-30-review-tables.md "Matches the table's **name** and its **owner's name**, upper and lower case the same, as Intake's search does."
```

```example
id: legal-review-table.x.rivera-finds-matts
rules: [legal-review-table.r.matches-table-name-owner-name-upper]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt owns "Supplier renewals"; Grace owns "NDA review"
when: Grace searches "RIVERA"
then:
  - the list shows "Supplier renewals"
proof: none
```

#### legal-review-table.r.escape-clears-combines-filters-clear-filters · Escape clears the search; Clear filters does not
**When** the person presses Escape while typing a search, **the system shall** clear the search words; a table shows only when it meets both the search and the filters, and Clear filters never touches the search.

```rule
id: legal-review-table.r.escape-clears-combines-filters-clear-filters
ears: event
uses: []
cases: [keyboard]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.escape-in-search]
sources:
  - pm:request-2026-11-30-review-tables.md "Escape clears it. It combines with the filters (AND); Clear filters does not clear it."
```

```example
id: legal-review-table.x.escape-in-search
rules: [legal-review-table.r.escape-clears-combines-filters-clear-filters]
case: keyboard
states: []
given:
  - Matt has the search "renewal" and a Last updated filter
when: he presses Escape in the box
then:
  - the search is cleared
  - the Last updated filter stays
proof: none
```

#### legal-review-table.r.watched-folder-marks-on-the-list · The Name cell shows the N new mark
**The system shall** show in the Name cell a table icon and the name, and, for people who may add documents (legal-review-table.c.may-change-documents), the "N new" mark beside it when N is not zero, with the hover "New files in the folders this table uses since it was last updated"; the new files are taken in by the table's Sync (screen.review-table.sync).

```rule
id: legal-review-table.r.watched-folder-marks-on-the-list
ears: ubiquitous
uses: [legal-review-watched-folder.f.new-files, legal-review-table.c.may-change-documents]
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-02.sync-replaces-the-watched-folder-bar
questions: []
examples: [legal-review-table.x.three-new-for-matt]
sources:
  - pm:request-2026-11-30-review-tables.md "A table icon and the name. For people who may add documents (owner, Edit, Legal Admin), the watched-folder marks beside it:"
  - pm:request-2026-11-30-review-tables.md "only the parts that are not zero; hover:"
  - pm:request-2026-11-30-review-tables.md "new files in the table's watched folders"
  - pm:request-2026-12-02-review-tables-new-design.md "The list keeps the "
```

#### legal-review-table.r.the-changed-mark-on-the-list · The list shows no changed mark
**While** a table's watched folders hold changed files, **the system shall** show no changed mark beside its name on the list; the list shows N new only, and the changed files are read again by Sync (screen.review-table.sync).

```rule
id: legal-review-table.r.the-changed-mark-on-the-list
ears: state
uses: [legal-review-watched-folder.f.changed-files, legal-review-table.c.may-change-documents]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.three-new-for-matt]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "The list keeps the "
  - pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-table-changed-mark-on-the-list: N new only."
```

#### legal-review-table.r.the-source-column-lists-every-way · The Source column lists every way the documents came in
**The system shall** show in the list's Source column every way the table's documents were brought in, as stored on the table (legal-review-table.f.sources): in the order each was first used, joined by commas, each by its list name (kind.legal-review-source: Uploaded for files from the computer, Repository, SharePoint, Google Drive, OneDrive, Dropbox); a way stays listed after all its rows are removed, and the column never shows Mixed.

```rule
id: legal-review-table.r.the-source-column-lists-every-way
ears: ubiquitous
uses: [legal-review-table.f.sources, legal-review-row.f.source]
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-source-column-is-back
questions: []
examples: [legal-review-table.x.uploaded-then-sharepoint]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**The Source column is back on the list.**"
  - pm:request-2026-12-02-review-tables-new-design.md "It lists every way the table's documents were brought in, in the order first used, for example "
  - pm:request-2026-12-02-review-tables-new-design.md "It never says "
  - pm:request-2026-12-02-review-tables-new-design.md "stored on the table. A way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed. A duplicate copies the list."
```

```example
id: legal-review-table.x.uploaded-then-sharepoint
rules: [legal-review-table.r.the-source-column-lists-every-way, legal-review-table.r.every-column-heading-sorts-first-click]
case: happy path
states: []
given:
  - Grace made "Supplier renewals" from 4 files she uploaded, then added 12 files from a SharePoint folder, then 3 more uploads
when: she opens the Review tables list
then:
  - its Source cell reads Uploaded, SharePoint, never Mixed
  - read back: she clicks the Source heading; the tables order by their Source text, A to Z
proof: none
```

```example
id: legal-review-table.x.three-new-for-matt
rules: [legal-review-table.r.watched-folder-marks-on-the-list, legal-review-table.r.the-changed-mark-on-the-list]
case: who-may
states: []
given:
  - the table's SharePoint folder has 3 new files and no changed file; Nina has Review on it
when: Matt and Nina open the list
then:
  - Matt sees "3 new" beside the name
  - Nina sees the name with no mark
proof: none
```

#### legal-review-table.r.last-updated-moves-on-any-change · Last updated moves on any change in the table
**When** anyone changes anything in a table (documents, columns, answers, review states, comments), **the system shall** move its Last updated to that moment, shown as "Today, 14:05" or "24 Sep".

```rule
id: legal-review-table.r.last-updated-moves-on-any-change
ears: event
uses: [legal-review-table.f.last-updated]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.a-comment-moves-it]
sources:
  - pm:request-2026-11-30-review-tables.md "When anyone last changed anything in the table (documents, columns, answers, review states, comments)"
```

```example
id: legal-review-table.x.a-comment-moves-it
rules: [legal-review-table.r.last-updated-moves-on-any-change]
case: time
states: []
given:
  - a table was last updated on 24 Sep
when: Nina comments on one of its cells today at 14:05
then:
  - the list's Last updated reads "Today, 14:05"
proof: none
```

#### legal-review-table.r.long-text-is-cut-and-shown-on-hover · Long text is cut and shown on hover
**The system shall** end a list cell's text that is too long for it with "…", and show the whole text when the cell is hovered.

```rule
id: legal-review-table.r.long-text-is-cut-and-shown-on-hover
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.a-long-name]
sources:
  - pm:request-2026-11-30-review-tables.md "Text that does not fit is cut with"
  - pm:request-2026-11-30-review-tables.md "and shows in full on hover."
```

```example
id: legal-review-table.x.a-long-name
rules: [legal-review-table.r.long-text-is-cut-and-shown-on-hover]
case: n/a: an always-true rule, not a case
states: []
given:
  - a table's name is 90 characters long
when: Matt points at its Name cell
then:
  - the cell shows the start with "…"
  - the hover shows the whole name
proof: none
```

#### legal-review-table.r.a-new-table-is-highlighted-once · A table just made is highlighted once
**When** a table is just made, by Create, Duplicate or an Undo, **the system shall** highlight its row on the list one time.

```rule
id: legal-review-table.r.a-new-table-is-highlighted-once
ears: event
uses: [legal-review-table.f.created-on]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
remembers: the list in the person's open tab, until the next reload
examples: [legal-review-table.x.a-duplicate-is-highlighted]
sources:
  - pm:request-2026-11-30-review-tables.md "A table just made (by Create, Duplicate or an Undo) is highlighted once."
```

```example
id: legal-review-table.x.a-duplicate-is-highlighted
rules: [legal-review-table.r.a-new-table-is-highlighted-once]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt duplicates "Supplier renewals"
when: he goes back to the list
then:
  - "Supplier renewals (copy)" is highlighted
  - after a reload it is not highlighted again
proof: none
```

#### legal-review-table.r.default-last-updated-newest-first · The list sorts by Last updated, newest first
**The system shall** sort the list by Last updated, newest first, until the person picks another sort.

```rule
id: legal-review-table.r.default-last-updated-newest-first
ears: ubiquitous
uses: [legal-review-table.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.newest-on-top]
sources:
  - pm:request-2026-11-30-review-tables.md "**Default: Last updated, newest first.**"
```

```example
id: legal-review-table.x.newest-on-top
rules: [legal-review-table.r.default-last-updated-newest-first]
case: n/a: an always-true rule, not a case
states: []
given:
  - three tables were last updated yesterday, today and last week
when: Matt opens the list
then:
  - today's is first, then yesterday's, then last week's
proof: none
```

#### legal-review-table.r.every-column-heading-sorts-first-click · Every list heading sorts
**When** a heading of the Review Tables list is clicked, **the system shall** order the rows by that column (A→Z, dates newest first, numbers largest first), the next click turning the order round; the Status column orders Active before Archived, and the Source column by its text, A→Z.

```rule
id: legal-review-table.r.every-column-heading-sorts-first-click
ears: event
uses: [legal-review-table.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.documents-largest-first, legal-review-table.x.uploaded-then-sharepoint]
sources:
  - pm:request-2026-11-30-review-tables.md "Every column heading sorts: first click A→Z (newest first for dates, largest first for numbers), second click reverses. Status sorts Active, Archived."
  - pm:request-2026-12-02-review-tables-new-design.md "**The Source column is back on the list.**"
```

```example
id: legal-review-table.x.documents-largest-first
rules: [legal-review-table.r.every-column-heading-sorts-first-click]
case: n/a: an always-true rule, not a case
states: []
given:
  - three tables have 12, 400 and 54 documents
when: Matt clicks the Documents heading
then:
  - the rows read 400, 54, 12
  - a second click reads 12, 54, 400
proof: none
```

#### legal-review-table.r.the-list-loads-as-the-intake-list-does · The list behaves as the Intake list
**The system shall** give the Review Tables list the Intake list's behaviour (legal-request.r.the-intake-list-loads-in-three-reads) for its loading and scrolling, what its page address keeps, when its search runs, how a sort refreshes its rows and its loading and error states, as the Templates list does (legal-template.r.the-list-loads-as-the-intake-list-does), and no Columns menu or Group By.

```rule
id: legal-review-table.r.the-list-loads-as-the-intake-list-does
ears: ubiquitous
uses: [legal-request.r.the-intake-list-loads-in-three-reads, legal-template.r.the-list-loads-as-the-intake-list-does]
cases: [loads-in-pieces]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.a-long-list-scrolls-like-intake]
sources:
  - pm:request-2026-11-30-review-tables.md "The list behaves as the Intake list: how it loads and scrolls, what the page address keeps, when search runs, how sorting refreshes rows, and the loading and error states. The Intake PRD is the reference."
  - pm:request-2026-11-30-review-tables.md "No Columns menu and no Group By on the list."
```

```example
id: legal-review-table.x.a-long-list-scrolls-like-intake
rules: [legal-review-table.r.the-list-loads-as-the-intake-list-does]
case: loads-in-pieces
states: []
given:
  - Matt may see 180 tables
when: he scrolls to the end and reloads with the Active view in the address
then:
  - rows load and scroll as the Intake list's do
  - the reload keeps the Active view
proof: none
```

#### legal-review-table.r.empty-no-review-tables-yet · No tables at all
**While** the person may see no table at all, **the system shall** show "No review tables yet." with New Review Table.

```rule
id: legal-review-table.r.empty-no-review-tables-yet
ears: state
uses: [legal-review-table.c.may-see]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.a-new-lawyer]
sources:
  - pm:request-2026-11-30-review-tables.md "No review tables yet."
```

```example
id: legal-review-table.x.a-new-lawyer
rules: [legal-review-table.r.empty-no-review-tables-yet]
case: n/a: an always-true rule, not a case
states: []
given:
  - Anil is a Legal Junior who owns and is shared no table
when: he opens the list
then:
  - it reads "No review tables yet." with New Review Table
proof: none
```

#### legal-review-table.r.empty-nothing-under-a-status · A status view with nothing in it
**While** the picked status view on the Review Tables list is empty, **the system shall** say "Nothing under <Status>."

```rule
id: legal-review-table.r.empty-nothing-under-a-status
ears: state
uses: [legal-review-table.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.nothing-archived]
sources:
  - pm:request-2026-11-30-review-tables.md "Nothing under <Status>."
```

```example
id: legal-review-table.x.nothing-archived
rules: [legal-review-table.r.empty-nothing-under-a-status]
case: n/a: an always-true rule, not a case
states: []
given:
  - Roger, a Legal Admin, picks Archived and no table is archived
when: the list refreshes
then:
  - it reads "Nothing under Archived."
proof: none
```

#### legal-review-table.r.empty-no-review-tables-match-these-filters · Filters on, nothing matches
**While** filters are set and no table matches, **the system shall** show "No review tables match these filters", then "Take a filter off, or clear them all to see every table.", with Clear filters.

```rule
id: legal-review-table.r.empty-no-review-tables-match-these-filters
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.older-matches-nothing]
sources:
  - pm:request-2026-11-30-review-tables.md "No review tables match these filters"
  - pm:request-2026-11-30-review-tables.md "Take a filter off, or clear them all to see every table."
```

```example
id: legal-review-table.x.older-matches-nothing
rules: [legal-review-table.r.empty-no-review-tables-match-these-filters]
case: n/a: an always-true rule, not a case
states: []
given:
  - every table Matt may see was updated this month
when: he sets Last updated to Older
then:
  - the list reads "No review tables match these filters" with Clear filters
proof: none
```

#### legal-review-table.r.empty-nothing-matches-the-search · Search, nothing matches
**While** a search matches no table, **the system shall** show "Nothing matches “<text>”", then "Try another word, or clear the search."

```rule
id: legal-review-table.r.empty-nothing-matches-the-search
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.kestrel-matches-nothing]
sources:
  - pm:request-2026-11-30-review-tables.md "Nothing matches “<text>”"
  - pm:request-2026-11-30-review-tables.md "Try another word, or clear the search."
```

```example
id: legal-review-table.x.kestrel-matches-nothing
rules: [legal-review-table.r.empty-nothing-matches-the-search]
case: n/a: an always-true rule, not a case
states: []
given:
  - no table name or owner holds "kestrel"
when: Matt searches "kestrel"
then:
  - the list reads "Nothing matches “kestrel”" and "Try another word, or clear the search."
proof: none
```

### The table screen

#### legal-review-table.r.a-new-table-opens-beside-the-chat · A new table opens beside the chat
**When** Clavia makes a table, **the system shall** open it beside the chat and leave the navigation as it is.

```rule
id: legal-review-table.r.a-new-table-opens-beside-the-chat
ears: event
uses: [legal-review-chat.open-a-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.opens-right-of-the-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "The table opens **beside the chat**; the navigation stays as it is."
```

```example
id: legal-review-table.x.opens-right-of-the-chat
rules: [legal-review-table.r.a-new-table-opens-beside-the-chat]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt sends three NDAs on Home
when: Clavia makes the table
then:
  - the table opens on the right, the chat on the left
  - the navigation stays as he left it
proof: none
```

#### legal-review-table.r.the-chat-shows-the-table-card · The chat shows the table card
**When** a table is made in a chat, **the system shall** show its card in the chat, "<table name> · Review table · N documents · N columns", with " · reading" while it is read, and **when** the card is clicked, **the system shall** open the table beside the chat (kind.chat-artifact.review-table).

```rule
id: legal-review-table.r.the-chat-shows-the-table-card
ears: event
uses: [kind.chat-artifact.review-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-card-reads-reading]
sources:
  - pm:request-2026-11-30-review-tables.md "The chat shows the table card:"
  - pm:request-2026-11-30-review-tables.md "clicking it opens the table beside the chat."
```

```example
id: legal-review-table.x.the-card-reads-reading
rules: [legal-review-table.r.the-chat-shows-the-table-card]
case: n/a: an always-true rule, not a case
states: []
given:
  - Clavia made "NDA review" with 3 documents and 2 columns, still reading
when: Matt looks at the chat
then:
  - the card reads "NDA review · Review table · 3 documents · 2 columns · reading"
  - clicking it opens the table beside the chat
proof: none
```

#### legal-review-table.r.the-person-who-asked-owns-it · The person who asked owns the table
**When** Clavia makes a table, **the system shall** make the person who asked its owner.

```rule
id: legal-review-table.r.the-person-who-asked-owns-it
ears: event
uses: [legal-review-table.f.owner]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.matt-owns-it]
sources:
  - pm:request-2026-11-30-review-tables.md "The person who asked owns it."
```

```example
id: legal-review-table.x.matt-owns-it
rules: [legal-review-table.r.the-person-who-asked-owns-it]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt asks Clavia, in a chat Grace shares, to put three NDAs in a table
when: Clavia makes it
then:
  - Matt is its owner
  - Grace is not
proof: none
```

#### legal-review-table.r.header-section-top-toolbar-section-grid · Header, toolbar, grid and footer, from the top
**The system shall** lay out the table screen as the header on top, then the toolbar, then the grid of rows and columns, with the footer under it (its progress, counts and count filters: legal-review-view).

```rule
id: legal-review-table.r.header-section-top-toolbar-section-grid
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-order-on-screen]
sources:
  - pm:request-2026-11-30-review-tables.md "**Header** (section 11) on top, then the **toolbar** (section 12), then the **grid** (rows and columns), with the **progress line** under it (section 23)."
  - pm:request-2026-12-02-review-tables-new-design.md "**The table's footer** shows:"
```

```example
id: legal-review-table.x.the-order-on-screen
rules: [legal-review-table.r.header-section-top-toolbar-section-grid]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt opens a table
when: he looks down the screen
then:
  - he sees the header, then the toolbar, then the grid, then the footer
proof: none
```

#### legal-review-table.r.cell-card-opens-over-grid-section · The card opens over the grid; the panel opens in its place
**The system shall** open a cell's card over the grid, and the Comments and History panel at the right of the table in place of the card.

```rule
id: legal-review-table.r.cell-card-opens-over-grid-section
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.panel-in-place-of-the-card]
sources:
  - pm:request-2026-11-30-review-tables.md "The **cell card** opens over the grid (section 18). The **Comments and History panel** opens at the right of the table, in place of the card (section 20)."
```

```example
id: legal-review-table.x.panel-in-place-of-the-card
rules: [legal-review-table.r.cell-card-opens-over-grid-section]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt has a cell's card open
when: he opens its comments in the panel
then:
  - the panel opens at the right of the table and the card closes
proof: none
```

#### legal-review-table.r.document-view-takes-table-place-chat · The document view takes the table's place
**The system shall** show the document view in the table's place, with the chat still beside it.

```rule
id: legal-review-table.r.document-view-takes-table-place-chat
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-chat-stays]
sources:
  - pm:request-2026-11-30-review-tables.md "The **document view** takes the table's place, with the chat still beside it (section 21)."
```

```example
id: legal-review-table.x.the-chat-stays
rules: [legal-review-table.r.document-view-takes-table-place-chat]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt has the table beside its chat
when: he clicks a row's name
then:
  - the document view replaces the table
  - the chat stays on the left
proof: none
```

#### legal-review-table.r.the-divider-width-is-kept-for-the-person · The divider moves and its width is kept for the person
**The system shall** let the divider between the chat and the table be dragged, or moved with ← and → when it has focus, and shall keep the width for the person (canvas.set-width).

```rule
id: legal-review-table.r.the-divider-width-is-kept-for-the-person
ears: ubiquitous
uses: [canvas.set-width]
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.arrow-keys-move-it]
sources:
  - pm:request-2026-11-30-review-tables.md "The divider between the chat and the table can be dragged, or moved with ← and → when it has focus. The width is kept for the person."
```

```example
id: legal-review-table.x.arrow-keys-move-it
rules: [legal-review-table.r.the-divider-width-is-kept-for-the-person]
case: keyboard
states: []
given:
  - Matt tabs to the divider
when: he presses → four times and later opens another table
then:
  - the table gets narrower with each press
  - the next table opens at the same width for him
proof: none
```

#### legal-review-table.r.full-screen-folds-chat-narrow-rail · Full screen folds the chat into its rail
**When** Full screen is pressed, **the system shall** fold the chat into its narrow rail and give the table the room, leaving the navigation untouched; **when** Exit full screen or Escape is pressed, **the system shall** bring the chat back.

```rule
id: legal-review-table.r.full-screen-folds-chat-narrow-rail
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.escape-brings-the-chat-back]
sources:
  - pm:request-2026-11-30-review-tables.md "**Full screen** folds the chat into its narrow rail and gives the table the room; the navigation is not touched. **Exit full screen** or Escape brings the chat back."
  - pm:request-2026-12-02-review-tables-new-design.md "Full screen and × Close table;"
```

```example
id: legal-review-table.x.escape-brings-the-chat-back
rules: [legal-review-table.r.full-screen-folds-chat-narrow-rail]
case: keyboard
states: []
given:
  - Matt is in full screen with nothing else open
when: he presses Escape
then:
  - the chat comes back beside the table
  - the navigation never moved
proof: none
```

#### legal-review-table.r.close-table-hides-table-chat-takes · × Close table hides the table
**When** × Close table is pressed, **the system shall** hide the table and give the chat the full width, the table staying on the list and in the chat; for View, who has no chat, it goes back to the list.

```rule
id: legal-review-table.r.close-table-hides-table-chat-takes
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.the-card-stays-in-the-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "**× Close table** hides the table, and the chat takes the full width. The table stays on the list and in the chat (10.5)."
  - pm:request-2026-11-30-review-tables.md "10.3. View, who has no chat, goes back to the list"
  - pm:request-2026-12-02-review-tables-new-design.md "Full screen and × Close table;"
```

```example
id: legal-review-table.x.the-card-stays-in-the-chat
rules: [legal-review-table.r.close-table-hides-table-chat-takes]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt has a table beside its chat
when: he presses × Close table
then:
  - the chat takes the full width
  - the table card is still in the chat and the table still on the list
proof: none
```

#### legal-review-table.r.escape-closes-the-topmost-first · Escape closes the topmost thing first
**When** Escape is pressed on the table screen, **the system shall** close the topmost thing first, in this order: a menu › a dialog › an answer being edited › the document view › the cell card › the Comments and History panel › full screen › the selection.

```rule
id: legal-review-table.r.escape-closes-the-topmost-first
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.card-then-selection]
sources:
  - pm:request-2026-11-30-review-tables.md "**Escape** closes the topmost thing first, in this order: a menu › a dialog › an answer being edited › the document view › the cell card › the Comments and History panel › full screen › the selection."
```

```example
id: legal-review-table.x.card-then-selection
rules: [legal-review-table.r.escape-closes-the-topmost-first]
case: keyboard
states: []
given:
  - Matt has two rows ticked and a cell's card open
when: he presses Escape twice
then:
  - the first press closes the card
  - the second clears the selection
proof: none
```

#### legal-review-table.r.the-keys · The keys of the table screen
**The system shall** move through menus with ↑ and ↓ and pick with Enter; move through the grid with the arrows and open with Enter or Space or a double-click; and move dividers with ← and →.

```rule
id: legal-review-table.r.the-keys
ears: ubiquitous
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.enter-in-a-menu]
sources:
  - pm:request-2026-11-30-review-tables.md "Menus: ↑ and ↓ move, Enter picks. The grid: arrows, Enter or Space, double-click (17.2). Dividers: ← and →."
```

```example
id: legal-review-table.x.enter-in-a-menu
rules: [legal-review-table.r.the-keys]
case: keyboard
states: []
given:
  - Matt has a column menu open
when: he presses ↓ twice and Enter
then:
  - the third item is picked
proof: none
```

#### legal-review-table.r.changes-by-others-show-live · Changes by others show live
**When** someone else changes a table that is open (answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing), **the system shall** show the change without a reload.

```rule
id: legal-review-table.r.changes-by-others-show-live
ears: event
uses: []
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.a-column-appears]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
  - pm:request-2026-11-30-review-tables.md "E11 Live updates without reload."
```

```example
id: legal-review-table.x.a-column-appears
rules: [legal-review-table.r.changes-by-others-show-live]
case: changed-while-open
states: []
given:
  - Grace and Nina both have a table open
when: Grace adds a column
then:
  - Nina sees the new column appear without reloading
proof: none
```

#### legal-review-table.r.losing-access-closes-the-table-with-its-message · Losing access closes the table with its message
**When** a person loses access to a table they have open (removed, or the table archived or deleted), **the system shall** close it for them with the matching message: "This review table is archived.", "This review table was deleted." or "You don't have access to this review table. Ask its owner to share it."

```rule
id: legal-review-table.r.losing-access-closes-the-table-with-its-message
ears: event
uses: [legal-review-table.c.may-see]
cases: [changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.archived-under-grace]
sources:
  - pm:request-2026-11-30-review-tables.md "Losing access while a table is open (removed, or the table archived or deleted) closes it with the matching message (10.1)."
```

```example
id: legal-review-table.x.archived-under-grace
rules: [legal-review-table.r.losing-access-closes-the-table-with-its-message]
case: changed-while-open
states: []
given:
  - Grace has Edit and has the table open
when: Matt archives it
then:
  - the table closes for Grace
  - her place in its chat says "This review table is archived."
proof: none
```

#### legal-review-table.r.the-role-check-says-review-tables · The role check says Review Tables, not the Repository
**While** the Review Tables page is checking whether the signed-in person is on the Legal side, **the system shall** say "Opening Review Tables…"; **when** that check cannot be read, **the system shall** say "Review Tables could not be opened" with a Try again line, naming Review Tables as the Repository's own gate names the Repository, so the shared Legal-only gate takes the page's own name and the Repository keeps "Opening the Repository…" and "The Repository could not be opened" (LB-2006).

```rule
id: legal-review-table.r.the-role-check-says-review-tables
ears: state
uses: [legal-review-table.c.may-see]
cases: []
states: []
status: unknown
decision: none
questions: [q.legal-review-table-the-role-check-says-review-tables]
examples: [legal-review-table.x.the-role-check-on-review-tables]
proofs: []
sources:
  - fe:clavia/repository/LegalOnly.tsx "Opening the Repository…"
  - fe:clavia/repository/LegalOnly.tsx "The Repository could not be opened"
```

```example
id: legal-review-table.x.the-role-check-on-review-tables
rules: [legal-review-table.r.the-role-check-says-review-tables]
case: n/a: an always-true rule, not a case
states: []
given:
  - Matt Rivera, a Legal Senior, opens the Review Tables address
when: the page is checking his Legal role, and then the check cannot be read
then:
  - the page says "Opening Review Tables…" while it checks
  - when the check fails it says "Review Tables could not be opened" with a Try again line
  - the Repository's own page still says "Opening the Repository…"
proof: none
```

### Messages

#### legal-review-table.r.messages-appear-as-in-intake · Messages appear as in Intake
**The system shall** show every message of Review tables the same way as in Intake, with the same component, position and timing (conv.messages.r.every-message-uses-the-one-message-area).

```rule
id: legal-review-table.r.messages-appear-as-in-intake
ears: ubiquitous
uses: [conv.messages.r.every-message-uses-the-one-message-area]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.renamed-where-intake-shows]
sources:
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing)."
```

```example
id: legal-review-table.x.renamed-where-intake-shows
rules: [legal-review-table.r.messages-appear-as-in-intake]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace renames a table
when: the rename is saved
then:
  - "Renamed" shows where and for as long as an Intake message does
proof: none
```

#### legal-review-table.r.undo-stays-10-seconds · A message with Undo stays 10 seconds
**The system shall** keep a message with Undo for 10 seconds (legal-template.r.undo-messages-stay-ten-seconds), and its Undo is a second call to the same action that puts back what it took (legal-template.r.what-undo-takes-back).

```rule
id: legal-review-table.r.undo-stays-10-seconds
ears: ubiquitous
uses: [legal-template.r.undo-messages-stay-ten-seconds, legal-template.r.what-undo-takes-back]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.archived-undo]
sources:
  - pm:request-2026-11-30-review-tables.md "Messages with Undo stay 10 seconds"
  - pm:request-2026-12-02-review-tables-new-design.md "happen at once, with an Undo message that stays 10 seconds. They no longer ask first."
```

```example
id: legal-review-table.x.archived-undo
rules: [legal-review-table.r.undo-stays-10-seconds]
case: time
states: []
given:
  - Matt archives a table and "Supplier renewals is archived." shows with Undo
when: he presses Undo after 6 seconds
then:
  - the table is Active again
  - had he waited 10 seconds the message would have gone
proof: none
```

#### legal-review-table.r.a-short-confirmation-has-no-full-stop · A confirmation of three words or fewer has no full stop
**The system shall** end a confirmation of three words or fewer without a full stop.

```rule
id: legal-review-table.r.a-short-confirmation-has-no-full-stop
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.x.renamed-no-stop]
sources:
  - pm:request-2026-11-30-review-tables.md "a confirmation of three words or fewer has no full stop."
```

```example
id: legal-review-table.x.renamed-no-stop
rules: [legal-review-table.r.a-short-confirmation-has-no-full-stop]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace renames a table
when: the message shows
then:
  - it reads "Renamed", with no full stop
proof: none
```

## 10. Actions
Each action below comes from the request, and none is built yet (`ours: no-code-yet`). The list's views, filters,
search and sort, and opening and closing the table, write nothing: their rules are above, and a
person's own sort, filters, hidden columns, wrap and widths in a table are legal-review-view's.

| verb | action | source |
|---|---|---|
| create | legal-review-table.start-from-sent-documents | pm:request-2026-11-30-review-tables.md "**With documents:** Clavia makes the table, names it (B2.8) and opens it beside the chat" |
| create | legal-review-table.start-from-found-documents | pm:request-2026-11-30-review-tables.md "**With words only:** Clavia finds the documents first, in the Repository, and asks before making the table (B2.3)." |
| create | legal-review-table.start-from-a-question | pm:request-2026-12-02-review-tables-new-design.md "New review table › Start in chat opens a page:" |
| create | legal-review-table.start-from-a-template | pm:request-2026-11-30-review-tables.md "**At the start:** each chosen template becomes a chip on the Create page (9.1); Send makes the table with their columns." |
| update | legal-review-table.rename | pm:request-2026-11-30-review-tables.md "From the pencil beside the table's name, or the chat. Owner, Edit, Legal Admin." |
| update | legal-review-table.share | pm:request-2026-11-30-review-tables.md "**Done** saves the people, roles and General access." |
| delete | legal-review-table.delete | pm:request-2026-11-30-review-tables.md "From the list's row ⋯, Active or Archived. Owner and Legal Admins only." |
| archive | legal-review-table.archive | pm:request-2026-11-30-review-tables.md "From the list's row ⋯. Owner and Legal Admins only. No dialog:" |
| restore | legal-review-table.restore | pm:request-2026-11-30-review-tables.md "From the list's row ⋯, or the archived note's **Restore** in the table. Owner and Legal Admins only." |
| move | n/a: a table belongs to no folder or parent, so there is nowhere to move it; the chat it lives beside never changes (legal-review-table.f.chat) | pm:request-2026-11-30-review-tables.md "Lives beside **one chat**, the table's chat, shared by the people on the table (B5). A chat can hold several tables (10.5)." |
| copy | legal-review-table.duplicate | pm:request-2026-11-30-review-tables.md "From the list's row ⋯. Owner, Edit, Legal Admin. Makes a new Active table with the same documents, columns and instructions, **read again from the start**." |
| merge | n/a: tables are never merged; a row is never joined with another either | pm:request-2026-11-30-review-tables.md "A file is never split into several rows, and several files are never joined into one row in this version (31)." |
| tell new people | legal-review-table.tell-new-people | pm:request-2026-11-30-review-tables.md "**Only people newly added** are told: in the app and by email," |
| export | legal-review-table.export | pm:request-2026-11-30-review-tables.md "**Excel**, **CSV**, **PDF report**." |
| email an export | legal-review-table.email-export | pm:request-2026-11-30-review-tables.md "We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working." |
| search the Repository from words | legal-review-table.search-for-documents | pm:request-2026-11-30-review-tables.md "**With words only:** Clavia finds the documents first, in the Repository, and asks before making the table (B2.3)." |

## 11. History rule
A table keeps no history of its own: the request names no History for the table, its name, its
sharing or its status. The History an answer keeps (every reading, change and review act, and an
assignment of its row) is legal-review-answer's (legal-review-answer.history.*).

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-table.history.none | n/a: no action of this thing writes a history row about the table itself | none: no history, audit, activity or log row is written about the table, its name, its people or its status; an answer's History is written by the actions on legal-review-answer and legal-review-row | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | pm:request-2026-11-30-review-tables.md "An answer keeps a **History** of every reading, change and review act, with Restore (20.3)." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-table.keep.until-deleted | A table is kept until its owner or a Legal Admin deletes it (legal-review-table.delete): nothing sweeps one away on a timer, and Archive keeps it whole, with its answers, comments, history and sharing (legal-review-table.archive.r.keeps-answers-comments-history-sharing). Its personal fields are its owner and its people; a delete erases them with the table. Everything else that is its own (readings, views, watched folders, instructions and its own copies of files added from a computer, SharePoint or Google Drive) goes with it at once and for good (legal-review-table.delete.r.what-else-goes-with-the-table); its chats stay in History with the table replaced by "This review table was deleted.", and the documents stay where they came from. A person who leaves the company stays named as owner by id only, and Legal Admins still do all an owner may | n/a: no duty on the goals page names a review table | pm:request-2026-11-30-review-tables.md "keeps its answers, comments, history and sharing." · pm:request-2026-11-30-review-tables.md "This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from." |

## 13. Conflicts
None: no two sources disagree on a table. The request's decisions log is older than its description
and the description wins where they differ ("the description is the later word and wins"): the log's
B6 list columns (Columns, Verified) and longer row menu are replaced by the description's five columns
and row menu, which this page follows. Where the prototype differs, the request wins
(legal-review-table.r.the-request-wins-over-the-prototype). No code does Review tables, so there is
nothing to disagree with.

## 14. Open questions

```question
id: q.legal-review-table-store
blocks: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.templates-used, legal-review-table.f.created-on, legal-review-table.f.last-updated]
ask: How are review tables, their rows, columns and answers stored?
options: [one object each for the table, the row, the column and the answer, as the book's legal_* layer, with instructions, templates, watched folders, views and readings their own objects | one object for the table holding its rows, columns and answers as JSON | the table and its rows as objects, with columns and answers as JSON on the table]
recommended: one object each for the table, the row, the column and the answer, as the book's legal_* layer, with instructions, templates, watched folders, views and readings their own objects
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-12-03, for the PM team in chat - pm:answers.md "one object each for the table, the row, the column and the answer, as the book's legal_* layer, with instructions, templates, watched folders, views and readings their own objects". Carried by dec.2026-12-03.review-tables-are-stored-as-their-own-objects
```

```question
id: q.legal-review-table-the-chat-is-deleted
blocks: [legal-review-table.l.chat, chat-thread.remove~legal-review-chat.l.chat-thread]
ask: A review table's chat is deleted from History while the table lives. What happens to the table?
options: [the table keeps working; Edit with Chat starts a new chat for it, which becomes its chat | the table is deleted with its chat | the chat cannot be deleted while it holds a table]
recommended: the table keeps working; Edit with Chat starts a new chat for it, which becomes its chat
default_if_no_answer: the table keeps working; Edit with Chat starts a new chat for it, which becomes its chat
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Table keeps working (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the table keeps working, and Edit with Chat starts a new chat for it, which becomes its chat, carried into legal-review-table.r.a-deleted-chat-leaves-the-table-working
```

```question
id: q.legal-review-table-duplicate-keeps-templates-used
blocks: [legal-review-table.l.templates-used, legal-review-table.f.templates-used, legal-review-column.l.from-template]
ask: Duplicate copies a table's documents, columns and instructions. Does the copy also keep which templates its columns came from, so Add template shows them as Added?
options: [yes: the copy keeps the templates used, and each copied column keeps its template | no: the copy starts with no templates used, so the same template can be added again]
recommended: yes: the copy keeps the templates used, and each copied column keeps its template
default_if_no_answer: yes: the copy keeps the templates used, and each copied column keeps its template
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, remember (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the copy keeps the templates used, and each copied column keeps its template, carried into legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders
```

```question
id: q.legal-review-table-duplicate-an-archived-table
blocks: [legal-review-table.c.may-rename-duplicate-and-save]
ask: Is Duplicate offered on an archived table's row menu (for its owner and Legal Admins, the only ones who see it)?
options: [yes: the copy is a new Active table and the archived one does not change | no: restore it first]
recommended: yes: the copy is a new Active table and the archived one does not change
default_if_no_answer: yes: the copy is a new Active table and the archived one does not change
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "No, restore first": Hitansh Chandra, 2026-11-30, answering this question in chat; the second option: no, restore it first, carried into legal-review-table.duplicate.r.an-archived-table-is-restored-first (new), legal-review-table.duplicate.r.list-row-owner-edit-legal-admin, legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.duplicate.k.archived
```

```question
id: q.legal-review-table-changed-mark-on-the-list
blocks: [legal-review-table.r.the-changed-mark-on-the-list, legal-review-watched-folder.notice-changes.t.m-changed]
ask: Sync replaces the watched-folder bar, and the list keeps the N new mark beside a table's name. Does the list still show an N changed mark for changed files in the folders, as it did before?
options: [no: the list shows N new only, as the request names; changed files are read again by Sync and need no mark (recommended) | yes: N new and N changed, as before, only the parts that are not zero]
recommended: no: the list shows N new only, as the request names; changed files are read again by Sync and need no mark
default_if_no_answer: no: the list shows N new only, as the request names; changed files are read again by Sync and need no mark
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "q.legal-review-table-changed-mark-on-the-list: N new only.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-table.r.the-changed-mark-on-the-list, legal-review-watched-folder.notice-changes.t.m-changed and legal-review-chat.open-a-table.r.a-new-mark-opens-the-table-at-sync
```

```question
id: q.legal-review-table-sources-kept
blocks: [legal-review-table.f.sources]
ask: The list's Source column lists every way a table's documents came in, in the order first used. The rows do not record when they were added (dec.2026-11-30.who-added-a-row-is-not-recorded), so the order needs a list kept on the table. Is that list stored, and does a way stay listed once every row it brought in is removed?
options: [stored on the table: a way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed; a duplicate copies it (recommended) | stored on the table, and a way leaves the list when its last row is removed | not stored: worked out from the rows there now, in a fixed order, Uploaded first]
recommended: stored on the table: a way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed; a duplicate copies it
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "stored on the table. A way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed. A duplicate copies the list.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, a one-way door decided as dec.2026-12-02.the-ways-in-are-kept-on-the-table, carried into legal-review-table.f.sources and legal-review-table.r.the-source-column-lists-every-way
```

```question
id: q.legal-review-table-the-role-check-says-review-tables
blocks: [legal-review-table.r.the-role-check-says-review-tables]
ask: What should the Review Tables page say while it checks a person's Legal role, and when that check fails? The shared Legal-only gate says "Opening the Repository…" while it waits and "The Repository could not be opened" when it fails, on every Legal page it guards.
options: [say it as the Repository does, naming Review Tables: "Opening Review Tables…" and "Review Tables could not be opened" (recommended) | one plain line for every Legal-only page, such as "Opening…" and "This page could not be opened" | keep the Repository words as they are]
recommended: say it as the Repository does, naming Review Tables: "Opening Review Tables…" and "Review Tables could not be opened"
default_if_no_answer: say it as the Repository does, naming Review Tables: "Opening Review Tables…" and "Review Tables could not be opened"
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

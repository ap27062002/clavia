---
id: book.answer-legal-review-table-archive
kind: generated
title: What happens when someone does this: Archive a review table
status: generated
---

# What happens when: Archive a review table

Action `legal-review-table.archive`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/archive.md](../part-10-review-tables/legal-review-table/archive.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Archive" on Review Tables list (ours: the row ⋯ menu, after the divider, on an Active table); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)).
- **Where the code starts it:** `screen.review-tables-list.row-archive`.
- **Its own rules:** 12 (12 decided).
- **Linked things it reaches:** 17 rows. **People part way through:** 1 rows.
- **At a glance:** canvas.l.review-table → keep; legal-review-chat.l.open-table → keep; legal-review-column.l.table → keep; legal-review-instruction.l.table → keep; legal-review-reading.l.table → unknown; legal-review-row.l.table → keep; legal-review-table.l.people → keep; legal-review-view.l.table → keep; legal-review-watched-folder.l.table → keep; canvas.l.review-table → keep; legal-review-chat.l.open-table → keep; legal-review-column.l.table → keep; legal-review-instruction.l.table → keep; legal-review-reading.l.table → unknown; legal-review-row.l.table → keep; legal-review-view.l.table → keep; legal-review-watched-folder.l.table → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Archive is picked from a table's row ⋯ on the Review Tables list, by its owner or a Legal Admin. There is no
dialog: the table is Archived at once and "<name> is archived." shows with Undo. An archived table is
kept whole, with its answers, comments, history and sharing, but is read only, even for the owner and
Legal Admins, and only they see it (as Archived on their list) and open it. Everyone else loses it from
their list; their link and their place in its chat say "This review table is archived.". Its folders are
no longer watched. The owner and Legal Admins can still export it, and Restore brings it back
(legal-review-table.restore). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/archive.md](../part-10-review-tables/legal-review-table/archive.md))

## 2. Rules it follows

#### legal-review-table.archive.r.owner-and-legal-admins-only · Only the owner or a Legal Admin archives
**The system shall** offer Archive in the row ⋯ of an Active table only to its owner and Legal Admins, as an item of its own apart from Delete, and accept an archive only from them; an Edit, Review or View person never sees it.
- Status: decided.
- Uses the test [legal-review-table.c.may-archive-and-delete](../part-10-review-tables/legal-review-table/00-about.md) (may archive, restore and delete): the person is the owner or a Legal Admin (legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin), in either status. Never Edit, Review or View
- Example legal-review-table.archive.x.grace-has-no-archive: Given Grace has Edit on Matt's "Old NDAs". When Grace opens its row ⋯. Then Open, Edit with Chat and Duplicate show; Archive and Delete do not; an archive call sent for Grace straight to the server is refused, and "Old NDAs" stays Active.
- Example legal-review-table.archive.x.matt-archives-old-ndas: Given Matt owns "Old NDAs", Active, shared with Grace (Edit). When Matt picks Archive in its row ⋯. Then no dialog shows; "Old NDAs is archived." shows with Undo; Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works; read back: Matt reloads the list on All status; "Old NDAs" reads Archived.

#### legal-review-table.archive.r.list-row-owner-legal-admins-only · Archive acts at once, with Undo and no dialog
**When** the owner or a Legal Admin picks Archive in an Active table's row ⋯, **the system shall** set the table Archived at once, with no dialog, and show legal-review-table.archive.t.archived with Undo for 10 seconds; Undo makes it Active again as Restore does (legal-review-table.restore).
- Status: decided.
- Example legal-review-table.archive.x.matt-archives-old-ndas: Given Matt owns "Old NDAs", Active, shared with Grace (Edit). When Matt picks Archive in its row ⋯. Then no dialog shows; "Old NDAs is archived." shows with Undo; Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works; read back: Matt reloads the list on All status; "Old NDAs" reads Archived.
- Example legal-review-table.archive.x.archive-then-undo: Given Matt archives "Old NDAs". When he presses Undo within 10 seconds. Then "Old NDAs" is Active again, and Grace has it on her list again with Edit; read back: Grace reloads her list; "Old NDAs" reads Active.

#### legal-review-table.archive.r.archived-table · An archived table shows the archived note
**While** a table is Archived, **the system shall** show its Status as Archived on the list and, in the table, the archived note "Archived · read only" with Restore, to the owner and Legal Admins.
- Status: decided.
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-table.archive.x.matt-archives-old-ndas: Given Matt owns "Old NDAs", Active, shared with Grace (Edit). When Matt picks Archive in its row ⋯. Then no dialog shows; "Old NDAs is archived." shows with Undo; Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works; read back: Matt reloads the list on All status; "Old NDAs" reads Archived.

#### legal-review-table.archive.r.read-only-owner-legal-admins-only · Read only for the owner and Legal Admins, and seen by them alone
**While** a table is Archived, **the system shall** let only its owner and Legal Admins see it, as Archived on their list, and open it, and shall show it to them read only, with no control that changes it but Restore and Delete (legal-review-table.delete); Export stays, as it changes nothing.
- Status: decided.
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-table.archive.x.matt-archives-old-ndas: Given Matt owns "Old NDAs", Active, shared with Grace (Edit). When Matt picks Archive in its row ⋯. Then no dialog shows; "Old NDAs is archived." shows with Undo; Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works; read back: Matt reloads the list on All status; "Old NDAs" reads Archived.
- Example legal-review-table.archive.x.grace-loses-it: Given "Old NDAs" is shared with Grace (Edit) and General access is Everyone in Legal; Lena is a Legal Junior with no role on it. When Matt archives it. Then "Old NDAs" leaves Grace's list and Lena's list at once; Grace opens a link to it: "This review table is archived." shows in its place; in its chat the table's place says the same, and asking about it gets no answer from it; read back: Grace reloads Review Tables on All status; "Old NDAs" is not listed.

#### legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it · Nothing changes an archived table until it is restored
**If** any change reaches an Archived table (an answer, a column, a document, a comment, an assignment, sharing, a rename or an instruction), **then the system shall** refuse it and change nothing, for the owner and Legal Admins too, until the table is restored (legal-review-table.restore).
- Status: decided.
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-table.archive.x.no-change-while-archived: Given "Old NDAs" is Archived; Matt, its owner, opens its chat. When Matt asks "rename this table to NDA archive", the ask of legal-review-table.rename, and then "how many of these renew in 2027?". Then Clavia says "This table is archived. Restore it to change it." and the name stays; the second question is answered from the table's answers; a column-add call sent straight to the server for the archived table is refused; read back: Matt reopens the chat from History; the table is still "Old NDAs", with the chat's messages kept.
- Example legal-review-table.archive.x.matt-archives-old-ndas: Given Matt owns "Old NDAs", Active, shared with Grace (Edit). When Matt picks Archive in its row ⋯. Then no dialog shows; "Old NDAs is archived." shows with Undo; Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works; read back: Matt reloads the list on All status; "Old NDAs" reads Archived.

#### legal-review-table.archive.r.leaves-everyone-elses-list · Everyone else loses it from their list at once
**When** a table is archived, **the system shall** take it off the list of every Edit, Review and View person and of every Legal person who reached it through General access, at once.
- Status: decided.
- Example legal-review-table.archive.x.grace-loses-it: Given "Old NDAs" is shared with Grace (Edit) and General access is Everyone in Legal; Lena is a Legal Junior with no role on it. When Matt archives it. Then "Old NDAs" leaves Grace's list and Lena's list at once; Grace opens a link to it: "This review table is archived." shows in its place; in its chat the table's place says the same, and asking about it gets no answer from it; read back: Grace reloads Review Tables on All status; "Old NDAs" is not listed.

#### legal-review-table.archive.r.leaves-everyone-else-list-link-place · Their link and their place in the chat say it is archived
**When** a person other than the owner or a Legal Admin opens an Archived table's link, or reaches its place in its chat, **the system shall** show "This review table is archived." in place of the table, and let them ask nothing about it.
- Status: decided.
- Example legal-review-table.archive.x.grace-loses-it: Given "Old NDAs" is shared with Grace (Edit) and General access is Everyone in Legal; Lena is a Legal Junior with no role on it. When Matt archives it. Then "Old NDAs" leaves Grace's list and Lena's list at once; Grace opens a link to it: "This review table is archived." shows in its place; in its chat the table's place says the same, and asking about it gets no answer from it; read back: Grace reloads Review Tables on All status; "Old NDAs" is not listed.

#### legal-review-table.archive.r.stops-watching-folders · Archiving pauses every watched folder
**When** a table is archived, **the system shall** pause each SharePoint or Google Drive folder it watches (legal-review-watched-folder.f.watching set false), so nothing new is counted until Restore (legal-review-watched-folder.r.archived-tables-stop-watching).
- Status: decided.
- Example legal-review-table.archive.x.folders-paused: Given "Supplier renewals" watches the Google Drive folder Renewals 2027. When Matt archives the table, and 2 new files then land in the folder. Then the folder is paused, and no "2 new" mark shows; read back: Matt reopens the archived table; no watched-folder bar shows.

#### legal-review-table.archive.r.can-still-exported-owner-legal-admins · The owner and Legal Admins can still export it
**While** a table is Archived, **the system shall** keep Export in the Share box for its owner and Legal Admins, exporting it as it stands (legal-review-table.export.r.archived-table-can-still-exported-owner).
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-table.archive.x.matt-archives-old-ndas: Given Matt owns "Old NDAs", Active, shared with Grace (Edit). When Matt picks Archive in its row ⋯. Then no dialog shows; "Old NDAs is archived." shows with Undo; Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works; read back: Matt reloads the list on All status; "Old NDAs" reads Archived.

#### legal-review-table.archive.r.keeps-answers-comments-history-sharing · Archive keeps everything in the table
**When** a table is archived, **the system shall** keep its rows, columns, answers with their review states, comments, history, instructions, people with their roles, General access and assignments exactly as they were, ready for Restore.
- Status: decided.
- Example legal-review-table.archive.x.omars-rows-kept: Given in "Supplier renewals", 10 rows are assigned to Omar (Review); he has verified 4 of them and left 2 comments. When Matt archives the table, then restores it a week later. Then while archived, Omar does not see the table; read back: after the restore, Omar's list has the table again; his 10 rows, 4 verifications and 2 comments are as he left them.

#### legal-review-table.archive.r.chat-stays-asked-change-anything-clavia · The chat stays; Clavia answers but changes nothing
**While** a table is Archived, **the system shall** keep its chat, have Clavia answer the owner's and Legal Admins' questions about it, and answer any ask to change it with "This table is archived. Restore it to change it." (conv.review-table-chat.r.archived-owner-legal-admins-clavia-still).
- Status: decided.
- Example legal-review-table.archive.x.no-change-while-archived: Given "Old NDAs" is Archived; Matt, its owner, opens its chat. When Matt asks "rename this table to NDA archive", the ask of legal-review-table.rename, and then "how many of these renew in 2027?". Then Clavia says "This table is archived. Restore it to change it." and the name stays; the second question is answered from the table's answers; a column-add call sent straight to the server for the archived table is refused; read back: Matt reopens the chat from History; the table is still "Old NDAs", with the chat's messages kept.

#### legal-review-table.archive.r.only-an-active-table-is-archived · Only an Active table is archived
**If** an archive arrives for a table that is already Archived (two people archived it at once, or a list still showed it Active), **then the system shall** change nothing and show the table as it is now.
- Status: decided.
- Example legal-review-table.archive.x.two-archive-at-once: Given Matt owns "Old NDAs" and Roger is a Legal Admin; both have the list open. When both pick Archive at once. Then "Old NDAs" is Archived once; the second archive changes nothing; read back: Roger reloads the list; "Old NDAs" reads Archived.
- Example legal-review-table.archive.x.matt-archives-old-ndas: Given Matt owns "Old NDAs", Active, shared with Grace (Edit). When Matt picks Archive in its row ⋯. Then no dialog shows; "Old NDAs is archived." shows with Undo; Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works; read back: Matt reloads the list on All status; "Old NDAs" reads Archived.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.review-table** (canvas → legal-review-table): **keep**. A canvas that holds the table beside a chat keeps it; for everyone but the owner and Legal Admins its place reads "This review table is archived.".
  - Rule [legal-review-table.archive.r.leaves-everyone-else-list-link-place](../part-10-review-tables/legal-review-table/archive.md) · Their link and their place in the chat say it is archived (its words are above).
- **legal-review-chat.l.open-table** (legal-review-chat → legal-review-table): **keep**. A chat that has the table open beside it keeps it; for everyone but the owner and Legal Admins its place reads "This review table is archived.".
  - Rule [legal-review-table.archive.r.leaves-everyone-else-list-link-place](../part-10-review-tables/legal-review-table/archive.md) · Their link and their place in the chat say it is archived (its words are above).
- **legal-review-column.l.table** (legal-review-column → legal-review-table): **keep**. Every column stays, read only.
  - Rule [legal-review-table.archive.r.keeps-answers-comments-history-sharing](../part-10-review-tables/legal-review-table/archive.md) · Archive keeps everything in the table (its words are above).
- **legal-review-instruction.l.table** (legal-review-instruction → legal-review-table): **keep**. Every instruction stays, and none can be changed while the table is archived.
  - Rule [legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it](../part-10-review-tables/legal-review-table/archive.md) · Nothing changes an archived table until it is restored (its words are above).
- **legal-review-reading.l.table** (legal-review-reading → legal-review-table): **unknown**. Whether a reading running or waiting on the table stops, finishes or waits for Restore.
  - Not decided: [q.legal-review-reading-when-the-table-is-archived](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A table is archived while a reading of it runs or waits. What happens to the reading?
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. Every row stays, with its assignee, read only.
  - Rule [legal-review-table.archive.r.keeps-answers-comments-history-sharing](../part-10-review-tables/legal-review-table/archive.md) · Archive keeps everything in the table (its words are above).
- **legal-review-table.l.people** (legal-review-table → n/a: a platform user or a platform team of the tenant, neither a record of this app): **keep**. Everyone keeps their role on the table; while it is archived only the owner and Legal Admins use it, and Restore gives the rest back.
  - Rule [legal-review-table.archive.r.keeps-answers-comments-history-sharing](../part-10-review-tables/legal-review-table/archive.md) · Archive keeps everything in the table (its words are above).
- **legal-review-view.l.table** (legal-review-view → legal-review-table): **keep**. Each person's sort, filters, hidden columns, wrap and widths are kept for when the table is back.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) (decided): **The system shall** keep wrap, column widths (the Name column's too), hidden columns, sort and filters per person per table, and a change to any of them shall change only that person's view, never what anyone else sees.
- **legal-review-watched-folder.l.table** (legal-review-watched-folder → legal-review-table): **keep**. Each folder stays the table's, paused; Restore watches it again.
  - Rule [legal-review-table.archive.r.stops-watching-folders](../part-10-review-tables/legal-review-table/archive.md) · Archiving pauses every watched folder (its words are above).

### Things that point at this legal-review-table, when it is archived

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **canvas.l.review-table** (canvas stores it at `open.artifact.props.entityId`, while `open.artifact.type` is `ReviewTable`; it is the chat's open table, legal-review-chat.f.open-table (ours: not built)): **keep**. Home: [canvas.l.review-table](../part-1-chat/canvas/00-about.md).
  - Rule [legal-review-table.archive.r.leaves-everyone-else-list-link-place](../part-10-review-tables/legal-review-table/archive.md) · Their link and their place in the chat say it is archived (its words are above).
- **legal-review-chat.l.open-table** (legal-review-chat stores it at the canvas's memory (canvas.l.review-table)): **keep**. Home: [legal-review-chat.l.open-table](../part-10-review-tables/legal-review-chat/00-about.md).
  - Rule [legal-review-table.archive.r.leaves-everyone-else-list-link-place](../part-10-review-tables/legal-review-table/archive.md) · Their link and their place in the chat say it is archived (its words are above).
- **legal-review-column.l.table** (legal-review-column stores it at `tableId`): **keep**. Home: [legal-review-column.l.table](../part-10-review-tables/legal-review-column/00-about.md).
  - Rule [legal-review-table.archive.r.keeps-answers-comments-history-sharing](../part-10-review-tables/legal-review-table/archive.md) · Archive keeps everything in the table (its words are above).
- **legal-review-instruction.l.table** (legal-review-instruction stores it at planned table id on the instruction): **keep**. Home: [legal-review-instruction.l.table](../part-10-review-tables/legal-review-instruction/00-about.md).
  - Rule [legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it](../part-10-review-tables/legal-review-table/archive.md) · Nothing changes an archived table until it is restored (its words are above).
- **legal-review-reading.l.table** (legal-review-reading stores it at planned table id on the reading): **unknown**. Home: [legal-review-reading.l.table](../part-10-review-tables/legal-review-reading/00-about.md).
  - Not decided: [q.legal-review-reading-when-the-table-is-archived](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A table is archived while a reading of it runs or waits. What happens to the reading?
- **legal-review-row.l.table** (legal-review-row stores it at `tableId`): **keep**. Home: [legal-review-row.l.table](../part-10-review-tables/legal-review-row/00-about.md).
  - Rule [legal-review-table.archive.r.keeps-answers-comments-history-sharing](../part-10-review-tables/legal-review-table/archive.md) · Archive keeps everything in the table (its words are above).
- **legal-review-view.l.table** (legal-review-view stores it at `tableId`): **keep**. Home: [legal-review-view.l.table](../part-10-review-tables/legal-review-view/00-about.md).
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (its words are above).
- **legal-review-watched-folder.l.table** (legal-review-watched-folder stores it at `tableId`): **keep**. Home: [legal-review-watched-folder.l.table](../part-10-review-tables/legal-review-watched-folder/00-about.md).
  - Rule [legal-review-table.archive.r.stops-watching-folders](../part-10-review-tables/legal-review-table/archive.md) · Archiving pauses every watched folder (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A Review person keeps their rows and their work, but loses the table from their list until Restore; a table they had open closes with "This review table is archived.".
  - Rule [legal-review-table.archive.r.keeps-answers-comments-history-sharing](../part-10-review-tables/legal-review-table/archive.md) · Archive keeps everything in the table (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.review-table: Review table (kind.canvas.review-table).
- legal-review-table.l.people: Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner (kind.legal-review-share-role.edit), Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review), View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people (kind.legal-review-share-role.view).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-table-status-and-folders-apart](../part-10-review-tables/legal-review-table/archive.md). Open question: An archive or a restore saves the table's status, but pausing or restarting its watched folders fails. What is left?
- **changed-while-open**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **confirm-first**: [legal-review-table.archive.r.list-row-owner-legal-admins-only](../part-10-review-tables/legal-review-table/archive.md) · Archive acts at once, with Undo and no dialog (decided).
- **copy**: n/a, archiving copies nothing; the table keeps all it has.
- **deleted-link**: [legal-review-table.archive.r.only-an-active-table-is-archived](../part-10-review-tables/legal-review-table/archive.md) · Only an Active table is archived (decided).
- **empty-input**: n/a, Archive takes no input; it acts on the one table whose row ⋯ it is in.
- **locked**: [legal-review-table.archive.x.no-change-while-archived](../part-10-review-tables/legal-review-table/archive.md). Given "Old NDAs" is Archived; Matt, its owner, opens its chat. When Matt asks "rename this table to NDA archive", the ask of legal-review-table.rename, and then "how many of these renew in 2027?". Then Clavia says "This table is archived. Restore it to change it." and the name stays; the second question is answered from the table's answers; a column-add call sent straight to the server for the archived table is refused; read back: Matt reopens the chat from History; the table is still "Old NDAs", with the chat's messages kept.
- **outside**: n/a, archiving sends nothing out and tells nobody; watched folders are paused, which reads nothing more from SharePoint or Google Drive and changes nothing there.
- **part-done**: [q.legal-review-table-status-and-folders-apart](../part-10-review-tables/legal-review-table/archive.md). Open question: An archive or a restore saves the table's status, but pausing or restarting its watched folders fails. What is left?
- **read-cap**: n/a, it reads only the watched folders of the one table archived, one row per folder.
- **same-time**: [legal-review-table.archive.r.only-an-active-table-is-archived](../part-10-review-tables/legal-review-table/archive.md) · Only an Active table is archived (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: [legal-review-table.archive.x.archive-then-undo](../part-10-review-tables/legal-review-table/archive.md). Given Matt archives "Old NDAs". When he presses Undo within 10 seconds. Then "Old NDAs" is Active again, and Grace has it on her list again with Edit; read back: Grace reloads her list; "Old NDAs" reads Active.
- **who-may**: [legal-review-table.archive.r.owner-and-legal-admins-only](../part-10-review-tables/legal-review-table/archive.md) · Only the owner or a Legal Admin archives (decided).

## 8. Where the screen says something else

- screen.review-tables-list.row-archive shows: <name> is archived.. What really happens: the table is read only, seen by its owner and Legal Admins alone, and its folders are paused; Undo, for 10 seconds, makes it Active again (screen.review-toast.undo) (rule [legal-review-table.archive.r.list-row-owner-legal-admins-only](../part-10-review-tables/legal-review-table/archive.md)).
- screen.review-table.archived-note shows: Archived · read only. What really happens: the note over an archived table for its owner and Legal Admins: nothing in it can be changed until its Restore (screen.review-table.archived-restore) brings it back (rule [legal-review-table.archive.r.archived-table](../part-10-review-tables/legal-review-table/archive.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (decided).
- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-reading-when-the-table-is-archived](../part-10-review-tables/legal-review-reading/00-about.md) (two-way door, open): A table is archived while a reading of it runs or waits. What happens to the reading? If no answer: it stops, and what was read is kept, as a Stop; a waiting one never runs.
- [q.legal-review-table-status-and-folders-apart](../part-10-review-tables/legal-review-table/archive.md) (two-way door, open): An archive or a restore saves the table's status, but pausing or restarting its watched folders fails. What is left? If no answer: the status and the folders are saved together: if either fails, nothing changes and the person is told to try again.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

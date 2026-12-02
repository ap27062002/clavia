---
id: legal-review-table.archive
kind: action
thing: legal-review-table
verb: archive
title: Archive a review table
feature: feat.review-table-lifecycle.scope.archive
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-tables-list.row-archive]
started_by: []
touches: [legal-review-table.l.people, legal-review-row.l.table, legal-review-column.l.table, legal-review-watched-folder.l.table, legal-review-view.l.table, legal-review-instruction.l.table, legal-review-reading.l.table, legal-review-chat.l.open-table, canvas.l.review-table]
writes_fields: [legal-review-table.f.status, legal-review-watched-folder.f.watching]
writes_history: []
edits_kinds: []
reads: [legal-review-watched-folder]
ours: no-code-yet
status: draft
old_ids: []
---

# Archive a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-archive.md](../../answers/legal-review-table-archive.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Archive is picked from a table's row ⋯ on the Review Tables list, by its owner or a Legal Admin. There is no
dialog: the table is Archived at once and "<name> is archived." shows with Undo. An archived table is
kept whole, with its answers, comments, history and sharing, but is read only, even for the owner and
Legal Admins, and only they see it (as Archived on their list) and open it. Everyone else loses it from
their list; their link and their place in its chat say "This review table is archived.". Its folders are
no longer watched. The owner and Legal Admins can still export it, and Restore brings it back
(legal-review-table.restore). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.archive.r.owner-and-legal-admins-only · Only the owner or a Legal Admin archives
**The system shall** offer Archive in the row ⋯ of an Active table only to its owner and Legal Admins, as an item of its own apart from Delete, and accept an archive only from them; an Edit, Review or View person never sees it.

```rule
id: legal-review-table.archive.r.owner-and-legal-admins-only
ears: ubiquitous
uses: [legal-review-table.c.may-archive-and-delete, legal-review-table.f.owner, legal-review-table.f.people]
cases: [who-may]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.archive.x.grace-has-no-archive, legal-review-table.archive.x.matt-archives-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "B7 Archive and Delete separate; owner and Legal Admins only."
  - pm:request-2026-11-30-review-tables.md "**Archive** or **Restore** — owner, Legal Admin (28.3, 28.4)."
```

The server refuses an archive from anyone else (legal-review-table.r.the-server-checks-every-action).
Clavia never archives a table; asked to, it says where the control is
(conv.review-table-chat.r.share-change-roles-export-save-template).

#### legal-review-table.archive.r.list-row-owner-legal-admins-only · Archive acts at once, with Undo and no dialog
**When** the owner or a Legal Admin picks Archive in an Active table's row ⋯, **the system shall** set the table Archived at once, with no dialog, and show legal-review-table.archive.t.archived with Undo for 10 seconds; Undo makes it Active again as Restore does (legal-review-table.restore).

```rule
id: legal-review-table.archive.r.list-row-owner-legal-admins-only
ears: event
uses: [legal-review-table.f.status, legal-review-table.r.undo-stays-10-seconds, legal-review-table.restore]
cases: [confirm-first, time]
states: [legal-review-table.s.active, legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.matt-archives-old-ndas, legal-review-table.archive.x.archive-then-undo]
sources:
  - pm:request-2026-11-30-review-tables.md "From the list's row ⋯. Owner and Legal Admins only. No dialog:"
  - pm:request-2026-11-30-review-tables.md "with Undo."
  - pm:request-2026-12-02-review-tables-new-design.md "Archive and Restore are in the list's row ⋯ menu, for the owner and Legal Admins."
```

#### legal-review-table.archive.r.archived-table · An archived table shows the archived note
**While** a table is Archived, **the system shall** show its Status as Archived on the list and, in the table, the archived note "Archived · read only" with Restore, to the owner and Legal Admins.

```rule
id: legal-review-table.archive.r.archived-table
ears: state
uses: [legal-review-table.f.status, legal-review-table.c.is-read-only]
cases: []
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.matt-archives-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "An archived table:"
  - pm:request-2026-11-30-review-tables.md "Owner, Legal Admin, on an archived table"
```

#### legal-review-table.archive.r.read-only-owner-legal-admins-only · Read only for the owner and Legal Admins, and seen by them alone
**While** a table is Archived, **the system shall** let only its owner and Legal Admins see it, as Archived on their list, and open it, and shall show it to them read only, with no control that changes it but Restore and Delete (legal-review-table.delete); Export stays, as it changes nothing.

```rule
id: legal-review-table.archive.r.read-only-owner-legal-admins-only
ears: state
uses: [legal-review-table.c.is-read-only, legal-review-table.c.may-see, legal-review-table.f.status]
cases: [who-may]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.archive.x.matt-archives-old-ndas, legal-review-table.archive.x.grace-loses-it]
sources:
  - pm:request-2026-11-30-review-tables.md "is **read only** for the owner and Legal Admins, and **only they see and open it** (as Archived on their list);"
```

#### legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it · Nothing changes an archived table until it is restored
**If** any change reaches an Archived table (an answer, a column, a document, a comment, an assignment, sharing, a rename or an instruction), **then the system shall** refuse it and change nothing, for the owner and Legal Admins too, until the table is restored (legal-review-table.restore).

```rule
id: legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it
ears: unwanted
uses: [legal-review-table.c.is-read-only, legal-review-table.restore]
cases: [locked]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.no-change-while-archived, legal-review-table.archive.x.matt-archives-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "N8 Archived = read only, only the owner and Legal Admins open it and restore it (P6)."
  - pm:request-2026-11-30-review-tables.md "No — read only for them too"
  - pm:request-2026-12-02-review-tables-new-design.md "An archived table is read only."
```

#### legal-review-table.archive.r.leaves-everyone-elses-list · Everyone else loses it from their list at once
**When** a table is archived, **the system shall** take it off the list of every Edit, Review and View person and of every Legal person who reached it through General access, at once.

```rule
id: legal-review-table.archive.r.leaves-everyone-elses-list
ears: event
uses: [legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.r.who-sees-which-tables-on-the-list]
cases: []
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.grace-loses-it]
sources:
  - pm:request-2026-11-30-review-tables.md "Everyone else loses it from their list;"
```

#### legal-review-table.archive.r.leaves-everyone-else-list-link-place · Their link and their place in the chat say it is archived
**When** a person other than the owner or a Legal Admin opens an Archived table's link, or reaches its place in its chat, **the system shall** show "This review table is archived." in place of the table, and let them ask nothing about it.

```rule
id: legal-review-table.archive.r.leaves-everyone-else-list-link-place
ears: event
uses: [legal-review-chat.f.open-table, legal-review-chat.open-a-table.t.archived]
cases: [deleted-link]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.grace-loses-it]
sources:
  - pm:request-2026-11-30-review-tables.md "leaves everyone else's list; their link and their place in its chat say"
  - pm:request-2026-11-30-review-tables.md "Others see"
```

#### legal-review-table.archive.r.stops-watching-folders · Archiving pauses every watched folder
**When** a table is archived, **the system shall** pause each SharePoint, Google Drive, OneDrive or Dropbox folder it watches (legal-review-watched-folder.f.watching set false), so nothing new is counted until Restore (legal-review-watched-folder.r.archived-tables-stop-watching).

```rule
id: legal-review-table.archive.r.stops-watching-folders
ears: event
uses: [legal-review-watched-folder.f.watching, legal-review-watched-folder.s.paused]
cases: []
states: [legal-review-watched-folder.s.watching, legal-review-watched-folder.s.paused]
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-table.archive.x.folders-paused]
sources:
  - pm:request-2026-11-30-review-tables.md "stops watching its folders;"
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

#### legal-review-table.archive.r.can-still-exported-owner-legal-admins · The owner and Legal Admins can still export it
**While** a table is Archived, **the system shall** keep Export in the Share box for its owner and Legal Admins, exporting it as it stands (legal-review-table.export.r.archived-table-can-still-exported-owner).

```rule
id: legal-review-table.archive.r.can-still-exported-owner-legal-admins
ears: state
uses: [legal-review-table.c.may-export, legal-review-table.export]
cases: []
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.matt-archives-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "can still be exported by the owner and Legal Admins;"
```

#### legal-review-table.archive.r.keeps-answers-comments-history-sharing · Archive keeps everything in the table
**When** a table is archived, **the system shall** keep its rows, columns, answers with their review states, comments, history, instructions, people with their roles, General access and assignments exactly as they were, ready for Restore.

```rule
id: legal-review-table.archive.r.keeps-answers-comments-history-sharing
ears: event
uses: [legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.owner, legal-review-row.f.assignee, legal-review-answer.f.review-state]
cases: []
states: [legal-review-table.s.archived, legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.omars-rows-kept]
sources:
  - pm:request-2026-11-30-review-tables.md "keeps its answers, comments, history and sharing."
```

#### legal-review-table.archive.r.chat-stays-asked-change-anything-clavia · The chat stays; Clavia answers but changes nothing
**While** a table is Archived, **the system shall** keep its chat, have Clavia answer the owner's and Legal Admins' questions about it, and answer any ask to change it with "This table is archived. Restore it to change it." (conv.review-table-chat.r.archived-owner-legal-admins-clavia-still).

```rule
id: legal-review-table.archive.r.chat-stays-asked-change-anything-clavia
ears: state
uses: [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still, conv.review-table-chat.x.archived-restore-it-to-change-it]
cases: []
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.no-change-while-archived]
sources:
  - pm:request-2026-11-30-review-tables.md "Its chat stays; asked to change anything there, Clavia says:"
  - pm:request-2026-11-30-review-tables.md "Questions about it are still answered for the owner and Legal Admins."
```

#### legal-review-table.archive.r.only-an-active-table-is-archived · Only an Active table is archived
**If** an archive arrives for a table that is already Archived (two people archived it at once, or a list still showed it Active), **then the system shall** change nothing and show the table as it is now.

```rule
id: legal-review-table.archive.r.only-an-active-table-is-archived
ears: unwanted
uses: [legal-review-table.f.status]
cases: [same-time, changed-while-open]
states: [legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.archive.x.two-archive-at-once, legal-review-table.archive.x.matt-archives-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "**Archive** or **Restore** — owner, Legal Admin (28.3, 28.4)."
```

The row ⋯ offers Archive only on an Active table and Restore only on an Archived one, and no Duplicate on an
Archived one (legal-review-table.duplicate.r.an-archived-table-is-restored-first), so a second
archive can come only from a list that has not caught up (legal-review-table.r.changes-by-others-show-live).

## 3. Examples

```example
id: legal-review-table.archive.x.matt-archives-old-ndas
rules: [legal-review-table.archive.r.owner-and-legal-admins-only, legal-review-table.archive.r.list-row-owner-legal-admins-only, legal-review-table.archive.r.archived-table, legal-review-table.archive.r.read-only-owner-legal-admins-only, legal-review-table.archive.r.can-still-exported-owner-legal-admins, legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it, legal-review-table.archive.r.only-an-active-table-is-archived]
case: happy path
states: [legal-review-table.s.active, legal-review-table.s.archived]
given:
  - Matt owns "Old NDAs", Active, shared with Grace (Edit)
when: Matt picks Archive in its row ⋯
then:
  - no dialog shows; "Old NDAs is archived." shows with Undo
  - Matt opens it: the archived note reads "Archived · read only" with Restore; no pencil, Add files, + Add column or Share › Share tab shows, and Share › Export still works
  - read back: Matt reloads the list on All status; "Old NDAs" reads Archived
proof: none
```

```example
id: legal-review-table.archive.x.grace-has-no-archive
rules: [legal-review-table.archive.r.owner-and-legal-admins-only]
case: who-may
states: [legal-review-table.s.active]
given:
  - Grace has Edit on Matt's "Old NDAs"
when: Grace opens its row ⋯
then:
  - Open, Edit with Chat and Duplicate show; Archive and Delete do not
  - an archive call sent for Grace straight to the server is refused, and "Old NDAs" stays Active
proof: none
```

```example
id: legal-review-table.archive.x.archive-then-undo
rules: [legal-review-table.archive.r.list-row-owner-legal-admins-only]
case: time
states: [legal-review-table.s.archived, legal-review-table.s.active]
given:
  - Matt archives "Old NDAs"
when: he presses Undo within 10 seconds
then:
  - "Old NDAs" is Active again, and Grace has it on her list again with Edit
  - read back: Grace reloads her list; "Old NDAs" reads Active
proof: none
```

```example
id: legal-review-table.archive.x.grace-loses-it
rules: [legal-review-table.archive.r.leaves-everyone-elses-list, legal-review-table.archive.r.leaves-everyone-else-list-link-place, legal-review-table.archive.r.read-only-owner-legal-admins-only]
case: happy path
states: [legal-review-table.s.archived]
given:
  - "Old NDAs" is shared with Grace (Edit) and General access is Everyone in Legal; Lena is a Legal Junior with no role on it
when: Matt archives it
then:
  - "Old NDAs" leaves Grace's list and Lena's list at once
  - Grace opens a link to it: "This review table is archived." shows in its place; in its chat the table's place says the same, and asking about it gets no answer from it
  - read back: Grace reloads Review Tables on All status; "Old NDAs" is not listed
proof: none
```

```example
id: legal-review-table.archive.x.no-change-while-archived
rules: [legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it, legal-review-table.archive.r.chat-stays-asked-change-anything-clavia]
case: locked
states: [legal-review-table.s.archived]
given:
  - "Old NDAs" is Archived; Matt, its owner, opens its chat
when: Matt asks "rename this table to NDA archive", the ask of legal-review-table.rename, and then "how many of these renew in 2027?"
then:
  - Clavia says "This table is archived. Restore it to change it." and the name stays
  - the second question is answered from the table's answers
  - a column-add call sent straight to the server for the archived table is refused
  - read back: Matt reopens the chat from History; the table is still "Old NDAs", with the chat's messages kept
proof: none
```

```example
id: legal-review-table.archive.x.folders-paused
rules: [legal-review-table.archive.r.stops-watching-folders]
case: happy path
states: [legal-review-watched-folder.s.watching, legal-review-watched-folder.s.paused]
given:
  - "Supplier renewals" watches the Google Drive folder Renewals 2027
when: Matt archives the table, and 2 new files then land in the folder
then:
  - the folder is paused, and no "2 new" mark shows
  - read back: Matt reopens the archived table; no Sync shows on its toolbar
proof: none
```

```example
id: legal-review-table.archive.x.omars-rows-kept
rules: [legal-review-table.archive.r.keeps-answers-comments-history-sharing]
case: in-progress
states: [legal-review-table.s.archived, legal-review-row.s.assigned]
given:
  - in "Supplier renewals", 10 rows are assigned to Omar (Review); he has verified 4 of them and left 2 comments
when: Matt archives the table, then restores it a week later
then:
  - while archived, Omar does not see the table
  - read back: after the restore, Omar's list has the table again; his 10 rows, 4 verifications and 2 comments are as he left them
proof: none
```

```example
id: legal-review-table.archive.x.two-archive-at-once
rules: [legal-review-table.archive.r.only-an-active-table-is-archived]
case: same-time
states: [legal-review-table.s.archived]
given:
  - Matt owns "Old NDAs" and Roger is a Legal Admin; both have the list open
when: both pick Archive at once
then:
  - "Old NDAs" is Archived once; the second archive changes nothing
  - read back: Roger reloads the list; "Old NDAs" reads Archived
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.archive~legal-review-table.l.people | legal-review-table.l.people | keep | everyone keeps their role on the table; while it is archived only the owner and Legal Admins use it, and Restore gives the rest back | legal-review-table.archive.r.keeps-answers-comments-history-sharing | decided | see legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.archive~legal-review-row.l.table | legal-review-row.l.table | keep | every row stays, with its assignee, read only | legal-review-table.archive.r.keeps-answers-comments-history-sharing | decided | see legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.archive~legal-review-column.l.table | legal-review-column.l.table | keep | every column stays, read only | legal-review-table.archive.r.keeps-answers-comments-history-sharing | decided | see legal-review-table.archive.r.keeps-answers-comments-history-sharing |
| legal-review-table.archive~legal-review-watched-folder.l.table | legal-review-watched-folder.l.table | keep | each folder stays the table's, paused; Restore watches it again | legal-review-table.archive.r.stops-watching-folders | decided | see legal-review-table.archive.r.stops-watching-folders |
| legal-review-table.archive~legal-review-view.l.table | legal-review-view.l.table | keep | each person's sort, filters, hidden columns, wrap and widths are kept for when the table is back | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-table.archive~legal-review-instruction.l.table | legal-review-instruction.l.table | keep | every instruction stays, and none can be changed while the table is archived | legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it | decided | see legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it |
| legal-review-table.archive~legal-review-reading.l.table | legal-review-reading.l.table | clear | a reading running or waiting on the table stops as a Stop does, keeping what was read; a waiting one never runs | legal-review-reading.r.archiving-the-table-stops-its-readings | decided | pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)" |
| legal-review-table.archive~legal-review-chat.l.open-table | legal-review-chat.l.open-table | keep | a chat that has the table open beside it keeps it; for everyone but the owner and Legal Admins its place reads "This review table is archived." | legal-review-table.archive.r.leaves-everyone-else-list-link-place | decided | see legal-review-table.archive.r.leaves-everyone-else-list-link-place |
| legal-review-table.archive~canvas.l.review-table | canvas.l.review-table | keep | a canvas that holds the table beside a chat keeps it; for everyone but the owner and Legal Admins its place reads "This review table is archived." | legal-review-table.archive.r.leaves-everyone-else-list-link-place | decided | see legal-review-table.archive.r.leaves-everyone-else-list-link-place |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.archive~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a Review person keeps their rows and their work, but loses the table from their list until Restore; a table they had open closes with "This review table is archived." | legal-review-table.archive.r.keeps-answers-comments-history-sharing | decided | see legal-review-table.archive.r.keeps-answers-comments-history-sharing |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.archive.k.same-time | same-time | legal-review-table.archive.r.only-an-active-table-is-archived |
| legal-review-table.archive.k.copy | copy | n/a: archiving copies nothing; the table keeps all it has |
| legal-review-table.archive.k.outside | outside | n/a: archiving sends nothing out and tells nobody; watched folders are paused, which reads nothing more from SharePoint or Google Drive and changes nothing there |
| legal-review-table.archive.k.who-may | who-may | legal-review-table.archive.r.owner-and-legal-admins-only |
| legal-review-table.archive.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.archive.k.read-cap | read-cap | n/a: it reads only the watched folders of the one table archived, one row per folder |
| legal-review-table.archive.k.time | time | legal-review-table.archive.x.archive-then-undo |
| legal-review-table.archive.k.confirm-first | confirm-first | legal-review-table.archive.r.list-row-owner-legal-admins-only |
| legal-review-table.archive.k.changed-while-open | changed-while-open | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-table.archive.k.empty-input | empty-input | n/a: Archive takes no input; it acts on the one table whose row ⋯ it is in |
| legal-review-table.archive.k.deleted-link | deleted-link | legal-review-table.archive.r.only-an-active-table-is-archived |
| legal-review-table.archive.k.part-done | part-done | q.legal-review-table-status-and-folders-apart |
| legal-review-table.archive.k.call-fails | call-fails | q.legal-review-table-status-and-folders-apart |
| legal-review-table.archive.k.locked | locked | legal-review-table.archive.x.no-change-while-archived |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.archive.t.archived | screen.review-tables-list.row-archive | <name> is archived. | the table is read only, seen by its owner and Legal Admins alone, and its folders are paused; Undo, for 10 seconds, makes it Active again (screen.review-toast.undo) | legal-review-table.archive.r.list-row-owner-legal-admins-only | n/a: no code yet |
| legal-review-table.archive.t.archived-note | screen.review-table.archived-note | Archived · read only | the note over an archived table for its owner and Legal Admins: nothing in it can be changed until its Restore (screen.review-table.archived-restore) brings it back | legal-review-table.archive.r.archived-table | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-status-and-folders-apart
blocks: [legal-review-table.archive.r.stops-watching-folders, legal-review-table.restore.r.table-active-again-everyone-gets-role]
ask: An archive or a restore saves the table's status, but pausing or restarting its watched folders fails. What is left?
options: [the status and the folders are saved together: if either fails, nothing changes and the person is told to try again (recommended) | the status stands and the folders catch up on their own later]
recommended: the status and the folders are saved together: if either fails, nothing changes and the person is told to try again
default_if_no_answer: the status and the folders are saved together: if either fails, nothing changes and the person is told to try again
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```

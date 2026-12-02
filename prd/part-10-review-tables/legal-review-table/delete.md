---
id: legal-review-table.delete
kind: action
thing: legal-review-table
verb: delete
title: Delete a review table for good
feature: feat.review-table-lifecycle.scope.delete
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-delete-dialog.delete]
started_by: []
touches: [legal-review-table.l.chat, legal-review-table.l.templates-used, legal-review-row.l.table, legal-review-column.l.table, legal-review-watched-folder.l.table, legal-review-view.l.table, legal-review-instruction.l.table, legal-review-reading.l.table, legal-review-chat.l.open-table, canvas.l.review-table]
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Delete a review table for good

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-delete.md](../../answers/legal-review-table-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner of a table, or a Legal Admin, picks Delete in its row ⋯ on the Review Tables list, whether the
table is Active or Archived. A dialog asks first, saying what goes and that it can't be undone. On
Delete table, the table, its answers, comments and history are deleted for everyone, at once and for
good: there is no Undo. The documents stay where they came from. The table leaves every list; its chats
stay in History with the table replaced by "This review table was deleted.", and its link shows the
same. Everything else that is its own goes with it at once and for good too: its readings (stopped), each
person's view, its watched folders, its instructions and its own copies of files added from a computer,
SharePoint or Google Drive (legal-review-table.delete.r.what-else-goes-with-the-table). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.delete.r.list-row-active-archived-owner-legal · Delete is in the row ⋯ in either status, for the owner and Legal Admins
**The system shall** offer Delete in a table's row ⋯ on the list, whether the table is Active or Archived, only to its owner and Legal Admins, and open the delete dialog when it is picked (screen.review-delete-dialog).

```rule
id: legal-review-table.delete.r.list-row-active-archived-owner-legal
ears: ubiquitous
uses: [legal-review-table.c.may-archive-and-delete, legal-review-table.f.status, legal-review-table.f.owner]
cases: [who-may]
states: [legal-review-table.s.active, legal-review-table.s.archived]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.delete.x.matt-deletes-old-ndas, legal-review-table.delete.x.grace-has-no-delete]
sources:
  - pm:request-2026-11-30-review-tables.md "From the list's row ⋯, Active or Archived. Owner and Legal Admins only."
  - pm:request-2026-11-30-review-tables.md "**Delete** — owner, Legal Admin; asks first (28.5)."
```

#### legal-review-table.delete.r.owner-and-legal-admins-only · Nobody else deletes, by any way
**If** anyone other than the table's owner or a Legal Admin asks to delete it (an Edit, Review or View person, or a call sent straight to the server), **then the system shall** refuse and delete nothing; Clavia never deletes a table and says where the control is (conv.review-table-chat.r.share-change-roles-export-save-template).

```rule
id: legal-review-table.delete.r.owner-and-legal-admins-only
ears: unwanted
uses: [legal-review-table.c.may-archive-and-delete, legal-review-table.r.the-server-checks-every-action, legal-review-table.f.people]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.delete.x.grace-has-no-delete, legal-review-table.delete.x.matt-deletes-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "B7 Archive and Delete separate; owner and Legal Admins only."
```

#### legal-review-table.delete.r.asks-first-and-says-what-goes · The dialog asks first
**When** the owner or a Legal Admin picks Delete, **the system shall** ask first in a dialog that says what goes and that it can't be undone, and Cancel or Escape shall close it with nothing deleted.

```rule
id: legal-review-table.delete.r.asks-first-and-says-what-goes
ears: event
uses: [screen.review-delete-dialog.cancel, screen.review-delete-dialog.delete]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-11-30.a-review-table-delete-is-for-good
questions: []
examples: [legal-review-table.delete.x.matt-cancels, legal-review-table.delete.x.matt-deletes-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "N9 Delete from either status, owner or Legal Admin, confirm says what goes and that it can't be undone."
  - pm:request-2026-11-30-review-tables.md "S4 Delete: option b) Keep the confirm, and no Undo."
  - pm:request-2026-12-02-review-tables-new-design.md "Deleting a table still asks first and is for good ("
```

#### legal-review-table.delete.r.delete-name-deletes-table-answers-comments · Delete table deletes the table, its answers, comments and history for everyone
**When** the person presses Delete table in the dialog, **the system shall** delete the table with its rows, columns, answers, comments and history for everyone on it, and leave every document where it came from: the Repository document, the SharePoint or Google Drive file, and the person's own computer.

```rule
id: legal-review-table.delete.r.delete-name-deletes-table-answers-comments
ears: event
uses: [legal-review-row.l.table, legal-review-column.l.table, legal-review-row.f.repository-document]
cases: [in-progress]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-11-30.a-review-table-delete-is-for-good
questions: []
examples: [legal-review-table.delete.x.matt-deletes-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from."
  - pm:request-2026-11-30-review-tables.md "Documents stay at source."
```

#### legal-review-table.delete.r.what-else-goes-with-the-table · What else goes with a deleted table
**When** a table is deleted, **the system shall** also delete its own copies of files added from a computer, SharePoint or Google Drive, its readings (a running or waiting one is stopped), each person's view of it, its watched folders and its instructions, at once and for good, and leave the Repository's documents and the files in SharePoint and Google Drive where they are.

```rule
id: legal-review-table.delete.r.what-else-goes-with-the-table
ears: event
uses: [legal-review-row.f.file, legal-review-reading.l.table, legal-review-view.l.table, legal-review-watched-folder.l.table, legal-review-instruction.l.table]
cases: [part-done, erase]
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-11-30.a-deleted-table-takes-all-its-own-at-once
questions: []
examples: [legal-review-table.delete.x.what-goes-with-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "All its own, at once (Rec.)"
  - pm:request-2026-11-30-review-tables.md "This deletes the table, its answers, comments and history for everyone."
```

#### legal-review-table.delete.r.there-is-no-undo · No Undo after a delete
**When** a table is deleted, **the system shall** offer no Undo, and no action shall bring the table back.

```rule
id: legal-review-table.delete.r.there-is-no-undo
ears: event
uses: [legal-review-table.r.undo-stays-10-seconds]
cases: [time]
states: []
status: decided
decision: dec.2026-11-30.a-review-table-delete-is-for-good
questions: []
examples: [legal-review-table.delete.x.matt-deletes-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "S4 Delete keeps the confirm, no Undo."
```

This is where Review tables differs from Templates on purpose, whose Delete has Undo
(legal-template.r.what-undo-takes-back): a deleted review table is gone for good.

#### legal-review-table.delete.r.name-deleted-no-undo-table-leaves · After a delete: the message, every list, its chats and its link
**When** a table is deleted, **the system shall** show legal-review-table.delete.t.deleted, take the table off every list at once, keep each chat it was in, in History, with the table's place reading "This review table was deleted." (who then reads it is legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it), and show the same words to anyone who opens its link.

```rule
id: legal-review-table.delete.r.name-deleted-no-undo-table-leaves
ears: event
uses: [legal-review-chat.f.open-table, legal-review-chat.open-a-table.t.deleted, conv.review-table-chat.r.deleted-chat-stays-table-replaced-review]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-30.a-review-table-delete-is-for-good
questions: []
examples: [legal-review-table.delete.x.matt-deletes-old-ndas, legal-review-table.delete.x.grace-opens-the-link]
sources:
  - pm:request-2026-11-30-review-tables.md "The table leaves every list. Its chats stay in History, with the table replaced by"
  - pm:request-2026-11-30-review-tables.md "its link shows the same."
```

#### legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends · A call that reaches a deleted table changes nothing
**If** anything reaches a table after it was deleted (a second delete, a save from a page still open, a reading's next answer), **then the system shall** write nothing and close that page with "This review table was deleted." (legal-review-table.r.losing-access-closes-the-table-with-its-message).

```rule
id: legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends
ears: unwanted
uses: [legal-review-table.r.losing-access-closes-the-table-with-its-message]
cases: [same-time, changed-while-open, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.delete.x.grace-saves-after-the-delete, legal-review-table.delete.x.matt-deletes-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "Losing access while a table is open (removed, or the table archived or deleted) closes it with the matching message (10.1)."
```

## 3. Examples

```example
id: legal-review-table.delete.x.matt-deletes-old-ndas
rules: [legal-review-table.delete.r.list-row-active-archived-owner-legal, legal-review-table.delete.r.owner-and-legal-admins-only, legal-review-table.delete.r.asks-first-and-says-what-goes, legal-review-table.delete.r.delete-name-deletes-table-answers-comments, legal-review-table.delete.r.there-is-no-undo, legal-review-table.delete.r.name-deleted-no-undo-table-leaves, legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends]
case: happy path
states: [legal-review-row.s.assigned]
given:
  - Matt owns "Old NDAs", Archived: 12 rows from the Repository, 4 columns, 30 answers, 5 comments; 6 rows were assigned to Omar (Review)
when: Matt picks Delete in its row ⋯ and presses Delete table
then:
  - the dialog read "Delete Old NDAs?" and "This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from."
  - "Old NDAs deleted." shows with no Undo
  - the 12 NDAs are still in the Repository; Omar's 6 rows are gone with the table
  - read back: Matt reloads the list on All status, and Omar reloads his; neither lists "Old NDAs", and the chat it lived in, opened from History, shows "This review table was deleted." in its place
proof: none
```

```example
id: legal-review-table.delete.x.grace-has-no-delete
rules: [legal-review-table.delete.r.list-row-active-archived-owner-legal, legal-review-table.delete.r.owner-and-legal-admins-only]
case: who-may
states: [legal-review-table.s.active]
given:
  - Grace has Edit on Matt's "Supplier renewals"
when: Grace opens its row ⋯, and asks the chat "delete this table"
then:
  - no Delete shows in the row ⋯
  - Clavia does not delete it and says where the control is
  - a delete call sent for Grace straight to the server is refused, and the table is still there
proof: none
```

```example
id: legal-review-table.delete.x.matt-cancels
rules: [legal-review-table.delete.r.asks-first-and-says-what-goes]
case: confirm-first
states: [legal-review-table.s.active]
given:
  - Matt owns "Supplier renewals"
when: he picks Delete in its row ⋯, then presses Cancel
then:
  - the dialog closes and nothing is deleted
  - read back: Matt reloads the list; "Supplier renewals" is listed as before
proof: none
```

```example
id: legal-review-table.delete.x.what-goes-with-supplier-renewals
rules: [legal-review-table.delete.r.what-else-goes-with-the-table]
case: part-done
states: [legal-review-reading.s.running]
given:
  - "Supplier renewals" has 30 rows uploaded from Grace's computer, 10 from a watched Google Drive folder, 2 instructions, a reading running on a new column, and Nina's own filters
when: Matt deletes it
then:
  - the reading stops, and the table's own copies of the 30 uploads and the 10 Drive files, its watched folder, instructions and Nina's view are deleted with it, at once
  - the 10 files are still in the Google Drive folder, and the 30 still on Grace's computer
  - read back: a search of the app's files for those 30 uploads finds nothing kept for the table
proof: none
```

```example
id: legal-review-table.delete.x.grace-opens-the-link
rules: [legal-review-table.delete.r.name-deleted-no-undo-table-leaves]
case: deleted-link
states: []
given:
  - Grace had a link to "Old NDAs" in a notice; Matt has deleted the table
when: Grace opens the link
then:
  - "This review table was deleted." shows in place of the table
proof: none
```

```example
id: legal-review-table.delete.x.grace-saves-after-the-delete
rules: [legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends]
case: changed-while-open
states: []
given:
  - Grace has "Supplier renewals" open and is editing an answer; Matt deletes the table
when: Grace saves her edit
then:
  - nothing is written, and her page closes with "This review table was deleted."
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.delete~legal-review-table.l.chat | legal-review-table.l.chat | keep | the chat stays in History; the table's place in it reads "This review table was deleted."; who reads it is legal-review-chat.r.a-deleted-tables-chat-is-read-by-the-people-who-had-it | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | decided | see legal-review-table.delete.r.name-deleted-no-undo-table-leaves |
| legal-review-table.delete~legal-review-table.l.templates-used | legal-review-table.l.templates-used | keep | each template the table used stays as it was and can still be used | n/a: a template is never changed by a table it was used in | decided | pm:request-2026-11-30-review-tables.md "A template keeps the table's **column names, prompts (with their @mentions), answer types, options (with their colours) and instructions**. No documents, no answers." |
| legal-review-table.delete~legal-review-row.l.table | legal-review-row.l.table | cascade | every row goes with the table, with its answers, comments and history; its document stays where it came from | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | decided | see legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.delete~legal-review-column.l.table | legal-review-column.l.table | cascade | every column goes with the table, with its answers | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | decided | see legal-review-table.delete.r.delete-name-deletes-table-answers-comments |
| legal-review-table.delete~legal-review-watched-folder.l.table | legal-review-watched-folder.l.table | cascade | the table's watched folders go at once and for good; the folder and its files stay in SharePoint or Google Drive | legal-review-table.delete.r.what-else-goes-with-the-table | decided | see legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete~legal-review-view.l.table | legal-review-view.l.table | cascade | each person's view of the table goes at once and for good | legal-review-table.delete.r.what-else-goes-with-the-table | decided | see legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete~legal-review-instruction.l.table | legal-review-instruction.l.table | cascade | the table's instructions go at once and for good; a template saved from it never held them (dec.2026-11-30.a-review-template-holds-only-its-columns) | legal-review-table.delete.r.what-else-goes-with-the-table | decided | see legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete~legal-review-reading.l.table | legal-review-reading.l.table | cascade | a reading running or waiting on the table stops and goes with it | legal-review-table.delete.r.what-else-goes-with-the-table | decided | see legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete~legal-review-chat.l.open-table | legal-review-chat.l.open-table | keep | a chat that had the table open beside it keeps that place, now reading "This review table was deleted." | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | decided | see legal-review-table.delete.r.name-deleted-no-undo-table-leaves |
| legal-review-table.delete~canvas.l.review-table | canvas.l.review-table | keep | a canvas that holds the table beside a chat keeps its place, now reading "This review table was deleted." | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | decided | see legal-review-table.delete.r.name-deleted-no-undo-table-leaves |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.delete~legal-review-row.s.assigned | legal-review-row.s.assigned | cascade | a Review person's assigned rows go with the table; a table they had open closes with "This review table was deleted." | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | decided | see legal-review-table.delete.r.delete-name-deletes-table-answers-comments |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.delete.k.same-time | same-time | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends |
| legal-review-table.delete.k.copy | copy | n/a: a deleted table is gone; a copy made earlier by legal-review-table.duplicate is its own table and stays |
| legal-review-table.delete.k.outside | outside | n/a: a delete sends nothing out and tells nobody; the documents in the Repository, SharePoint and Google Drive are not touched |
| legal-review-table.delete.k.who-may | who-may | legal-review-table.delete.r.owner-and-legal-admins-only |
| legal-review-table.delete.k.server-check | server-check | legal-review-table.delete.r.owner-and-legal-admins-only |
| legal-review-table.delete.k.time | time | legal-review-table.delete.r.there-is-no-undo |
| legal-review-table.delete.k.confirm-first | confirm-first | legal-review-table.delete.r.asks-first-and-says-what-goes |
| legal-review-table.delete.k.changed-while-open | changed-while-open | legal-review-table.delete.x.grace-saves-after-the-delete |
| legal-review-table.delete.k.empty-input | empty-input | n/a: Delete takes no input; it acts on the one table whose row ⋯ it is in |
| legal-review-table.delete.k.deleted-link | deleted-link | legal-review-table.delete.x.grace-opens-the-link |
| legal-review-table.delete.k.part-done | part-done | legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete.k.call-fails | call-fails | legal-review-table.delete.r.what-else-goes-with-the-table |
| legal-review-table.delete.k.erase | erase | legal-review-table.delete.r.what-else-goes-with-the-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.delete.t.delete-dialog | screen.review-delete-dialog.delete | Delete <name>? This deletes the table, its answers, comments and history for everyone. It can’t be undone. The documents stay where they came from. (Cancel · Delete table) | the table, its rows, columns, answers, comments and history go for everyone at once, with no Undo; documents stay in the Repository, SharePoint, Google Drive or on the computer; everything else that is the table's own goes too (legal-review-table.delete.r.what-else-goes-with-the-table), which the dialog does not name | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | n/a: no code yet |
| legal-review-table.delete.t.deleted | screen.review-delete-dialog.delete | <name> deleted. | the table has left every list; its chats stay in History with "This review table was deleted." in its place; no Undo | legal-review-table.delete.r.name-deleted-no-undo-table-leaves | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-delete-erases-added-files
blocks: [legal-review-table.delete.r.what-else-goes-with-the-table, legal-review-watched-folder.l.table, legal-review-view.l.table, legal-review-instruction.l.table, legal-review-reading.l.table]
ask: A review table is deleted. Beyond its rows, columns, answers, comments and history, what goes with it, and when?
options: [everything that is its own goes at once and for good: its readings (stopped), each person's view, its watched folders, its instructions and its own copies of files added from a computer, SharePoint or Google Drive; Repository documents and the files in SharePoint and Google Drive stay; its chats stay with "This review table was deleted." (recommended) | the same, but its own file copies are kept for 30 days before they are erased | its own file copies are kept until a Legal Admin erases them]
recommended: everything that is its own goes at once and for good: its readings (stopped), each person's view, its watched folders, its instructions and its own copies of files added from a computer, SharePoint or Google Drive; Repository documents and the files in SharePoint and Google Drive stay; its chats stay with "This review table was deleted."
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "All its own, at once (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; everything that is the table's own goes with it at once and for good (its readings, stopped; each person's view; its watched folders; its instructions; its own copies of files added from a computer, SharePoint or Google Drive), while Repository documents and the files in SharePoint and Google Drive stay and its chats stay with This review table was deleted.. Carried by dec.2026-11-30.a-deleted-table-takes-all-its-own-at-once
```

The recommended option is the request's own words carried to the parts it does not name: "for everyone"
and "can’t be undone" (legal-review-table.delete.r.delete-name-deletes-table-answers-comments), and files
added from outside "stay in the table only" (legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only), so they
have no other home to stay in.

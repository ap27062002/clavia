---
id: book.answer-legal-review-table-rename
kind: generated
title: What happens when someone does this: Rename a review table
status: generated
---

# What happens when: Rename a review table

Action `legal-review-table.rename`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/rename.md](../part-10-review-tables/legal-review-table/rename.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "Rename, or Enter" on Rename table dialog (ours: the dialog's footer, last); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.review-rename-dialog.rename`, `screen.composer.send`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-table.l.chat → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin renames a table from the pencil beside its name in the
table's header ("Rename table", up to 100 characters, Cancel · Rename), or by telling the table's chat
"rename this table to <new>". The name changes for everyone on the table at once. The table's chat keeps
its own title, unless that title was the table's old name, in which case it follows. Clavia's rename has
Undo. Only the name changes: the owner, the people, General access and the status stay unchanged.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/rename.md](../part-10-review-tables/legal-review-table/rename.md))

## 2. Rules it follows

#### legal-review-table.rename.r.pencil-beside-table-name-chat-owner · Who renames, and from where
**The system shall** show the pencil beside the table's name, and act on a rename by chat, only for the table's owner, an Edit person and a Legal Admin, and only while the table is Active.
- Status: decided.
- Uses the test [legal-review-table.c.may-rename-duplicate-and-save](../part-10-review-tables/legal-review-table/00-about.md) (may rename, duplicate and save as template): the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only, and Duplicate needs it Active: an archived table is restored first (legal-review-table.duplicate.r.an-archived-table-is-restored-first)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-table.rename.x.nina-has-no-pencil: Given Nina has View on "Supplier renewals"; Omar has Review on it. When each opens the table. Then neither sees the pencil beside the name; a rename call sent for Nina straight to the server is refused, and the name stays "Supplier renewals".
- Example legal-review-table.rename.x.grace-renames-from-the-pencil: Given "Supplier renewals" is Active; its chat's title is also "Supplier renewals"; Grace has Edit; Nina has View. When Grace presses the pencil, types "Supplier renewals 2027" and presses Enter. Then "Renamed" shows, and the header reads "Supplier renewals 2027"; the chat's title in History is now "Supplier renewals 2027"; Share still lists Nina with View, and the Owner and Status cells do not change; read back: Nina opens Review Tables; the row reads "Supplier renewals 2027".
- Example legal-review-table.rename.x.no-rename-while-archived: Given Matt owns "Old NDAs", which is Archived. When Matt opens it and looks for the pencil that starts legal-review-table.rename. Then no pencil shows beside the name; asked in the chat to rename it, Clavia says "This table is archived. Restore it to change it.".

#### legal-review-table.rename.r.rename-table-name-100-characters-cancel · The Rename table box
**When** a person presses the pencil, **the system shall** open "Rename table" with one Name box holding the current name, up to 100 characters, and Cancel · Rename; Rename or Enter saves the new name for everyone on the table, changing only the name and Last updated, with the owner, the people, General access and the status unchanged, and shows legal-review-table.rename.t.renamed; an empty box keeps the old name, and Cancel or Escape changes nothing.
- Status: decided.
- Example legal-review-table.rename.x.grace-renames-from-the-pencil: Given "Supplier renewals" is Active; its chat's title is also "Supplier renewals"; Grace has Edit; Nina has View. When Grace presses the pencil, types "Supplier renewals 2027" and presses Enter. Then "Renamed" shows, and the header reads "Supplier renewals 2027"; the chat's title in History is now "Supplier renewals 2027"; Share still lists Nina with View, and the Owner and Status cells do not change; read back: Nina opens Review Tables; the row reads "Supplier renewals 2027".
- Example legal-review-table.rename.x.an-empty-name: Given Grace opens "Rename table" on "Supplier renewals". When she clears the box and presses Rename. Then the table keeps the name "Supplier renewals"; read back: Grace reloads the table; the header still reads "Supplier renewals".
- Example legal-review-table.rename.x.a-101st-character: Given Grace has typed a name of 100 characters in "Rename table". When she types one more character. Then the box takes no 101st character, and a name of exactly 100 characters saves whole.

#### legal-review-table.rename.r.two-saves-at-once-the-later-wins · Two saves at once: the later one wins, live
**If** two people rename the table, or press Done in Share, at the same moment, **then the system shall** keep the later save and show it to the other person live, with no refusal.
- Status: decided.
- Example legal-review-table.rename.x.grace-and-matt-rename-at-once: Given Grace and Matt both have "Supplier renewals" open, with Edit. When Grace renames it "Renewals 2026" and Matt, a moment later, "Supplier renewals Q1". Then the table is named "Supplier renewals Q1"; Grace sees the name change live, with no error; read back: Grace reloads the list; the table reads "Supplier renewals Q1".

#### legal-review-table.rename.r.table-chat-keeps-own-title-unless · The chat's title follows only when it was the old name
**When** a table is renamed, **the system shall** change its chat's title to the new name only when that title was the table's old name, and keep any other title as it was; when the chat's title cannot follow (the chat is gone, or its save fails), the table keeps its new name, the chat its old title, and nothing more is said.
- Status: decided.
- Example legal-review-table.rename.x.grace-renames-from-the-pencil: Given "Supplier renewals" is Active; its chat's title is also "Supplier renewals"; Grace has Edit; Nina has View. When Grace presses the pencil, types "Supplier renewals 2027" and presses Enter. Then "Renamed" shows, and the header reads "Supplier renewals 2027"; the chat's title in History is now "Supplier renewals 2027"; Share still lists Nina with View, and the Owner and Status cells do not change; read back: Nina opens Review Tables; the row reads "Supplier renewals 2027".
- Example legal-review-table.rename.x.chat-keeps-its-title: Given the chat is titled "MSAs renewing in the next 90 days" and holds the table "MSA review". When Grace renames the table to "MSA review Q1". Then the chat keeps the title "MSAs renewing in the next 90 days"; read back: Grace opens History; the chat's title has not changed.

#### legal-review-table.rename.r.rename-by-chat · Rename by chat, with Undo
**When** a person who may rename tells the chat "rename this table to <new>", **the system shall** rename the table open beside the chat at once, with no card first, say legal-review-table.rename.t.renamed-the-table-to with Undo, and let Undo put the old name back (legal-review-table.r.undo-stays-10-seconds).
- Status: decided.
- Example legal-review-table.rename.x.rename-by-chat-and-undo: Given "DPA review" is open beside its chat; Matt is a Legal Admin. When Matt sends "rename this table to EU DPAs", then presses Undo within 10 seconds. Then Clavia says "Renamed the table to EU DPAs." with Undo, and the header read "EU DPAs" until Undo; after Undo the table is "DPA review" again; after 10 seconds the message and its Undo are gone; read back: Matt reloads the list; the row reads "DPA review".

## 3. What happens to linked things

### Links this action changes

- **legal-review-table.l.chat** (legal-review-table → legal-review-chat): **keep**. The chat stays the table's chat; its title follows the new name only when it was the old one.
  - Rule [legal-review-table.rename.r.table-chat-keeps-own-title-unless](../part-10-review-tables/legal-review-table/rename.md) · The chat's title follows only when it was the old name (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A Review person keeps their rows; a notice they were sent earlier opens the same table under its new name.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 6. Column changes: add, rename, remove, move, re-run (and renaming the table) (kind.review-table-message.column-change): the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.column-change](../part-10-review-tables/kinds-review-table-message.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-table.rename.r.table-chat-keeps-own-title-unless](../part-10-review-tables/legal-review-table/rename.md) · The chat's title follows only when it was the old name (decided).
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, a rename copies nothing; a duplicate is named "<name> (copy)" by legal-review-table.duplicate.
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: [legal-review-table.rename.x.an-empty-name](../part-10-review-tables/legal-review-table/rename.md). Given Grace opens "Rename table" on "Supplier renewals". When she clears the box and presses Rename. Then the table keeps the name "Supplier renewals"; read back: Grace reloads the table; the header still reads "Supplier renewals".
- **locked**: [legal-review-table.rename.x.no-rename-while-archived](../part-10-review-tables/legal-review-table/rename.md). Given Matt owns "Old NDAs", which is Archived. When Matt opens it and looks for the pencil that starts legal-review-table.rename. Then no pencil shows beside the name; asked in the chat to rename it, Clavia says "This table is archived. Restore it to change it.".
- **numeric-range**: [legal-review-table.rename.x.a-101st-character](../part-10-review-tables/legal-review-table/rename.md). Given Grace has typed a name of 100 characters in "Rename table". When she types one more character. Then the box takes no 101st character, and a name of exactly 100 characters saves whole.
- **outside**: n/a, a rename sends nothing out of the app.
- **part-done**: [legal-review-table.rename.r.table-chat-keeps-own-title-unless](../part-10-review-tables/legal-review-table/rename.md) · The chat's title follows only when it was the old name (decided).
- **same-time**: [legal-review-table.rename.r.two-saves-at-once-the-later-wins](../part-10-review-tables/legal-review-table/rename.md) · Two saves at once: the later one wins, live (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: [legal-review-table.rename.r.rename-by-chat](../part-10-review-tables/legal-review-table/rename.md) · Rename by chat, with Undo (decided).
- **who-may**: [legal-review-table.rename.r.pencil-beside-table-name-chat-owner](../part-10-review-tables/legal-review-table/rename.md) · Who renames, and from where (decided).

## 8. Where the screen says something else

- screen.review-rename-dialog.rename shows: Renamed. What really happens: the new name is saved for everyone on the table and shows on the list, in the header and on the table card; the chat's title follows only when it was the old name; this message has no Undo (rule [legal-review-table.rename.r.rename-table-name-100-characters-cancel](../part-10-review-tables/legal-review-table/rename.md)).
- screen.composer.send shows: Renamed the table to <New>.. What really happens: the table open beside the chat is renamed at once, with Undo for 10 seconds; Undo puts the old name back, and the chat's title with it when it had followed (rule [legal-review-table.rename.r.rename-by-chat](../part-10-review-tables/legal-review-table/rename.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-table-rename-and-the-chat-title-apart](../part-10-review-tables/legal-review-table/rename.md) (two-way door, answered): A rename saves the table's name, but the chat's title can't follow (the chat is gone, or its save fails). What is left? If no answer: the table keeps its new name and the chat its old title, and nothing more is said.
- [q.legal-review-table-two-saves-at-once](../part-10-review-tables/legal-review-table/rename.md) (two-way door, answered): Two people rename a table, or press Done in Share, at the same moment. Which change stands? If no answer: the later save wins, and the other person sees it live.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

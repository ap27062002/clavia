---
id: book.answer-legal-review-row-tell-the-assignee
kind: generated
title: What happens when someone does this: Tell a person they have been given review table rows
status: generated
---

# What happens when: Tell a person they have been given review table rows

Action `legal-review-row.tell-the-assignee`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/tell-the-assignee.md](../part-10-review-tables/legal-review-row/tell-the-assignee.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the action Assign review table rows to a person to review; the action Assign or unassign review table rows by asking Clavia in its chat.
- **Its own rules:** 6 (5 decided, 1 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.assignee → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When rows are assigned to a person (legal-review-row.assign, legal-review-row.assign-from-chat), that
person is told three ways: in the app at once, in their daily digest, and by email straight away:
"<name> assigned you N rows in <table>.", with a link that opens the table filtered to their rows. The
digest's review-table section is part-4's (legal-request.send-daily-digest.r.a-section-for-review-table-rows).
Whether a person's notification switches cover these notices is open
(q.legal-review-notices-and-the-switches); the PM will cover it later, and nothing about it is decided here. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/tell-the-assignee.md](../part-10-review-tables/legal-review-row/tell-the-assignee.md))

## 2. Rules it follows

#### legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email · The assignee is told in the app at once, in the digest, and by email
**When** rows are assigned to a person, **the system shall** tell that person, and only that person, in the app at once, by email straight away, and in their next daily digest's section for review-table rows, with legal-review-row.tell-the-assignee.t.assigned-you-n-rows.
- Status: decided.
- Example legal-review-row.tell-the-assignee.x.nina-is-told-three-ways: Given Nina has Review on "Supplier renewals"; her notification switches are on. When Grace assigns 4 rows to her at 14:05. Then Nina's bell shows "Grace Lee assigned you 4 rows in Supplier renewals." at once, and the same email reaches her straight away; her next daily digest lists them in its review-table section, after her requests; neither holds a document's words or an answer; Matt, also on the table, is told nothing; read back: Nina clicks the email's link and the table opens showing only her 4 rows.
- Example legal-review-row.tell-the-assignee.x.while-a-reading-runs: Given a re-run of Notice period is reading, and a preview waits, when Grace assigns Nina 4 rows. When the assign lands. Then Nina is told at once; the notice does not wait for the reading; read back: Nina's bell shows the notice while the reading still runs.

#### legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows · The notice's link opens the table filtered to their rows
**When** the person opens the notice's link, from the app, the digest or the email, **the system shall** open the table showing only the rows assigned to them, as the filter Assigned to: Me does (legal-review-view.filter.r.assigned-to-me-is-a-filter), for as long as they may see the table.
- Status: decided.
- Uses the test [legal-review-table.c.may-see](../part-10-review-tables/legal-review-table/00-about.md) (may see the table and open it): the person is on the Legal side and one of these holds: legal-review-table.c.is-owner; legal-review-table.c.is-legal-admin; they, or a Legal team they are in, are an item of legal-review-table.f.people with any role; or legal-review-table.f.general-access is everyone-in-legal (as View). While the table is Archived, only the owner and Legal Admins may see it (legal-review-table.r.archived-tables-only-for-owner-and-legal-admins)
- Example legal-review-row.tell-the-assignee.x.nina-is-told-three-ways: Given Nina has Review on "Supplier renewals"; her notification switches are on. When Grace assigns 4 rows to her at 14:05. Then Nina's bell shows "Grace Lee assigned you 4 rows in Supplier renewals." at once, and the same email reaches her straight away; her next daily digest lists them in its review-table section, after her requests; neither holds a document's words or an answer; Matt, also on the table, is told nothing; read back: Nina clicks the email's link and the table opens showing only her 4 rows.
- Example legal-review-row.tell-the-assignee.x.the-table-was-archived: Given Nina was told of 4 rows on Monday; on Tuesday Grace archives the table. When Nina opens Monday's email link. Then she sees "This review table is archived." and not the table; read back: Grace, the owner, opens the same link and sees the table read only.

#### legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table · The notice holds who assigned, how many rows, the table and a link
**The system shall** put in the notice, the digest line and the email only the name of who assigned, the number of rows, the table's name and the link, never a document's words, an answer or a comment.
- Status: decided.
- Example legal-review-row.tell-the-assignee.x.nina-is-told-three-ways: Given Nina has Review on "Supplier renewals"; her notification switches are on. When Grace assigns 4 rows to her at 14:05. Then Nina's bell shows "Grace Lee assigned you 4 rows in Supplier renewals." at once, and the same email reaches her straight away; her next daily digest lists them in its review-table section, after her requests; neither holds a document's words or an answer; Matt, also on the table, is told nothing; read back: Nina clicks the email's link and the table opens showing only her 4 rows.

#### legal-review-row.tell-the-assignee.r.the-switches-may-turn-it-off · A person's notification switches may turn these notices off
**While** a person has turned off the assignment message or the daily digest in their notification settings (ai-agent-user-setting.set-digest-time.r.which-notifications-a-person-sets), **the system shall** leave out that way of telling them: the digest switch covers the digest section, the assignment switch covers review-table assignments.
- Status: unknown; open: q.legal-review-notices-and-the-switches.
- Example legal-review-row.tell-the-assignee.x.matt-turned-the-digest-off: Given Matt turned his daily digest off and left the assignment message on. When Grace assigns him 3 rows. Then Matt is told in the app and by email; no digest goes to him; read back: the next morning Matt has no digest email.

#### legal-review-row.tell-the-assignee.r.assigning-yourself-tells-you-as-anyone · Assigning rows to yourself tells you as it tells anyone
**When** a person assigns rows to themselves, **the system shall** send them the notice in the app, the email and the digest line, as for anyone given rows.
- Status: decided.
- Example legal-review-row.tell-the-assignee.x.grace-takes-rows-herself: Given Grace owns "Supplier renewals"; her notification switches are on. When she assigns rows 1 to 3 to herself. Then her bell shows "Grace Lee assigned you 3 rows in Supplier renewals." and the same email reaches her straight away; her next daily digest lists them in its review-table section; read back: Grace clicks the notice and the table opens showing only rows 1 to 3.

#### legal-review-row.tell-the-assignee.r.each-assign-tells-once · Each assign tells the person once
**When** two assigns give one person rows close together, or one assign is sent twice, **the system shall** tell the person once for each assign that landed, each naming its own rows, and never twice for one assign.
- Status: decided.
- Example legal-review-row.tell-the-assignee.x.two-assigns-a-minute-apart: Given Grace and Matt each assign rows of "Supplier renewals" to Nina a minute apart, 2 rows and 3 rows. When both assigns land. Then Nina gets two notices and two emails, one for 2 rows by Grace and one for 3 rows by Matt; read back: her bell holds exactly those two notices.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading over the rows goes on; the notice does not wait for it.
  - Rule [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The assignee is told in the app at once, in the digest, and by email (its words are above).
- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record is not touched; they get a notice, an email and a digest line.
  - Rule [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The assignee is told in the app at once, in the digest, and by email (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. The person who now has the rows is told; rows they already had are not told again.
  - Rule [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The assignee is told in the app at once, in the digest, and by email (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a notice is never copied; a duplicate copies no assignment, so it tells no one.
- **deleted-link**: [legal-review-row.tell-the-assignee.r.the-link-opens-the-table-at-their-rows](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The notice's link opens the table filtered to their rows (decided).
- **empty-input**: n/a, it runs only when an assign gave a person at least one row.
- **outside**: [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The assignee is told in the app at once, in the digest, and by email (decided).
- **outside-must-not-hold**: [legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The notice holds who assigned, how many rows, the table and a link (decided).
- **outside-value**: [legal-review-row.tell-the-assignee.r.the-notice-holds-who-how-many-and-the-table](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The notice holds who assigned, how many rows, the table and a link (decided).
- **read-cap**: n/a, it reads only the one table, for its name and link.
- **same-time**: [legal-review-row.tell-the-assignee.r.each-assign-tells-once](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · Each assign tells the person once (decided).
- **server-check**: [legal-review-row.assign.r.owner-edit-legal-admins-assign-review](../part-10-review-tables/legal-review-row/assign.md) · Only the owner, Edit and Legal Admins assign (decided).
- **time**: [q.legal-review-row-assign-undo](../part-10-review-tables/legal-review-row/assign.md). Open question: An assign is undone within its 10 seconds. Does Undo also take back the Review the assign gave, and the notice already sent?
- **who-may**: n/a, no person starts it; it runs after an assign, which checks who may assign (legal-review-row.assign.r.owner-edit-legal-admins-assign-review).
- **who-receives**: [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email](../part-10-review-tables/legal-review-row/tell-the-assignee.md) · The assignee is told in the app at once, in the digest, and by email (decided).

## 8. Where the screen says something else

- screen.review-assign-menu.person shows: <name> assigned you N rows in <table>. with a link. What really happens: the rows are the person's to review; the link opens the table showing only their rows; the same words come in the app, the email and the digest's review-table section (rule [legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email](../part-10-review-tables/legal-review-row/tell-the-assignee.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.assign.r.owner-edit-legal-admins-assign-review](../part-10-review-tables/legal-review-row/assign.md) · Only the owner, Edit and Legal Admins assign (decided).

## 10. Open questions on the way

- [q.legal-review-notices-and-the-switches](../part-10-review-tables/legal-review-row/tell-the-assignee.md) (one-way door, open): Do a person's notification switches cover review-table notices (assignment, mention, share)? If no answer: wait.
- [q.legal-review-row-assign-notices-at-once](../part-10-review-tables/legal-review-row/tell-the-assignee.md) (one-way door, answered): A person is given rows by two assigns close together, or one assign's call is sent twice. How many notices and emails do they get? If no answer: wait.
- [q.legal-review-row-assigning-yourself](../part-10-review-tables/legal-review-row/tell-the-assignee.md) (one-way door, answered): A person assigns rows to themselves. Are they sent the notice, the email and the digest line? If no answer: wait.
- [q.legal-review-row-assign-undo](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): An assign is undone within its 10 seconds. Does Undo also take back the Review the assign gave, and the notice already sent? If no answer: the rows go back to who had them, the Review given is taken back, and the History says so; the email already sent stays sent.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: book.answer-legal-review-row-unassign
kind: generated
title: What happens when someone does this: Take review table rows back from the person they are assigned to
status: generated
---

# What happens when: Take review table rows back from the person they are assigned to

Action `legal-review-row.unassign`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/unassign.md](../part-10-review-tables/legal-review-row/unassign.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Unassign" on Assign menu (ours: the assign menu, for rows that are assigned); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the removed the assignment (on every answer in the row) kind on Answer history events; the action Share a review table and set who may do what; the action Assign or unassign review table rows by asking Clavia in its chat.
- **Where the code starts it:** `screen.review-assign-menu.unassign`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.assignee → keep; people in legal-review-row.s.assigned → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In the assign menu, **Unassign** takes the rows from the person they are assigned to, one row or many.
The owner, an Edit person or a Legal Admin does it; so does removing a Review person from the table
(legal-review-table.share) and a confirmed chat ask (legal-review-row.assign-from-chat). The person's
edits, verifications and comments on those rows stay, and they are told in the app and by email.
"Assignment removed." follows with Undo.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/unassign.md](../part-10-review-tables/legal-review-row/unassign.md))

## 2. Rules it follows

#### legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned · Unassign is offered for rows that are assigned, and clears them
**When** a person who may assign picks Unassign in the assign menu, **the system shall** offer it only when at least one of the rows is assigned, clear the assignee of each assigned row, write "removed the assignment" in the History of each of their answers, and say legal-review-row.unassign.t.assignment-removed with Undo.
- Status: decided.
- Example legal-review-row.unassign.x.matt-takes-back-nina-rows: Given rows 2 and 5 are Nina's; she verified 2 answers of row 2 and flagged one of row 5. When Matt, who has Edit, ticks both rows, opens Assign and picks Unassign. Then neither row has an assignee; "Assignment removed." shows with Undo; the 2 verifications and the flag stay, by Nina; each answer's History says Matt removed the assignment; Nina's bell shows "Matt Cole unassigned 2 of your rows in Supplier renewals." at once, and the same email reaches her straight away, with a link to the table and no document's name or answer; her grid now says "No rows are assigned to you yet."; read back: Nina reopens the table and has no rows; Grace sees row 2's answers still Verified by Nina.

#### legal-review-row.unassign.r.their-edits-verifications-and-comments-stay · The person's edits, verifications and comments stay
**When** rows are unassigned, **the system shall** keep every edit, verification, flag and comment the person made on their answers, and take from them only the right to review those rows.
- Status: decided.
- Uses the test [legal-review-row.c.is-assigned-to-them](../part-10-review-tables/legal-review-row/00-about.md) (is one of the person's own rows): the row's assignee (legal-review-row.f.assignee) is the person. "Own rows" in the role table means these rows (legal-review-table.c.may-review-the-row)
- Example legal-review-row.unassign.x.matt-takes-back-nina-rows: Given rows 2 and 5 are Nina's; she verified 2 answers of row 2 and flagged one of row 5. When Matt, who has Edit, ticks both rows, opens Assign and picks Unassign. Then neither row has an assignee; "Assignment removed." shows with Undo; the 2 verifications and the flag stay, by Nina; each answer's History says Matt removed the assignment; Nina's bell shows "Matt Cole unassigned 2 of your rows in Supplier renewals." at once, and the same email reaches her straight away, with a link to the table and no document's name or answer; her grid now says "No rows are assigned to you yet."; read back: Nina reopens the table and has no rows; Grace sees row 2's answers still Verified by Nina.
- Example legal-review-row.unassign.x.while-a-rerun-reads: Given a re-run of Notice period is reading every row, a preview waits, and rows 2 and 5 are Nina's. When Grace unassigns rows 2 and 5. Then the re-run goes on and the preview still waits; only the rows' assignee changes; read back: when the re-run ends, Grace reopens the table: rows 2 and 5 have new readings and no assignee.

#### legal-review-row.unassign.r.only-who-may-assign-unassigns · Only the owner, Edit and Legal Admins unassign
**If** a Review or View person tries to unassign rows, their own included, or the table is archived, **then the system shall** show them no Unassign and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-assign](../part-10-review-tables/legal-review-table/00-about.md) (may assign rows): the table is not read only, and the person is the owner, a Legal Admin or Edit. Review and View can't assign or pass rows on
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.unassign.x.nina-cannot-give-rows-back: Given rows 2 and 5 are Nina's; she has Review. When she looks for Unassign, and an unassign of row 2 is sent in her name. Then she has no assign menu and no Unassign; the server refuses the call; row 2 is still hers; read back: Grace reopens the table and row 2's face is Nina's.
- Example legal-review-row.unassign.x.matt-takes-back-nina-rows: Given rows 2 and 5 are Nina's; she verified 2 answers of row 2 and flagged one of row 5. When Matt, who has Edit, ticks both rows, opens Assign and picks Unassign. Then neither row has an assignee; "Assignment removed." shows with Undo; the 2 verifications and the flag stay, by Nina; each answer's History says Matt removed the assignment; Nina's bell shows "Matt Cole unassigned 2 of your rows in Supplier renewals." at once, and the same email reaches her straight away, with a link to the table and no document's name or answer; her grid now says "No rows are assigned to you yet."; read back: Nina reopens the table and has no rows; Grace sees row 2's answers still Verified by Nina.

#### legal-review-row.unassign.r.undo-gives-the-rows-back-to-them · Undo gives the rows back to the person
**When** the person presses Undo on Assignment removed within its 10 seconds, **the system shall** assign each row back to the person who had it, and write that in each answer's History.
- Status: decided.
- Example legal-review-row.unassign.x.matt-takes-back-nina-rows: Given rows 2 and 5 are Nina's; she verified 2 answers of row 2 and flagged one of row 5. When Matt, who has Edit, ticks both rows, opens Assign and picks Unassign. Then neither row has an assignee; "Assignment removed." shows with Undo; the 2 verifications and the flag stay, by Nina; each answer's History says Matt removed the assignment; Nina's bell shows "Matt Cole unassigned 2 of your rows in Supplier renewals." at once, and the same email reaches her straight away, with a link to the table and no document's name or answer; her grid now says "No rows are assigned to you yet."; read back: Nina reopens the table and has no rows; Grace sees row 2's answers still Verified by Nina.

#### legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email · The person whose rows are taken back is told in the app and by email
**When** rows are unassigned, **the system shall** tell the person who had them, in the app at once and by email straight away, with legal-review-row.unassign.t.unassigned-n-of-your-rows and a link that opens the table, holding nothing more: never a document's name or words, an answer or a comment; their rows leave their progress line and review mode's queue live.
- Status: decided.
- Example legal-review-row.unassign.x.matt-takes-back-nina-rows: Given rows 2 and 5 are Nina's; she verified 2 answers of row 2 and flagged one of row 5. When Matt, who has Edit, ticks both rows, opens Assign and picks Unassign. Then neither row has an assignee; "Assignment removed." shows with Undo; the 2 verifications and the flag stay, by Nina; each answer's History says Matt removed the assignment; Nina's bell shows "Matt Cole unassigned 2 of your rows in Supplier renewals." at once, and the same email reaches her straight away, with a link to the table and no document's name or answer; her grid now says "No rows are assigned to you yet."; read back: Nina reopens the table and has no rows; Grace sees row 2's answers still Verified by Nina.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading running or waiting over the rows goes on.
  - Rule [legal-review-row.unassign.r.their-edits-verifications-and-comments-stay](../part-10-review-tables/legal-review-row/unassign.md) · The person's edits, verifications and comments stay (its words are above).
- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record and their role on the table are not touched; only the rows' link to them is cleared, and they are told in the app and by email (legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email).
  - Rule [legal-review-row.unassign.r.their-edits-verifications-and-comments-stay](../part-10-review-tables/legal-review-row/unassign.md) · The person's edits, verifications and comments stay (its words are above).
  - Rule [legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email](../part-10-review-tables/legal-review-row/unassign.md) · The person whose rows are taken back is told in the app and by email (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **clear**. The person no longer has those rows to review; what they did on them stays.
  - Rule [legal-review-row.unassign.r.their-edits-verifications-and-comments-stay](../part-10-review-tables/legal-review-row/unassign.md) · The person's edits, verifications and comments stay (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- removed the assignment (on every answer in the row) (kind.legal-review-answer-event.removed-the-assignment): the removed the assignment (on every answer in the row) kind on Answer history events. Home: [kind.legal-review-answer-event.removed-the-assignment](../part-10-review-tables/kinds-legal-review-answer-event.md).

History types it writes, and the triggers that listen to them:

- removed the assignment (on every answer in the row) (kind.legal-review-answer-event.removed-the-assignment). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. The values in bold are contract terms read from the document, not personal data. What a line copies and how long it stays is dec.2026-11-30.answer-history-lives-as-long-as-the-answer; where it is stored is the developers'. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer, erased with the row, the column or the table (dec.2026-11-30.answer-history-lives-as-long-as-the-answer).
- A person's history row of type removed the assignment (on every answer in the row) (kind.legal-review-answer-event.removed-the-assignment); see [kind.legal-review-answer-event.removed-the-assignment](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **changed-while-open**: [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- **copy**: n/a, a duplicate copies no assignment (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-row.assign.r.an-assignee-who-loses-the-table](../part-10-review-tables/legal-review-row/assign.md) · An assignee who can no longer open the table loses their rows (unknown; open: q.legal-review-row-assignee-loses-access).
- **empty-input**: [legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned](../part-10-review-tables/legal-review-row/unassign.md) · Unassign is offered for rows that are assigned, and clears them (decided).
- **input-while-busy**: n/a, nothing is sent out, and the menu closes on Unassign; a second press finds no row assigned.
- **outside**: [legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email](../part-10-review-tables/legal-review-row/unassign.md) · The person whose rows are taken back is told in the app and by email (decided).
- **outside-must-not-hold**: [legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email](../part-10-review-tables/legal-review-row/unassign.md) · The person whose rows are taken back is told in the app and by email (decided).
- **outside-value**: [legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email](../part-10-review-tables/legal-review-row/unassign.md) · The person whose rows are taken back is told in the app and by email (decided).
- **read-cap**: n/a, it reads only the table, to check who may unassign; it acts on the rows picked.
- **same-time**: [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- **server-check**: [legal-review-row.unassign.r.only-who-may-assign-unassigns](../part-10-review-tables/legal-review-row/unassign.md) · Only the owner, Edit and Legal Admins unassign (decided).
- **time**: [legal-review-row.unassign.r.undo-gives-the-rows-back-to-them](../part-10-review-tables/legal-review-row/unassign.md) · Undo gives the rows back to the person (decided).
- **who-may**: [legal-review-row.unassign.r.only-who-may-assign-unassigns](../part-10-review-tables/legal-review-row/unassign.md) · Only the owner, Edit and Legal Admins unassign (decided).

## 8. Where the screen says something else

- screen.review-assign-menu.unassign shows: <name> unassigned N of your rows in <table>. with a link. What really happens: the rows are no longer the person's to review; the link opens the table; the same words come in the app and in the email (rule [legal-review-row.unassign.r.the-person-is-told-in-the-app-and-by-email](../part-10-review-tables/legal-review-row/unassign.md)).
- screen.review-assign-menu.unassign shows: Assignment removed. Undo. What really happens: the rows have no assignee; the person's work on them stays; Undo (screen.review-toast.undo) within 10 seconds gives them back (rule [legal-review-row.unassign.r.unassign-for-the-rows-that-are-assigned](../part-10-review-tables/legal-review-row/unassign.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-row.assign.r.an-assignee-who-loses-the-table](../part-10-review-tables/legal-review-row/assign.md) · An assignee who can no longer open the table loses their rows (unknown; open: q.legal-review-row-assignee-loses-access).

## 10. Open questions on the way

- [q.legal-review-row-unassign-tells-the-person](../part-10-review-tables/legal-review-row/unassign.md) (one-way door, answered): Rows are taken back from the person they were assigned to. Is that person told? If no answer: wait.
- [q.legal-review-row-assignee-loses-access](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): The request unassigns rows only when a Review person is removed, but the owner, an Edit person or a Legal Admin may hold rows too. A person with assigned rows can no longer open the table some other way (an Edit person or Legal Admin taken off the share list, a Legal Admin who is no longer one and is not shared, or a person whose side changes to Non-legal). What happens to their rows? If no answer: their rows are unassigned and they leave the table.
- [q.legal-review-row-two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): Two people assign the same row to different people at the same moment. Who has it? If no answer: the later save wins, both see it live, and only the final assignee is told.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: book.answer-legal-review-row-assign-from-chat
kind: generated
title: What happens when someone does this: Assign or unassign review table rows by asking Clavia in its chat
status: generated
---

# What happens when: Assign or unassign review table rows by asking Clavia in its chat

Action `legal-review-row.assign-from-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/assign-from-chat.md](../part-10-review-tables/legal-review-row/assign-from-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the assigned the row to <name> (on every answer in the row) kind on Answer history events; the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with; the Gives work or access (assign rows, and the Review it may give): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card; the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables; the 5. Assigning rows kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`, `screen.question-card.option`.
- **Its own rules:** 6 (5 decided, 1 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.assignee → keep; people in legal-review-row.s.assigned → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin asks Clavia, in the table's chat, to give rows to a person
("Assign the Brightline rows to Grace", "give Priya the ones renewing in December") or to take a
person's rows back ("Unassign Grace's rows"). Clavia finds the rows meant and asks first with a
confirm card. On **Assign** the rows are assigned as the assign menu assigns them
(legal-review-row.assign), with Review given when the person lacks it and the person told
(legal-review-row.tell-the-assignee); an unassign card's answer starts legal-review-row.unassign.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/assign-from-chat.md](../part-10-review-tables/legal-review-row/assign-from-chat.md))

## 2. Rules it follows

#### legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya · Clavia lists the rows on a confirm card before it assigns them
**When** a person who may assign asks in the table's chat to give rows to a Legal person, **the system shall** find the rows of the open table that the words name, by document name or counterparty or by their answers, and ask with the confirm card legal-review-row.assign-from-chat.t.assign-n-rows-card listing them, with Assign and Cancel, adding "<name> gets Review." when the person has less than Review, and assign nothing before the answer.
- Status: decided.
- Uses the test [legal-review-table.c.may-assign](../part-10-review-tables/legal-review-table/00-about.md) (may assign rows): the table is not read only, and the person is the owner, a Legal Admin or Edit. Review and View can't assign or pass rows on
- Example legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones: Given Grace owns "Supplier renewals"; 6 rows have a Renewal date in December 2026, one of them Nina's; Priya Rao, a Legal Junior, is not on the table. When Grace types "give Priya the ones renewing in December" and picks Assign on the card. Then the card asked "Assign 6 rows to Priya Rao?", listed the 6, and said "Priya Rao gets Review."; Priya has Review and the 6 rows; Nina's row is no longer hers; "6 rows assigned to Priya Rao, who now has Review." shows with Undo; Priya is told in the app and by email; read back: Priya opens the table from her notice and sees the 6 rows as hers.

#### legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does · Assign on the card assigns as the assign menu does
**When** the person picks Assign on the card, **the system shall** give the person Review if they lack it (legal-review-table.share), assign the listed rows to them as legal-review-row.assign.r.row-assignee-time-can-anyone-table says, record it in each answer's History, start legal-review-row.tell-the-assignee, and say legal-review-row.assign.t.n-rows-assigned (or legal-review-row.assign.t.who-now-has-review) with Undo.
- Status: decided.
- Example legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones: Given Grace owns "Supplier renewals"; 6 rows have a Renewal date in December 2026, one of them Nina's; Priya Rao, a Legal Junior, is not on the table. When Grace types "give Priya the ones renewing in December" and picks Assign on the card. Then the card asked "Assign 6 rows to Priya Rao?", listed the 6, and said "Priya Rao gets Review."; Priya has Review and the 6 rows; Nina's row is no longer hers; "6 rows assigned to Priya Rao, who now has Review." shows with Undo; Priya is told in the app and by email; read back: Priya opens the table from her notice and sees the 6 rows as hers.
- Example legal-review-row.assign-from-chat.x.while-a-reading-runs: Given a re-run of Renewal date is reading and a preview waits behind it. When Grace confirms "Assign 6 rows to Priya Rao?". Then the rows are Priya's at once; the re-run goes on and the preview still waits; read back: when the re-run ends, Priya reopens the table and the 6 rows are hers with their new answers.

#### legal-review-row.assign-from-chat.r.unassign-grace-rows-card-unassign-rows · Unassigning by chat asks first, then unassigns
**When** a person who may assign asks Clavia to take a person's rows back, **the system shall** ask with the card legal-review-row.assign-from-chat.t.unassign-n-rows-card, and on its yes unassign those rows (legal-review-row.unassign).
- Status: decided.
- Uses the test [legal-review-table.c.may-assign](../part-10-review-tables/legal-review-table/00-about.md) (may assign rows): the table is not read only, and the person is the owner, a Legal Admin or Edit. Review and View can't assign or pass rows on
- Example legal-review-row.assign-from-chat.x.matt-takes-back-grace-rows: Given Grace has 4 rows assigned to her on a table Matt has Edit on. When Matt types "Unassign Grace's rows" and says yes on the card. Then the card asked "Unassign 4 rows from Grace Lee?"; the 4 rows have no assignee and "Assignment removed." shows with Undo; read back: Grace reopens the table and has no rows assigned to her.

#### legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal · A Non-legal person cannot be given rows
**If** the person named is not on the Legal side, **then the system shall** show no card, assign nothing, and say legal-review-row.assign-from-chat.t.isnt-on-the-legal-team.
- Status: decided.
- Example legal-review-row.assign-from-chat.x.not-to-sam: Given Sam Ortiz is in Finance, Non-legal. When Grace types "assign the Kestrel rows to Sam". Then Clavia says "Sam Ortiz isn't on the Legal team, so they can't be given rows." and shows no card; read back: the Kestrel rows keep their assignees when Grace reopens the table.
- Example legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones: Given Grace owns "Supplier renewals"; 6 rows have a Renewal date in December 2026, one of them Nina's; Priya Rao, a Legal Junior, is not on the table. When Grace types "give Priya the ones renewing in December" and picks Assign on the card. Then the card asked "Assign 6 rows to Priya Rao?", listed the 6, and said "Priya Rao gets Review."; Priya has Review and the 6 rows; Nina's row is no longer hers; "6 rows assigned to Priya Rao, who now has Review." shows with Undo; Priya is told in the app and by email; read back: Priya opens the table from her notice and sees the 6 rows as hers.

#### legal-review-row.assign-from-chat.r.owner-edit-legal-admin · Only the owner, Edit and Legal Admins assign by chat
**If** a Review person asks Clavia to assign or unassign rows, their own included, or the table is archived, **then the system shall** show no card, change nothing, say conv.review-table-chat.x.review-beyond-own-rows or conv.review-table-chat.x.archived-restore-it-to-change-it, and refuse such an assign on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-assign](../part-10-review-tables/legal-review-table/00-about.md) (may assign rows): the table is not read only, and the person is the owner, a Legal Admin or Edit. Review and View can't assign or pass rows on
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.assign-from-chat.x.nina-asks-to-pass-rows-on: Given Nina has Review with rows 2 and 5. When she types "give my rows to Priya". Then Clavia shows no card, changes nothing and says she can change only her rows and Grace or someone with Edit can change the rest; read back: Grace reopens the table and rows 2 and 5 are still Nina's.
- Example legal-review-row.assign-from-chat.x.grace-gives-priya-the-december-ones: Given Grace owns "Supplier renewals"; 6 rows have a Renewal date in December 2026, one of them Nina's; Priya Rao, a Legal Junior, is not on the table. When Grace types "give Priya the ones renewing in December" and picks Assign on the card. Then the card asked "Assign 6 rows to Priya Rao?", listed the 6, and said "Priya Rao gets Review."; Priya has Review and the 6 rows; Nina's row is no longer hers; "6 rows assigned to Priya Rao, who now has Review." shows with Undo; Priya is told in the app and by email; read back: Priya opens the table from her notice and sees the 6 rows as hers.

#### legal-review-row.assign-from-chat.r.a-name-that-fits-several · A name that fits several people, or no one, is asked about
**If** the name fits several Legal people, or none, **then the system shall** assign nothing yet and ask with the question card which person is meant, listing those it fits, or say it found no one by that name.
- Status: unknown; open: q.legal-review-row-assign-from-chat-which-person.
- Example legal-review-row.assign-from-chat.x.two-graces: Given two Legal people are called Grace: Grace Lee and Grace Park. When Matt types "assign the Brightline rows to Grace". Then Clavia asks on the question card which Grace is meant, listing both; read back: until he answers, the Brightline rows keep their assignees.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading running or waiting over the rows goes on.
  - Rule [legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does](../part-10-review-tables/legal-review-row/assign-from-chat.md) · Assign on the card assigns as the assign menu does (its words are above).
- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person's user record is not touched; the rows store their id, and they may be given Review on the table.
  - Rule [legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does](../part-10-review-tables/legal-review-row/assign-from-chat.md) · Assign on the card assigns as the assign menu does (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **clear**. A listed row's earlier assignee loses it, keeping their work on it.
  - Rule [legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does](../part-10-review-tables/legal-review-row/assign-from-chat.md) · Assign on the card assigns as the assign menu does (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- assigned the row to <name> (on every answer in the row) (kind.legal-review-answer-event.assigned): the assigned the row to <name> (on every answer in the row) kind on Answer history events. Home: [kind.legal-review-answer-event.assigned](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review): the Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet kind on Roles a review table is shared with. Home: [kind.legal-review-share-role.review](../part-10-review-tables/kinds-legal-review-share-role.md).
- Gives work or access (assign rows, and the Review it may give): the confirm card first, then Undo (kind.review-chat-change.gives-work-or-access): the Gives work or access (assign rows, and the Review it may give): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.gives-work-or-access](../part-10-review-tables/kinds-review-chat-change.md).
- Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed (kind.review-table-card.confirm-card): the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.confirm-card](../part-10-review-tables/kinds-review-table-card.md).
- 5. Assigning rows (kind.review-table-message.assign-rows): the 5. Assigning rows kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.assign-rows](../part-10-review-tables/kinds-review-table-message.md).

History types it writes, and the triggers that listen to them:

- assigned the row to <name> (on every answer in the row) (kind.legal-review-answer-event.assigned). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

- A person's history row of type assigned the row to <name> (on every answer in the row) (kind.legal-review-answer-event.assigned); see [kind.legal-review-answer-event.assigned](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **bad-input**: [legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal](../part-10-review-tables/legal-review-row/assign-from-chat.md) · A Non-legal person cannot be given rows (decided).
- **changed-while-open**: [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- **confirm-first**: [legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya](../part-10-review-tables/legal-review-row/assign-from-chat.md) · Clavia lists the rows on a confirm card before it assigns them (decided).
- **copy**: n/a, a duplicate copies no assignment (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-row.assign.r.an-assignee-who-loses-the-table](../part-10-review-tables/legal-review-row/assign.md) · An assignee who can no longer open the table loses their rows (unknown; open: q.legal-review-row-assignee-loses-access).
- **empty-input**: [legal-review-row.assign-from-chat.r.a-name-that-fits-several](../part-10-review-tables/legal-review-row/assign-from-chat.md) · A name that fits several people, or no one, is asked about (unknown; open: q.legal-review-row-assign-from-chat-which-person).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: n/a, the assign sends nothing itself; telling the person is legal-review-row.tell-the-assignee, and Clavia reads the ask as every chat turn does.
- **read-cap**: n/a, Clavia looks at every row of the open table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and the card lists every row it will assign.
- **same-time**: [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- **server-check**: [legal-review-row.assign-from-chat.r.owner-edit-legal-admin](../part-10-review-tables/legal-review-row/assign-from-chat.md) · Only the owner, Edit and Legal Admins assign by chat (decided).
- **time**: [legal-review-row.assign.r.undo-gives-the-rows-back](../part-10-review-tables/legal-review-row/assign.md) · Undo gives the rows back to who had them (unknown; open: q.legal-review-row-assign-undo).
- **who-may**: [legal-review-row.assign-from-chat.r.owner-edit-legal-admin](../part-10-review-tables/legal-review-row/assign-from-chat.md) · Only the owner, Edit and Legal Admins assign by chat (decided).

## 8. Where the screen says something else

- screen.question-card.option shows: Assign N rows to <name>? listing them, with <name> gets Review. when they lack it, Assign · Cancel. What really happens: nothing changes until Assign; Assign gives Review when the card says so, assigns the rows and tells the person (rule [legal-review-row.assign-from-chat.r.assign-brightline-rows-grace-give-priya](../part-10-review-tables/legal-review-row/assign-from-chat.md)).
- screen.question-card.option shows: Unassign N rows from <name>?. What really happens: a yes takes the rows from the person, keeping their work on them (rule [legal-review-row.assign-from-chat.r.unassign-grace-rows-card-unassign-rows](../part-10-review-tables/legal-review-row/assign-from-chat.md)).
- screen.composer.send shows: <Name> isn't on the Legal team, so they can't be given rows.. What really happens: nothing is assigned; only Legal people can be on a review table (rule [legal-review-row.assign-from-chat.r.non-legal-person-name-isnt-legal](../part-10-review-tables/legal-review-row/assign-from-chat.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.assign.r.two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) · Two assigns of one row at once: the later wins (unknown; open: q.legal-review-row-two-assigns-at-once).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-row.assign.r.an-assignee-who-loses-the-table](../part-10-review-tables/legal-review-row/assign.md) · An assignee who can no longer open the table loses their rows (unknown; open: q.legal-review-row-assignee-loses-access).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-row.assign.r.undo-gives-the-rows-back](../part-10-review-tables/legal-review-row/assign.md) · Undo gives the rows back to who had them (unknown; open: q.legal-review-row-assign-undo).

## 10. Open questions on the way

- [q.legal-review-row-assign-from-chat-which-person](../part-10-review-tables/legal-review-row/assign-from-chat.md) (two-way door, open): A person asks Clavia to assign rows to a name that fits several Legal people, or none. What does Clavia do? If no answer: asks on the question card which person is meant, listing them (Something else to type another); with none, says it couldn't find a Legal person called <name>.
- [q.legal-review-row-assign-undo](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): An assign is undone within its 10 seconds. Does Undo also take back the Review the assign gave, and the notice already sent? If no answer: the rows go back to who had them, the Review given is taken back, and the History says so; the email already sent stays sent.
- [q.legal-review-row-assignee-loses-access](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): The request unassigns rows only when a Review person is removed, but the owner, an Edit person or a Legal Admin may hold rows too. A person with assigned rows can no longer open the table some other way (an Edit person or Legal Admin taken off the share list, a Legal Admin who is no longer one and is not shared, or a person whose side changes to Non-legal). What happens to their rows? If no answer: their rows are unassigned and they leave the table.
- [q.legal-review-row-two-assigns-at-once](../part-10-review-tables/legal-review-row/assign.md) (two-way door, open): Two people assign the same row to different people at the same moment. Who has it? If no answer: the later save wins, both see it live, and only the final assignee is told.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

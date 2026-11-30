---
id: book.answer-legal-review-chat-point-to-the-control
kind: generated
title: What happens when someone does this: Say where the control is, for what Clavia does not do (verify, flag, share, export, save, archive, delete)
status: generated
---

# What happens when: Say where the control is, for what Clavia does not do (verify, flag, share, export, save, archive, delete)

Action `legal-review-chat.point-to-the-control`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/point-to-the-control.md](../part-10-review-tables/legal-review-chat/point-to-the-control.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 9. Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 10 (8 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person asks Clavia to verify, unverify, flag or remove a flag, share, export, save as a template,
archive, restore or delete, accept or reject a re-run's new reading, or add reminders, charts or send an email (row 9
of kind.review-table-message). Clavia does none of it (conv.review-table-chat.r.verify-unverify-flag-remove-flag-own,
conv.review-table-chat.r.share-change-roles-export-save-template) and says in one line where the control is. These
asks never become columns. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/point-to-the-control.md](../part-10-review-tables/legal-review-chat/point-to-the-control.md))

## 2. Rules it follows

#### legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify · Verify or flag asked: where Verify and Flag are, and Start review
**When** a person asks Clavia to verify or unverify answers, **the system shall** reply with legal-review-chat.point-to-the-control.t.verifying-is-for-you; **when** they ask it to flag or remove a flag, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-flag; in both cases no review state changes, and Clavia may offer Start review or filter the table to the answers in question (legal-review-view.change-from-chat).
- Status: decided.
- Example legal-review-chat.point-to-the-control.x.verify-all-brightline: Given Brightline Hosting's 6 answers in Supplier renewals are not yet verified. When Matt Rivera sends "verify all the Brightline answers", then "flag the risky ones". Then Clavia replies Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view. and may offer Start review; then …use Flag on the answer.; the 6 answers stay not yet verified and none is flagged; no column is added.

#### legal-review-chat.point-to-the-control.r.share-use-share-top-table-add · Share asked: use Share at the top of the table
**When** a person who may share the table (legal-review-table.c.may-share) asks Clavia to share it with someone, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-share, naming the person, and the role words when the person gave them; nobody is added. A person who may not share is answered by legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not.
- Status: decided.
- Uses the test [legal-review-table.c.may-share](../part-10-review-tables/legal-review-table/00-about.md) (may share): the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner
- Example legal-review-chat.point-to-the-control.x.share-export-and-save: Given Grace Coleman owns Supplier renewals. When Grace sends "share this with Priya as Review", "export table excel", then "save this as a template". Then the replies are Use Share at the top of the table to add Priya as Review., Use Share › Export at the top of the table, or tick rows and use Export. and Use Save › Save as template at the top of the table.; Priya is not added, nothing is exported or saved, and no Export table excel column appears.

#### legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not · Share or save as template asked by someone who may not: who can
**If** someone without legal-review-table.c.may-share asks Clavia to share the table, or someone without legal-review-table.c.may-rename-duplicate-and-save asks it to save the table as a template, **then the system shall** point to no control and reply in the role words of conv.review-table-chat.x.not-allowed-by-role, their job named as share it or save it as a template and the owner named; nothing is shared or saved. On an archived table the archived words answer instead (conv.review-table-chat.r.archived-owner-legal-admins-clavia-still).
- Status: unknown; open: q.legal-review-chat-share-or-save-words-for-review.
- Uses the test [legal-review-table.c.may-share](../part-10-review-tables/legal-review-table/00-about.md) (may share): the table is not read only, and the person is the owner, a Legal Admin or Edit. Edit people may give any role, Edit included; nobody may remove or change the owner
- Uses the test [legal-review-table.c.may-rename-duplicate-and-save](../part-10-review-tables/legal-review-table/00-about.md) (may rename, duplicate and save as template): the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only. Whether Duplicate is offered on an archived table is q.legal-review-table-duplicate-an-archived-table
- Example legal-review-chat.point-to-the-control.x.lena-asks-to-share-and-save: Given Grace Coleman owns Supplier renewals; Lena Ortiz has Review on it, so she sees no Share or Save at the top of the table. When Lena sends "share this with Omar", then "save this as a template". Then Clavia never replies Use Share at the top of the table to add Omar. or Use Save › Save as template at the top of the table.; what it replies waits on q.legal-review-chat-share-or-save-words-for-review; with the recommended answer, Only people who can edit this table can share it. Grace Coleman or someone with Edit can., then the same with save it as a template; Omar is not added and no template is saved.

#### legal-review-chat.point-to-the-control.r.export-use-share-export-top-table · Export asked: use Share › Export, or tick rows and Export
**When** a person asks Clavia to export the table, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-export; nothing is exported.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-chat.point-to-the-control.x.share-export-and-save: Given Grace Coleman owns Supplier renewals. When Grace sends "share this with Priya as Review", "export table excel", then "save this as a template". Then the replies are Use Share at the top of the table to add Priya as Review., Use Share › Export at the top of the table, or tick rows and use Export. and Use Save › Save as template at the top of the table.; Priya is not added, nothing is exported or saved, and no Export table excel column appears.

#### legal-review-chat.point-to-the-control.r.save-template-use-save-save-template · Save as template asked: use Save › Save as template
**When** a person who may save the table as a template (legal-review-table.c.may-rename-duplicate-and-save) asks Clavia to, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-save-as-template; no template is saved. A person who may not is answered by legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not.
- Status: decided.
- Uses the test [legal-review-table.c.may-rename-duplicate-and-save](../part-10-review-tables/legal-review-table/00-about.md) (may rename, duplicate and save as template): the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only. Whether Duplicate is offered on an archived table is q.legal-review-table-duplicate-an-archived-table
- Example legal-review-chat.point-to-the-control.x.share-export-and-save: Given Grace Coleman owns Supplier renewals. When Grace sends "share this with Priya as Review", "export table excel", then "save this as a template". Then the replies are Use Share at the top of the table to add Priya as Review., Use Share › Export at the top of the table, or tick rows and use Export. and Use Save › Save as template at the top of the table.; Priya is not added, nothing is exported or saved, and no Export table excel column appears.

#### legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row · Archive, restore or delete asked: the list row's ⋯, or who can
**When** a person who may archive and delete the table (legal-review-table.c.may-archive-and-delete) asks Clavia to archive or delete it, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-the-list-row; **if** the person may not, **then the system shall** reply with legal-review-chat.point-to-the-control.t.only-owner-or-admin, naming the owner; nothing is archived or deleted. Restore asked of an archived table is legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table.
- Status: decided.
- Uses the test [legal-review-table.c.may-archive-and-delete](../part-10-review-tables/legal-review-table/00-about.md) (may archive, restore and delete): the person is the owner or a Legal Admin (legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin), in either status. Never Edit, Review or View
- Example legal-review-chat.point-to-the-control.x.archive-asked-by-two: Given Grace owns Supplier renewals; Matt has Edit. When Grace, then Matt, sends "archive this table". Then Grace gets Use ⋯ on this table’s row in the Review Tables list: Archive or Delete.; Matt gets Only Grace Coleman or a Legal Admin can archive or delete this table.; the table stays Active.

#### legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table · Restore asked: the list row's ⋯, with Restore named
**When** the owner or a Legal Admin asks Clavia to restore an archived table, **the system shall** reply Use ⋯ on this table’s row in the Review Tables list: Restore or Delete., and restore nothing.
- Status: unknown; open: q.legal-review-chat-restore-pointer-words.
- Uses the test [legal-review-table.c.may-archive-and-delete](../part-10-review-tables/legal-review-table/00-about.md) (may archive, restore and delete): the person is the owner or a Legal Admin (legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin), in either status. Never Edit, Review or View
- Example legal-review-chat.point-to-the-control.x.grace-asks-to-restore: Given Grace Coleman owns Supplier renewals, which is Archived. When Grace opens it with its chat and sends "restore this table". Then the table stays Archived; the words wait on q.legal-review-chat-restore-pointer-words; with the recommended answer, Use ⋯ on this table’s row in the Review Tables list: Restore or Delete..

#### legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons · Accept or reject a re-run: the person's choice, on the answer
**When** a person asks Clavia to accept or reject a re-run's new reading, **the system shall** reply with legal-review-chat.point-to-the-control.t.open-the-answer-and-use-accept-or-reject and leave the waiting reading as it is (legal-review-answer.f.waiting-reading), as verifying is the person's act.
- Status: decided.
- Example legal-review-chat.point-to-the-control.x.accept-the-new-ones: Given a re-run of Notice period left 1 verified answer waiting for Accept or Reject. When Matt sends "accept the new reading". Then Clavia replies Open the answer and use Accept or Reject under it.; the answer still waits, its old value shown.

#### legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant · Calendar, reminders, charts or emails sent: Clavia can list or draft instead
**When** a person asks Clavia to add a calendar entry or reminder, make a chart, or send an email for them, **the system shall** reply with legal-review-chat.point-to-the-control.t.cant-send-anything, and send and add nothing.
- Status: decided.
- Example legal-review-chat.point-to-the-control.x.remind-me-in-december: Given 4 notice deadlines in Supplier renewals fall in December. When Matt sends "remind me in December and email Kestrel". Then Clavia replies I can’t add reminders or send anything. I can list the dates, or draft the email for you to send.; no reminder is set and no email leaves the app.

#### legal-review-chat.point-to-the-control.r.these-never-become-columns-fixes-prototype · These asks never become columns
**If** a message asks for any of the actions on this page, **then the system shall** never add or offer a column for it (no Export table excel column).
- Status: decided.
- Example legal-review-chat.point-to-the-control.x.share-export-and-save: Given Grace Coleman owns Supplier renewals. When Grace sends "share this with Priya as Review", "export table excel", then "save this as a template". Then the replies are Use Share at the top of the table to add Priya as Review., Use Share › Export at the top of the table, or tick rows and use Export. and Use Save › Save as template at the top of the table.; Priya is not added, nothing is exported or saved, and no Export table excel column appears.
- Example legal-review-chat.point-to-the-control.x.verify-all-brightline: Given Brightline Hosting's 6 answers in Supplier renewals are not yet verified. When Matt Rivera sends "verify all the Brightline answers", then "flag the risky ones". Then Clavia replies Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view. and may offer Start review; then …use Flag on the answer.; the 6 answers stay not yet verified and none is flagged; no column is added.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 9. Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete (kind.review-table-message.action-clavia-doesnt-do): the 9. Actions Clavia doesn't do: verify, flag, share, export, save as template, archive, delete kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.action-clavia-doesnt-do](../part-10-review-tables/kinds-review-table-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- **empty-input**: n/a, an empty box cannot be sent (chat-thread.ask).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant](../part-10-review-tables/legal-review-chat/point-to-the-control.md) · Calendar, reminders, charts or emails sent: Clavia can list or draft instead (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it reads the asker's role and the owner's name, never a list of rows.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, a reminder is never set, so no date is kept.
- **who-may**: [legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row](../part-10-review-tables/legal-review-chat/point-to-the-control.md) · Archive, restore or delete asked: the list row's ⋯, or who can (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view.. What really happens: nothing is verified; Verify is on the cell card (screen.review-cell-card.verify) and Verify all in the document view (screen.review-document-view.verify-all) (rule [legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: …use Flag on the answer.. What really happens: nothing is flagged; Flag is on the cell card (screen.review-cell-card.flag); the request gives only the end of the sentence, which follows Verifying's first words (rule [legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: Use Share at the top of the table to add <name>.. What really happens: nobody is added; Share is in the table header (screen.review-table.share), shown to those who may share (rule [legal-review-chat.point-to-the-control.r.share-use-share-top-table-add](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: Use Share › Export at the top of the table, or tick rows and use Export.. What really happens: nothing is exported; the Export tab is screen.review-share-box.tab-export, and the ticked rows' Export is screen.review-selection-bar.export (rule [legal-review-chat.point-to-the-control.r.export-use-share-export-top-table](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: Use Save › Save as template at the top of the table.. What really happens: no template is saved; the control is screen.review-table.save-as-template (rule [legal-review-chat.point-to-the-control.r.save-template-use-save-save-template](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: Use ⋯ on this table’s row in the Review Tables list: Archive or Delete.. What really happens: nothing changes; the row's ⋯ is screen.review-tables-list.row-more, with Archive (screen.review-tables-list.row-archive) and Delete (screen.review-tables-list.row-delete) (rule [legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: Only <owner> or a Legal Admin can archive or delete this table.. What really happens: said to anyone else who asks; nothing changes (rule [legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: Open the answer and use Accept or Reject under it.. What really happens: the waiting reading stays; Accept and Reject are on the cell card (screen.review-cell-card.accept, screen.review-cell-card.reject) (rule [legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).
- screen.bot-turn shows: I can’t add reminders or send anything. I can list the dates, or draft the email for you to send.. What really happens: nothing is sent or set; asking to list the dates is legal-review-chat.answer-dates-and-order, and a draft is legal-review-chat.draft (rule [legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant](../part-10-review-tables/legal-review-chat/point-to-the-control.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review](../conventions/review-table-chat.md) · A deleted table leaves its chat, and Clavia says it was deleted (decided; open: q.conv-review-table-chat-deleted-table-reply).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.conv-review-table-chat-deleted-table-reply](../conventions/review-table-chat.md) (two-way door, open): Asked about a table of the chat that was deleted, what exactly does Clavia say? If no answer: <table> was deleted, so I can't answer from it..
- [q.legal-review-chat-restore-pointer-words](../part-10-review-tables/legal-review-chat/point-to-the-control.md) (two-way door, open): The owner of an archived table asks Clavia to restore it. The request's pointer is Use ⋯ on this table’s row in the Review Tables list: Archive or Delete., but an archived table's row offers Restore and Delete. What does Clavia say? If no answer: Use ⋯ on this table’s row in the Review Tables list: Restore or Delete..
- [q.legal-review-chat-share-or-save-words-for-review](../part-10-review-tables/legal-review-chat/point-to-the-control.md) (two-way door, open): A Review person asks Clavia to share the table, or to save it as a template. They cannot see Share or Save, and B14's Not allowed by role words name only adding columns or documents and changing columns or instructions. What does Clavia reply? If no answer: B14's role words with the job named: Only people who can edit this table can share it (or save it as a template). <Owner> or someone with Edit can..
- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

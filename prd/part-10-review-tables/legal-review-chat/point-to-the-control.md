---
id: legal-review-chat.point-to-the-control
kind: action
thing: legal-review-chat
verb: domain
title: Say where the control is, for what Clavia does not do (verify, flag, share, export, save, archive, delete)
feature: feat.review-table-chat.scope.points-to-the-control
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Say where the control is, for what Clavia does not do

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-point-to-the-control.md](../../answers/legal-review-chat-point-to-the-control.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person asks Clavia to verify, unverify, flag or remove a flag, share, export, save as a template,
archive, restore or delete, accept or reject a re-run's new reading, or add reminders, charts or send an email (row 9
of kind.review-table-message). Clavia does none of it (conv.review-table-chat.r.verify-unverify-flag-remove-flag-own,
conv.review-table-chat.r.share-change-roles-export-save-template) and says in one line where the control is. These
asks never become columns. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify · Verify or flag asked: where Verify and Flag are, and Start review
**When** a person asks Clavia to verify or unverify answers, **the system shall** reply with legal-review-chat.point-to-the-control.t.verifying-is-for-you; **when** they ask it to flag or remove a flag, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-flag; in both cases no review state changes, and Clavia may offer Start review or filter the table to the answers in question (legal-review-view.change-from-chat).

```rule
id: legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify
ears: event
uses: [legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
level: main
status: decided
decision: dec.2026-11-30.clavia-never-verifies
questions: []
examples: [legal-review-chat.point-to-the-control.x.verify-all-brightline]
sources:
  - pm:request-2026-11-30-review-tables.md "Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view."
  - pm:request-2026-11-30-review-tables.md "…use Flag on the answer."
  - pm:request-2026-11-30-review-tables.md " Clavia may offer **Start review** or filter to the answers in question."
```

#### legal-review-chat.point-to-the-control.r.share-use-share-top-table-add · Share asked: use Share at the top of the table
**When** a person who may share the table (legal-review-table.c.may-share) asks Clavia to share it with someone, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-share, naming the person, and the role words when the person gave them; nobody is added. A person who may not share is answered by legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not.

```rule
id: legal-review-chat.point-to-the-control.r.share-use-share-top-table-add
ears: event
uses: [legal-review-table.f.people, legal-review-table.c.may-share]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.point-to-the-control.x.share-export-and-save]
sources:
  - pm:request-2026-11-30-review-tables.md "Use Share at the top of the table to add <name>."
  - pm:request-2026-11-30-review-tables.md " (with the role words when given)."
```

#### legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not · Share or save as template asked by someone who may not: who can
**If** someone without legal-review-table.c.may-share asks Clavia to share the table, or someone without legal-review-table.c.may-rename-duplicate-and-save asks it to save the table as a template, **then the system shall** point to no control and reply in the role words of conv.review-table-chat.x.not-allowed-by-role, their job named as share it or save it as a template and the owner named; nothing is shared or saved. On an archived table the archived words answer instead (conv.review-table-chat.r.archived-owner-legal-admins-clavia-still).

```rule
id: legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not
ears: unwanted
uses: [legal-review-table.c.may-share, legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.f.owner]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.point-to-the-control.x.lena-asks-to-share-and-save]
sources:
  - pm:request-2026-11-30-review-tables.md "- Can't add columns, documents or instructions, rename, share or assign (B1.1)."
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can <add columns / add documents / change its columns / change its instructions>. <Owner> or someone with Edit can."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

Group 1's answer settles it to
q.legal-review-chat-share-or-save-words-for-review. A Review person
sees neither Share nor Save (the Share box shows them the Export tab only), so the pointer words would send them to
a control they cannot reach; B14's role words name only the column, document and instruction jobs.

#### legal-review-chat.point-to-the-control.r.export-use-share-export-top-table · Export asked: use Share › Export
**When** a person asks Clavia to export the table, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-export; nothing is exported.

```rule
id: legal-review-chat.point-to-the-control.r.export-use-share-export-top-table
ears: event
uses: [legal-review-table.c.may-export]
cases: []
states: []
status: decided
decision: dec.2026-12-02.export-is-for-the-whole-table
questions: []
examples: [legal-review-chat.point-to-the-control.x.share-export-and-save]
sources:
  - pm:request-2026-11-30-review-tables.md "Use Share › Export at the top of the table"
  - pm:request-2026-12-02-review-tables-new-design.md "Export from the selection bar (export is for the whole table, from Share › Export)."
```

#### legal-review-chat.point-to-the-control.r.save-template-use-save-save-template · Save as template asked: use Save › Save as template
**When** a person who may save the table as a template (legal-review-table.c.may-rename-duplicate-and-save) asks Clavia to, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-save-as-template; no template is saved. A person who may not is answered by legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not.

```rule
id: legal-review-chat.point-to-the-control.r.save-template-use-save-save-template
ears: event
uses: [legal-review-table.c.may-rename-duplicate-and-save]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.point-to-the-control.x.share-export-and-save]
sources:
  - pm:request-2026-11-30-review-tables.md "Use Save › Save as template at the top of the table."
```

#### legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row · Archive, restore or delete asked: the list row's ⋯, or who can
**When** a person who may archive and delete the table (legal-review-table.c.may-archive-and-delete) asks Clavia to archive or delete it, **the system shall** reply with legal-review-chat.point-to-the-control.t.use-the-list-row; **if** the person may not, **then the system shall** reply with legal-review-chat.point-to-the-control.t.only-owner-or-admin, naming the owner; nothing is archived or deleted. Restore asked of an archived table is legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table.

```rule
id: legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row
ears: event
uses: [legal-review-table.c.may-archive-and-delete, legal-review-table.f.owner]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.point-to-the-control.x.archive-asked-by-two]
sources:
  - pm:request-2026-11-30-review-tables.md "Use ⋯ on this table’s row in the Review Tables list: Archive or Delete."
  - pm:request-2026-11-30-review-tables.md "Only <owner> or a Legal Admin can archive or delete this table."
```

The words name Archive or Delete; for an archived table the row's ⋯ holds Restore (screen.review-tables-list.row-restore)
in place of Archive, so restore has a rule of its own.

#### legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table · Restore asked: the list row's ⋯, with Restore named
**When** the owner or a Legal Admin asks Clavia to restore an archived table, **the system shall** reply Use ⋯ on this table’s row in the Review Tables list: Restore or Delete., and restore nothing.

```rule
id: legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table
ears: event
uses: [legal-review-table.c.may-archive-and-delete, legal-review-table.f.status]
cases: [who-may]
states: [legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.point-to-the-control.x.grace-asks-to-restore]
sources:
  - pm:request-2026-11-30-review-tables.md "Use ⋯ on this table’s row in the Review Tables list: Archive or Delete."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

Group 1's answer settles it to
q.legal-review-chat-restore-pointer-words. Only the owner and Legal
Admins can open an archived table and its chat, so nobody who may not restore can ask.

#### legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons · Accept or reject a re-run: the person's choice, on the answer
**When** a person asks Clavia to accept or reject a re-run's new reading, **the system shall** reply with legal-review-chat.point-to-the-control.t.open-the-answer-and-use-accept-or-reject and leave the waiting reading as it is (legal-review-answer.f.waiting-reading), as verifying is the person's act.

```rule
id: legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons
ears: event
uses: [legal-review-answer.f.waiting-reading]
cases: []
states: []
level: main
status: decided
decision: dec.2026-11-30.clavia-never-verifies
questions: []
examples: [legal-review-chat.point-to-the-control.x.accept-the-new-ones]
sources:
  - pm:request-2026-11-30-review-tables.md "Open the answer and use Accept or Reject under it."
  - pm:request-2026-11-30-review-tables.md " (it's the person's choice, like verifying)."
```

#### legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant · Calendar, reminders, charts or emails sent: Clavia can list or draft instead
**When** a person asks Clavia to add a calendar entry or reminder, make a chart, or send an email for them, **the system shall** reply with legal-review-chat.point-to-the-control.t.cant-send-anything, and send and add nothing.

```rule
id: legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant
ears: event
uses: [chat-thread.f.messages]
cases: [outside]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.point-to-the-control.x.remind-me-in-december]
sources:
  - pm:request-2026-11-30-review-tables.md "I can’t add reminders or send anything. I can list the dates, or draft the email for you to send."
```

#### legal-review-chat.point-to-the-control.r.these-never-become-columns-fixes-prototype · These asks never become columns
**If** a message asks for any of the actions on this page, **then the system shall** never add or offer a column for it (no Export table excel column).

```rule
id: legal-review-chat.point-to-the-control.r.these-never-become-columns-fixes-prototype
ears: unwanted
uses: [legal-review-column.f.table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.point-to-the-control.x.share-export-and-save, legal-review-chat.point-to-the-control.x.verify-all-brightline]
sources:
  - pm:request-2026-11-30-review-tables.md "- These never become columns. (Fixes the prototype, which offered junk columns such as "
```

## 3. Examples

```example
id: legal-review-chat.point-to-the-control.x.verify-all-brightline
rules: [legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify, legal-review-chat.point-to-the-control.r.these-never-become-columns-fixes-prototype]
case: happy path
states: [legal-review-answer.s.not-yet-verified]
given:
  - Brightline Hosting's 6 answers in Supplier renewals are not yet verified
when: Matt Rivera sends "verify all the Brightline answers", then "flag the risky ones"
then:
  - Clavia replies Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view. and may offer Start review
  - then …use Flag on the answer.; the 6 answers stay not yet verified and none is flagged; no column is added
proof: none
```

```example
id: legal-review-chat.point-to-the-control.x.share-export-and-save
rules: [legal-review-chat.point-to-the-control.r.share-use-share-top-table-add, legal-review-chat.point-to-the-control.r.export-use-share-export-top-table, legal-review-chat.point-to-the-control.r.save-template-use-save-save-template, legal-review-chat.point-to-the-control.r.these-never-become-columns-fixes-prototype]
case: happy path
states: []
given:
  - Grace Coleman owns Supplier renewals
when: Grace sends "share this with Priya as Review", "export table excel", then "save this as a template"
then:
  - the replies are Use Share at the top of the table to add Priya as Review., Use Share › Export at the top of the table. and Use Save › Save as template at the top of the table.
  - Priya is not added, nothing is exported or saved, and no Export table excel column appears
proof: none
```

```example
id: legal-review-chat.point-to-the-control.x.archive-asked-by-two
rules: [legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row]
case: who-may
states: []
given:
  - Grace owns Supplier renewals; Matt has Edit
when: Grace, then Matt, sends "archive this table"
then:
  - Grace gets Use ⋯ on this table’s row in the Review Tables list: Archive or Delete.
  - Matt gets Only Grace Coleman or a Legal Admin can archive or delete this table.; the table stays Active
proof: none
```

```example
id: legal-review-chat.point-to-the-control.x.lena-asks-to-share-and-save
rules: [legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not]
case: who-may
states: []
given:
  - Grace Coleman owns Supplier renewals; Lena Ortiz has Review on it, so she sees no Share or Save at the top of the table
when: Lena sends "share this with Omar", then "save this as a template"
then:
  - Clavia never replies Use Share at the top of the table to add Omar. or Use Save › Save as template at the top of the table.
  - it replies Only people who can edit this table can share it. Grace Coleman or someone with Edit can., then the same with save it as a template
  - Omar is not added and no template is saved
proof: none
```

```example
id: legal-review-chat.point-to-the-control.x.grace-asks-to-restore
rules: [legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table]
case: who-may
states: [legal-review-table.s.archived]
given:
  - Grace Coleman owns Supplier renewals, which is Archived
when: Grace opens it with its chat and sends "restore this table"
then:
  - the table stays Archived
  - it replies Use ⋯ on this table’s row in the Review Tables list: Restore or Delete.
proof: none
```

```example
id: legal-review-chat.point-to-the-control.x.accept-the-new-ones
rules: [legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons]
case: happy path
states: []
given:
  - a re-run of Notice period left 1 verified answer waiting for Accept or Reject
when: Matt sends "accept the new reading"
then:
  - Clavia replies Open the answer and use Accept or Reject under it.; the answer still waits, its old value shown
proof: none
```

```example
id: legal-review-chat.point-to-the-control.x.remind-me-in-december
rules: [legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant]
case: outside
states: []
given:
  - 4 notice deadlines in Supplier renewals fall in December
when: Matt sends "remind me in December and email Kestrel"
then:
  - Clavia replies I can’t add reminders or send anything. I can list the dates, or draft the email for you to send.
  - no reminder is set and no email leaves the app
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.point-to-the-control.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.point-to-the-control.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.point-to-the-control.k.outside | outside | legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant |
| legal-review-chat.point-to-the-control.k.who-may | who-may | legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row |
| legal-review-chat.point-to-the-control.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.point-to-the-control.k.time | time | n/a: a reminder is never set, so no date is kept |
| legal-review-chat.point-to-the-control.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask) |
| legal-review-chat.point-to-the-control.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.point-to-the-control.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.point-to-the-control.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.point-to-the-control.k.read-cap | read-cap | n/a: it reads the asker's role and the owner's name, never a list of rows |
| legal-review-chat.point-to-the-control.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.point-to-the-control.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.point-to-the-control.t.verifying-is-for-you | screen.bot-turn | Verifying is for you to do, so I don’t verify answers. Open an answer and use Verify, or Verify all in the document view. | nothing is verified; Verify is on the cell card (screen.review-cell-card.verify) and Verify all in the document view (screen.review-document-view.verify-all) | legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.use-flag | screen.bot-turn | …use Flag on the answer. | nothing is flagged; Flag is on the cell card (screen.review-cell-card.flag); the request gives only the end of the sentence, which follows Verifying's first words | legal-review-chat.point-to-the-control.r.verify-unverify-flag-remove-flag-verify | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.use-share | screen.bot-turn | Use Share at the top of the table to add <name>. | nobody is added; Share is in the table header (screen.review-table.share), shown to those who may share | legal-review-chat.point-to-the-control.r.share-use-share-top-table-add | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.use-export | screen.bot-turn | Use Share › Export at the top of the table. | nothing is exported; the Export tab is screen.review-share-box.tab-export; the selection bar has no Export | legal-review-chat.point-to-the-control.r.export-use-share-export-top-table | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.use-save-as-template | screen.bot-turn | Use Save › Save as template at the top of the table. | no template is saved; the control is screen.review-table.save-as-template | legal-review-chat.point-to-the-control.r.save-template-use-save-save-template | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.use-the-list-row | screen.bot-turn | Use ⋯ on this table’s row in the Review Tables list: Archive or Delete. | nothing changes; the row's ⋯ is screen.review-tables-list.row-more, with Archive (screen.review-tables-list.row-archive) and Delete (screen.review-tables-list.row-delete) | legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.only-owner-or-admin | screen.bot-turn | Only <owner> or a Legal Admin can archive or delete this table. | said to anyone else who asks; nothing changes | legal-review-chat.point-to-the-control.r.archive-restore-delete-use-table-row | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.open-the-answer-and-use-accept-or-reject | screen.bot-turn | Open the answer and use Accept or Reject under it. | the waiting reading stays; Accept and Reject are on the cell card (screen.review-cell-card.accept, screen.review-cell-card.reject) | legal-review-chat.point-to-the-control.r.accept-or-reject-is-the-persons | n/a: no code yet |
| legal-review-chat.point-to-the-control.t.cant-send-anything | screen.bot-turn | I can’t add reminders or send anything. I can list the dates, or draft the email for you to send. | nothing is sent or set; asking to list the dates is legal-review-chat.answer-dates-and-order, and a draft is legal-review-chat.draft | legal-review-chat.point-to-the-control.r.calendar-reminders-charts-emails-sent-cant | n/a: no code yet |

## 8. Open questions
The request gives every other reply's words; Flag's whole sentence is read as Verifying's with Flag.

```question
id: q.legal-review-chat-share-or-save-words-for-review
blocks: [legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not]
ask: A Review person asks Clavia to share the table, or to save it as a template. They cannot see Share or Save, and B14's Not allowed by role words name only adding columns or documents and changing columns or instructions. What does Clavia reply?
options: [B14's role words with the job named: Only people who can edit this table can share it (or save it as a template). <Owner> or someone with Edit can. (recommended) | the pointer words, as for everyone: Use Share at the top of the table to add <name>. / Use Save › Save as template at the top of the table.]
recommended: B14's role words with the job named: Only people who can edit this table can share it (or save it as a template). <Owner> or someone with Edit can.
default_if_no_answer: B14's role words with the job named: Only people who can edit this table can share it (or save it as a template). <Owner> or someone with Edit can.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: B14's role words with the job named: Only people who can edit this table can share it (or save it as a template). <Owner> or someone with Edit can., carried into legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not
```

```question
id: q.legal-review-chat-restore-pointer-words
blocks: [legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table]
ask: The owner of an archived table asks Clavia to restore it. The request's pointer is Use ⋯ on this table’s row in the Review Tables list: Archive or Delete., but an archived table's row offers Restore and Delete. What does Clavia say?
options: [Use ⋯ on this table’s row in the Review Tables list: Restore or Delete. (recommended) | the request's words as they are, Archive or Delete]
recommended: Use ⋯ on this table’s row in the Review Tables list: Restore or Delete.
default_if_no_answer: Use ⋯ on this table’s row in the Review Tables list: Restore or Delete.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: Use ⋯ on this table’s row in the Review Tables list: Restore or Delete., carried into legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table
```

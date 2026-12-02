---
id: book.answer-legal-template-archive
kind: generated
title: What happens when someone does this: Archive a template, with Undo
status: generated
---

# What happens when: Archive a template, with Undo

Action `legal-template.archive`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/archive.md](../part-3-templates/legal-template/archive.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Archive" on One template's page (ours: Name ▾, after the divider, on a Draft or Published template); "Archived, or Draft for an Archived template: only the changes its status allows, never Published" on One template's page (ours: the Status row's menu; a change that is not allowed is not offered; sent anyway from a page left open, the server refuses it with its message (legal-template.r.only-the-allowed-status-changes-are-offered)); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)); "Archive" on Templates list (ours: the row menu, after the divider, on a Draft or Published template); "Archived, or Draft for an Archived template: only the changes its status allows, never Published" on Templates list (ours: the Status cell's menu; a change that is not allowed is not offered; sent anyway from a page left open, the server refuses it with its message (legal-template.r.only-the-allowed-status-changes-are-offered)); the archived kind on Template activity events.
- **Where the code starts it:** `screen.templates-list.row-archive`, `screen.template-page.archive`, `screen.templates-list.status-cell-option`, `screen.template-page.detail-status-option`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 12 rows. **People part way through:** 1 rows.
- **At a glance:** canvas.l.template → keep; legal-request.l.templates → keep; legal-template-comment.l.template → keep; legal-template-field.l.template → keep; legal-template-suggestion.l.template → keep; legal-template-version.l.template → keep; canvas.l.template → keep; legal-request.l.templates → keep; legal-template-comment.l.template → keep; legal-template-field.l.template → keep; legal-template-suggestion.l.template → keep; legal-template-version.l.template → keep; people in legal-template.s.open-in-word → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner of a template, or a Legal Admin, archives it from the row ⋯ on the list, from Name ▾ on the
template page, or by picking Archived in the list's Status cell or the Status row of Details. There is
no dialog: the template becomes Archived at once and the message "<name> is archived." offers Undo for
10 seconds. An Archived template is the way to take a template out of use, since there is no
Unpublish (legal-template.r.there-is-no-unpublish): it is read only, offered nowhere, and keeps its
versions, comments, activity, fields and waiting suggestions. Documents already drafted from it are
not touched. Restore brings it back as a Draft (legal-template.restore). Clavia never archives a
template (conv.template-drafting.r.never-publishes-or-manages-a-template). Nothing of it is built
(`ours: no-code-yet`).

An Archived template is seen in All Status and Archived by the same people as a draft: the owner, Legal
Admins and the people it is shared with (legal-template.c.may-see, dec.2026-11-27.an-archived-template-is-seen-as-a-draft). The archive is sent at once; Undo sends a second call that sets the old status again (legal-template.r.what-undo-takes-back).

(from [part-3-templates/legal-template/archive.md](../part-3-templates/legal-template/archive.md))

## 2. Rules it follows

#### legal-template.archive.r.who-may · Only the owner or a Legal Admin archives
**The system shall** offer Archive in the row ⋯, in Name ▾, and as the Archived choice of the Status cell and of the Status row in Details, only to the template's owner and Legal Admins, and accept an archive only from them; everyone else sees the Status as a plain mark and word.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template.archive.x.matt-has-no-archive: Given Matt Rivera is an Editor of the Published "SaaS MSA", which Roger Bennett keeps as a Legal Admin. When Matt opens its row ⋯, Name ▾, the Status cell and Details. Then no Archive is offered, and Status shows only its mark and the word Published; an archive call Matt sends straight to the server is refused, and "SaaS MSA" stays Published.
- Example legal-template.archive.x.roger-archives-saas-msa: Given "SaaS MSA" is Published at v4, with 2 open threads, 1 waiting suggestion of Matt Rivera's and 23 Activity lines. When Roger, a Legal Admin, picks Archive in its row ⋯ and lets "SaaS MSA is archived." go after 10 seconds. Then no dialog shows; the row's Status reads Archived; Activity's top line reads "You archived" the template; read back: Roger reloads the list on Archived and opens "SaaS MSA"; Versions ▸ lists v1 to v4, Comments shows 2 open threads, Matt's suggestion is still marked, and Activity has 24 lines.

#### legal-template.archive.r.archive-with-no-dialog-and-undo · Archive asks nothing, and offers Undo
**When** the owner or a Legal Admin archives a Draft or a Published template, **the system shall** set it Archived at once, with no dialog, show "<name> is archived." with Undo for 10 seconds, and write the Activity line "archived" once the message goes without Undo (legal-template.r.what-an-undo-writes); Undo puts back the status it had.
- Status: decided.
- Example legal-template.archive.x.roger-archives-saas-msa: Given "SaaS MSA" is Published at v4, with 2 open threads, 1 waiting suggestion of Matt Rivera's and 23 Activity lines. When Roger, a Legal Admin, picks Archive in its row ⋯ and lets "SaaS MSA is archived." go after 10 seconds. Then no dialog shows; the row's Status reads Archived; Activity's top line reads "You archived" the template; read back: Roger reloads the list on Archived and opens "SaaS MSA"; Versions ▸ lists v1 to v4, Comments shows 2 open threads, Matt's suggestion is still marked, and Activity has 24 lines.
- Example legal-template.archive.x.roger-undoes-the-archive: Given "SaaS MSA" is Published at v4. When Roger archives it from Name ▾ and presses Undo 3 seconds later. Then "SaaS MSA" is Published at v4 again, highlighted once in the list; read back: Priya reloads New Request; "Our templates" still offers "SaaS MSA".

#### legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere · An archived template is read only and offered nowhere
**While** a template is Archived, **the system shall** let no one change or suggest a change to its wording, fields, name or details, offer it nowhere, neither in Intake (the New Request form, the Slack and Teams forms, Submit with AI) nor in Use Template, and show a request form where it was picked that it is no longer available, by Intake's rule.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia and in Word, wherever the company's edit mode lets the change be made (legal-template.c.wording-is-edited-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may make a change that waits as a suggestion): legal-template.c.may-change holds for the person and the change is a tracked change, made while someone had Track changes on, in the template's Word file; Clavia's own .docx editor has no Track changes, so a change typed there never waits (legal-template.update.r.no-track-changes-in-the-clavia-editor). Nobody's change is a suggestion because of their role: an Editor's change goes into the draft as the owner's does, and only a tracked change waits as a suggestion (legal-template-suggestion), for the owner or a Legal Admin to accept or reject (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.archive.x.priya-no-longer-sees-saas-msa: Given "Vendor MSA" and "SaaS MSA" are both Published with type MSA; Priya, Non-legal, picked "SaaS MSA" on a New Request form she has not sent. When Roger archives "SaaS MSA" and the message goes. Then Priya's form says the template she picked is no longer available, by Intake's rule; read back: Priya reloads New Request and the Slack form; both offer "Vendor MSA" and not "SaaS MSA".
- Example legal-template.archive.x.roger-types-in-an-archived-template: Given "Old MSA" is Archived; Roger is a Legal Admin. When Roger opens it and tries to type in clause 3, rename a field and change its Jurisdiction. Then nothing he types goes in, Fields offers no Rename or Delete, and Details offers no choices except Restore in Status; read back: Roger reloads "Old MSA"; clause 3, its fields and its Jurisdiction are as before.

#### legal-template.archive.r.archive-keeps-versions-comments-and-activity · Archive keeps versions, comments, activity, fields and waiting suggestions
**When** a template is archived, **the system shall** keep its published versions, its fields, its comment threads, its Activity lines and every suggestion still waiting, unchanged, so a Restore brings all of them back; a waiting suggestion stays waiting and cannot be accepted while it is Archived, because its wording is read only. What may still be done on a thread while it is Archived is not decided here: it is legal-template-comment.r.an-archived-templates-threads-are-read-only.
- Status: decided.
- Example legal-template.archive.x.roger-archives-saas-msa: Given "SaaS MSA" is Published at v4, with 2 open threads, 1 waiting suggestion of Matt Rivera's and 23 Activity lines. When Roger, a Legal Admin, picks Archive in its row ⋯ and lets "SaaS MSA is archived." go after 10 seconds. Then no dialog shows; the row's Status reads Archived; Activity's top line reads "You archived" the template; read back: Roger reloads the list on Archived and opens "SaaS MSA"; Versions ▸ lists v1 to v4, Comments shows 2 open threads, Matt's suggestion is still marked, and Activity has 24 lines.

#### legal-template.archive.r.drafted-documents-are-untouched · Documents already drafted from it are untouched
**When** a template is archived, **the system shall** leave every document already drafted from it as it is, in its request or its chat.
- Status: decided.
- Example legal-template.archive.x.northwinds-nda-stays: Given Priya made a draft for Northwind Ltd from "Mutual NDA (UK)" v4; it is the document of her request LR-0412. When Roger archives "Mutual NDA (UK)". Then the document in LR-0412 is unchanged; read back: Priya opens LR-0412; its document reads as before.

#### legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused · A change that arrives after the archive is refused
**If** a change to an Archived template arrives from a page still open on it (typing, a field change, a detail, a suggestion, an accept), **then the system shall** refuse it, keep nothing of it, and the page shall show the template Archived and read only.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template.archive.x.roger-types-in-an-archived-template: Given "Old MSA" is Archived; Roger is a Legal Admin. When Roger opens it and tries to type in clause 3, rename a field and change its Jurisdiction. Then nothing he types goes in, Fields offers no Rename or Delete, and Details offers no choices except Restore in Status; read back: Roger reloads "Old MSA"; clause 3, its fields and its Jurisdiction are as before.
- Example legal-template.archive.x.matt-types-before-the-archive: Given the company edits templates in Clavia; Matt Rivera, an Editor, is typing in clause 3 of "SaaS MSA" when Roger archives it in another tab, and the message goes. When Matt's typing is saved a moment later. Then the save is refused and nothing of it goes into the draft; Matt's page shows "SaaS MSA" Archived and read only.

#### legal-template.archive.r.an-open-word-session-goes-into-the-draft-first · A Word session open at the archive comes into the draft first
**While** someone has the template open in Word, **when** the owner or a Legal Admin archives it, **the system shall** bring the session's changes into the draft, the owner's, a Legal Admin's and an Editor's alike, a change Word tracked coming in as a waiting suggestion (legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion), and only then make it read only.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia and in Word, wherever the company's edit mode lets the change be made (legal-template.c.wording-is-edited-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.archive.x.archive-while-grace-is-in-word: Given the company edits templates in Word; Grace owns "Mutual NDA" and has it open in Word, with a changed clause 5 not yet back; Matt Rivera, an Editor, has it open in Word too, with a changed clause 8 and, with Track changes on, a tracked change to clause 11. When Roger archives it. Then Grace's clause 5 and Matt's clause 8 are brought into the draft, Matt's tracked change to clause 11 comes in as a waiting suggestion, and then the template is Archived and read only; read back: Roger opens the Archived "Mutual NDA"; clauses 5 and 8 read as Grace and Matt left them in Word, and Matt's suggestion on clause 11 is still marked.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.template** (canvas → legal-template): **keep**. A template open beside a chat stays open there, Archived and read only.
  - Rule [legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere](../part-3-templates/legal-template/archive.md) · An archived template is read only and offered nowhere (its words are above).
- **legal-request.l.templates** (legal-request → legal-template): **keep**. A request keeps the template it named; the template is no longer offered, and a form where it was picked says it is no longer available, by Intake's rule.
  - Rule [legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere](../part-3-templates/legal-template/archive.md) · An archived template is read only and offered nowhere (its words are above).
- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. Every thread is kept, open or resolved, with its replies.
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).
- **legal-template-field.l.template** (legal-template-field → legal-template): **keep**. Every field is kept with its name and example; Fields shows them read only.
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. A waiting suggestion stays waiting and marked, and cannot be accepted or rejected until a Restore.
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).
- **legal-template-version.l.template** (legal-template-version → legal-template): **keep**. Every published version is kept and still opens read only.
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).

### Things that point at this legal-template, when it is archived

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **canvas.l.template** (canvas stores it at `open.artifact.props.entityId`, while `open.artifact.type` is `Template` (ours: not built)): **keep**. Home: [canvas.l.template](../part-1-chat/canvas/00-about.md).
  - Rule [legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere](../part-3-templates/legal-template/archive.md) · An archived template is read only and offered nowhere (its words are above).
- **legal-request.l.templates** (legal-request stores it at `templateIds[]`): **keep**. Home: [legal-request.l.templates](../part-4-requests/legal-request/00-about.md).
  - Rule [legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere](../part-3-templates/legal-template/archive.md) · An archived template is read only and offered nowhere (its words are above).
- **legal-template-comment.l.template** (legal-template-comment stores it at planned `templateId`): **keep**. Home: [legal-template-comment.l.template](../part-3-templates/legal-template-comment/00-about.md).
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).
- **legal-template-field.l.template** (legal-template-field stores it at the parent row: the item sits in its template's `fieldList` (dec.2026-11-29.template-fields-stay-in-the-row)): **keep**. Home: [legal-template-field.l.template](../part-3-templates/legal-template-field/00-about.md).
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).
- **legal-template-suggestion.l.template** (legal-template-suggestion stores it at planned `templateId`): **keep**. Home: [legal-template-suggestion.l.template](../part-3-templates/legal-template-suggestion/00-about.md).
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).
- **legal-template-version.l.template** (legal-template-version stores it at planned `templateId`): **keep**. Home: [legal-template-version.l.template](../part-3-templates/legal-template-version/00-about.md).
  - Rule [legal-template.archive.r.archive-keeps-versions-comments-and-activity](../part-3-templates/legal-template/archive.md) · Archive keeps versions, comments, activity, fields and waiting suggestions (its words are above).

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **clear**. The person's Word changes come into the draft, a change Word tracked as a waiting suggestion, and then the template is read only.
  - Rule [legal-template.archive.r.an-open-word-session-goes-into-the-draft-first](../part-3-templates/legal-template/archive.md) · A Word session open at the archive comes into the draft first (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- archived (kind.legal-template-activity.archived): the archived kind on Template activity events. Home: [kind.legal-template-activity.archived](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- archived (kind.legal-template-activity.archived). Triggers that listen: none.

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.template: Template (kind.canvas.template).

## 6. History rows it writes

- [legal-template.history.archived](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.archived: who and when. Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
- A person's history row of type archived (kind.legal-template-activity.archived); see [kind.legal-template-activity.archived](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused](../part-3-templates/legal-template/archive.md) · A change that arrives after the archive is refused (decided).
- **confirm-first**: [legal-template.archive.r.archive-with-no-dialog-and-undo](../part-3-templates/legal-template/archive.md) · Archive asks nothing, and offers Undo (decided).
- **copy**: n/a, archiving copies nothing; a clone of an Archived template is legal-template.clone.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Archive takes no input; it acts on the one template whose row, page or status menu it is in.
- **outside**: n/a, an archive sends nothing out of the app; the template's Word file stays in the shared library folder.
- **same-time**: [legal-template.archive.r.a-change-that-arrives-after-the-archive-is-refused](../part-3-templates/legal-template/archive.md) · A change that arrives after the archive is refused (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **status-menu**: [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md) · Only the status changes that make sense are offered (decided).
- **time**: [legal-template.archive.x.roger-undoes-the-archive](../part-3-templates/legal-template/archive.md). Given "SaaS MSA" is Published at v4. When Roger archives it from Name ▾ and presses Undo 3 seconds later. Then "SaaS MSA" is Published at v4 again, highlighted once in the list; read back: Priya reloads New Request; "Our templates" still offers "SaaS MSA".
- **who-may**: [legal-template.archive.r.who-may](../part-3-templates/legal-template/archive.md) · Only the owner or a Legal Admin archives (decided).

## 8. Where the screen says something else

- screen.templates-list.row-archive shows: <name> is archived. Undo. What really happens: the template is Archived, read only and offered nowhere; Undo (screen.template-toast.undo) for 10 seconds puts back the status it had; the same message follows Archive in Name ▾, the Status cell and Details (rule [legal-template.archive.r.archive-with-no-dialog-and-undo](../part-3-templates/legal-template/archive.md)).
- screen.templates-list.status-cell-option shows: Archive it, then restore it as a draft.. What really happens: Draft is not offered for a Published template in the Status cell or in Details (screen.template-page.detail-status-option); sent anyway, from a page left open, it is refused with this message and changes nothing; the way there is Archive (screen.templates-list.row-archive), then Restore (screen.templates-list.row-restore), which brings it back as a Draft (rule [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md) · Only the status changes that make sense are offered (decided).

## 10. Open questions on the way

- [q.legal-template-archive-while-open-in-word](../part-3-templates/legal-template/archive.md) (two-way door, answered): Someone has the template open in Word when it is archived. What happens to their changes not yet back? If no answer: the session's changes go into the draft first (as suggestions for an Editor), then it is read only.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

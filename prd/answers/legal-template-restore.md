---
id: book.answer-legal-template-restore
kind: generated
title: What happens when someone does this: Restore an archived template as a draft
status: generated
---

# What happens when: Restore an archived template as a draft

Action `legal-template.restore`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/restore.md](../part-3-templates/legal-template/restore.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Archived, or Draft for an Archived template: only the changes its status allows, never Published" on One template's page (ours: the Status row's menu; a change that is not allowed is not offered; sent anyway from a page left open, the server refuses it with its message (legal-template.r.only-the-allowed-status-changes-are-offered)); "Restore" on One template's page (ours: Name ▾, in Archive's place, on an Archived template); "Restore" on Templates list (ours: the row menu, in Archive's place, on an Archived template); "Archived, or Draft for an Archived template: only the changes its status allows, never Published" on Templates list (ours: the Status cell's menu; a change that is not allowed is not offered; sent anyway from a page left open, the server refuses it with its message (legal-template.r.only-the-allowed-status-changes-are-offered)); the restored (back as a Draft) kind on Template activity events.
- **Where the code starts it:** `screen.templates-list.row-restore`, `screen.template-page.restore`, `screen.templates-list.status-cell-option`, `screen.template-page.detail-status-option`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-comment.l.template → keep; legal-template-suggestion.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner of an Archived template, or a Legal Admin, restores it from the row ⋯, from Name ▾, or by
picking Draft in the Status cell or the Status row of Details. It always comes back as a **Draft**,
whatever it was before it was archived, and the message says "<name> is restored as a draft." A
restored template is offered nowhere until it is published again (legal-template-version.publish).
Its versions, fields, comments, Activity and waiting suggestions are as the archive kept them
(legal-template.archive.r.archive-keeps-versions-comments-and-activity). The message has no Undo.
Clavia never restores a template (conv.template-drafting.r.never-publishes-or-manages-a-template).
Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template/restore.md](../part-3-templates/legal-template/restore.md))

## 2. Rules it follows

#### legal-template.restore.r.who-may · Only the owner or a Legal Admin restores
**The system shall** offer Restore in the row ⋯ and in Name ▾ of an Archived template, and Draft as its choice in the Status cell and the Status row of Details, only to its owner and Legal Admins, and accept a restore only from them.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template.restore.x.lena-has-no-restore: Given Lena is a Commenter on the Archived "Old MSA". When Lena opens its row ⋯ and Name ▾. Then neither offers Restore, and its Status is a plain mark and the word Archived; a restore call Lena sends straight to the server is refused, and "Old MSA" stays Archived.
- Example legal-template.restore.x.roger-restores-old-msa: Given "Old MSA" was Published at v3 and is now Archived; Roger Bennett is a Legal Admin. When Roger picks Restore in its row ⋯. Then the message says "Old MSA is restored as a draft." with no Undo; Activity's top line reads "You restored" the template; read back: Roger reloads the list on All Status; "Old MSA" reads Draft, its Version cell reads v3, and Priya's New Request does not offer it.

#### legal-template.restore.r.restore-always-comes-back-as-a-draft · Restore always brings a template back as a draft
**When** the owner or a Legal Admin restores an Archived template, **the system shall** set it Draft, even when it was Published before it was archived, write the Activity line "restored", show "<name> is restored as a draft." with no Undo, and offer it nowhere until it is published again.
- Status: decided.
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Example legal-template.restore.x.roger-restores-old-msa: Given "Old MSA" was Published at v3 and is now Archived; Roger Bennett is a Legal Admin. When Roger picks Restore in its row ⋯. Then the message says "Old MSA is restored as a draft." with no Undo; Activity's top line reads "You restored" the template; read back: Roger reloads the list on All Status; "Old MSA" reads Draft, its Version cell reads v3, and Priya's New Request does not offer it.

#### legal-template.restore.r.only-an-archived-template-is-restored · Only an Archived template is restored
**If** a restore arrives for a template that is not Archived (two people restored it at once, or a page still showed it Archived), **then the system shall** change nothing and write no Activity line, and the page shall show the template as it is now.
- Status: decided.
- Example legal-template.restore.x.grace-and-roger-restore-together: Given "Old MSA" is Archived; Grace owns it and Roger is a Legal Admin. When both press Restore at once. Then "Old MSA" is a Draft, with one "restored" line in Activity; the second restore changes nothing; read back: Grace reopens Activity; it has one "restored" line, not two.

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. Every thread is as the archive kept it, and can be replied to, resolved or reopened again.
  - Rule [legal-template.restore.r.restore-always-comes-back-as-a-draft](../part-3-templates/legal-template/restore.md) · Restore always brings a template back as a draft (its words are above).
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. A suggestion that waited through the archive is waiting again and can be accepted or rejected.
  - Rule [legal-template.restore.r.restore-always-comes-back-as-a-draft](../part-3-templates/legal-template/restore.md) · Restore always brings a template back as a draft (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- restored (back as a Draft) (kind.legal-template-activity.restored): the restored (back as a Draft) kind on Template activity events. Home: [kind.legal-template-activity.restored](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- restored (back as a Draft) (kind.legal-template-activity.restored). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.restored](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.restored: who and when. Copies: n/a: ids only. Name readable after the target is deleted: no: the person's name is read live. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
- A person's history row of type restored (back as a Draft) (kind.legal-template-activity.restored); see [kind.legal-template-activity.restored](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template.restore.r.only-an-archived-template-is-restored](../part-3-templates/legal-template/restore.md) · Only an Archived template is restored (decided).
- **copy**: n/a, a restore copies nothing; it changes the status of the one template.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Restore takes no input; it acts on the one template whose row, page or status menu it is in.
- **outside**: n/a, a restore sends nothing out of the app.
- **same-time**: [legal-template.restore.r.only-an-archived-template-is-restored](../part-3-templates/legal-template/restore.md) · Only an Archived template is restored (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **status-menu**: [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md) · Only the status changes that make sense are offered (decided).
- **time**: n/a, a restore takes effect at once and its message has no Undo.
- **who-may**: [legal-template.restore.r.who-may](../part-3-templates/legal-template/restore.md) · Only the owner or a Legal Admin restores (decided).

## 8. Where the screen says something else

- screen.templates-list.row-restore shows: <name> is restored as a draft.. What really happens: the template is a Draft again, offered nowhere until it is published; the same message follows Restore in Name ▾, the Status cell and Details, with no Undo (rule [legal-template.restore.r.restore-always-comes-back-as-a-draft](../part-3-templates/legal-template/restore.md)).
- screen.templates-list.status-cell-option shows: Restore it to a draft first.. What really happens: Published is not offered for an Archived template in the Status cell or in Details (screen.template-page.detail-status-option); sent anyway, from a page left open, it is refused with this message and changes nothing; the way there is Restore (screen.templates-list.row-restore), then Publish on the template page (screen.template-page.publish) (rule [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- [legal-template.r.only-the-allowed-status-changes-are-offered](../part-3-templates/legal-template/00-about.md) · Only the status changes that make sense are offered (decided).

## 10. Open questions on the way

None.


See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

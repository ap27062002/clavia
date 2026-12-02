---
id: book.answer-legal-template-delete
kind: generated
title: What happens when someone does this: Delete a template, after a dialog, with Undo
status: generated
---

# What happens when: Delete a template, after a dialog, with Undo

Action `legal-template.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/delete.md](../part-3-templates/legal-template/delete.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Delete, shown as dangerous" on Delete dialog (ours: the dialog's buttons, second); "Undo" on Template messages (ours: on a message with Undo (<name> is archived., <name> deleted., Placeholder deleted, Placeholder and its field deleted, Field deleted, Thread resolved, Thread reopened, Thread deleted), only while it shows, 10 seconds; it sends a second call to the action whose message it is, which puts back what the change took (legal-template.r.what-undo-takes-back)).
- **Where the code starts it:** `screen.template-delete-dialog.delete`.
- **Its own rules:** 8 (8 decided).
- **Linked things it reaches:** 14 rows. **People part way through:** 1 rows.
- **At a glance:** canvas.l.template → keep; legal-request.l.templates → keep; legal-template-comment.l.template → cascade; legal-template-field.l.template → cascade; legal-template-suggestion.l.template → cascade; legal-template-version.l.template → cascade; legal-template.l.conversation → keep; canvas.l.template → keep; legal-request.l.templates → keep; legal-template-comment.l.template → cascade; legal-template-field.l.template → cascade; legal-template-suggestion.l.field → keep; legal-template-suggestion.l.template → cascade; legal-template-version.l.template → cascade; people in legal-template.s.open-in-word → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner of a template, or a Legal Admin, picks Delete in its row ⋯ or in Name ▾, in any status. A
dialog asks first. On Delete the template leaves Templates for everyone and the message "<name>
deleted." offers Undo while it is on screen; Undo puts it back where it was, highlighted. Documents
already drafted from it are not changed. A link to it then reads "This template has been deleted."
(legal-template.r.a-deleted-templates-link-says-so), and it is offered nowhere. Clavia never deletes a
template (conv.template-drafting.r.never-publishes-or-manages-a-template). Unlike a playbook, a
template's delete has Undo and its owner may delete it. Nothing of it is built (`ours: no-code-yet`).

What a delete takes, and when it is final, Hitansh Chandra decided on 2026-11-27
(dec.2026-11-27.a-template-delete-is-for-good): the delete is held while the message shows, then
removes the template for good with its versions, fields, suggestions, comments, Activity and Word
file, keeps its conversation in History, leaves drafted documents alone, and has a request that named
it say it is no longer available. The delete writes no Activity line: the template's own
Activity goes with it.

(from [part-3-templates/legal-template/delete.md](../part-3-templates/legal-template/delete.md))

## 2. Rules it follows

#### legal-template.delete.r.who-may · Only the owner or a Legal Admin deletes, in any status
**The system shall** offer Delete in the row ⋯ and in Name ▾ of a template, in any status, only to its owner and Legal Admins, and accept a delete only from them.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template.delete.x.nora-has-no-delete: Given Nora, a Legal Junior, neither owns "Vendor MSA" nor is a Legal Admin. When Nora opens its row ⋯ and Name ▾. Then neither offers Delete; a delete call Nora sends straight to the server is refused, and "Vendor MSA" stays in the list.
- Example legal-template.delete.x.grace-deletes-and-undoes: Given Grace, a Legal Senior, owns the Draft "SoW (US)", with 3 fields and 1 open thread. When Grace deletes it in the dialog, then presses Undo 4 seconds into "SoW (US) deleted.". Then the row left the list at once, and comes back in its place, highlighted once; read back: Grace opens "SoW (US)"; its 3 fields, its thread and its Activity are as before.

#### legal-template.delete.r.asks-first · Delete asks first, naming the template
**When** the owner or a Legal Admin picks Delete, **the system shall** open a dialog titled "Delete “<name>”?" that says "It is removed from Templates for everyone. Documents already drafted from it are not changed.", with Cancel and a Delete button shown as dangerous; Cancel closes it and changes nothing.
- Status: decided.
- Example legal-template.delete.x.roger-cancels: Given "DPA (EU)" is a Draft owned by Roger Bennett. When Roger picks Delete in Name ▾, then presses Cancel. Then the dialog read "Delete “DPA (EU)”?" and "It is removed from Templates for everyone. Documents already drafted from it are not changed."; it closes and nothing changes; read back: Roger reloads the list; "DPA (EU)" is there as before.

#### legal-template.delete.r.the-template-goes-and-undo-shows · Delete takes the template away and offers Undo while the message shows
**When** the owner or a Legal Admin presses Delete in the dialog, **the system shall** take the template off Templates for everyone and show "<name> deleted." with Undo for 10 seconds; Undo, pressed while the message is on screen, puts the template back where it was, highlighted, as it was before.
- Status: decided.
- Example legal-template.delete.x.grace-deletes-and-undoes: Given Grace, a Legal Senior, owns the Draft "SoW (US)", with 3 fields and 1 open thread. When Grace deletes it in the dialog, then presses Undo 4 seconds into "SoW (US) deleted.". Then the row left the list at once, and comes back in its place, highlighted once; read back: Grace opens "SoW (US)"; its 3 fields, its thread and its Activity are as before.

#### legal-template.delete.r.what-a-delete-takes · What a delete takes, and when it is final
**When** the "<name> deleted." message goes without Undo, **the system shall** remove the template for good with its published versions, its fields, its suggestions, its comment threads, its Activity and its Word file, keep its conversation in History with the people who had it at that moment, kept on the conversation as its readers (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people, dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people), leave documents drafted from it as they are, and end any Word session open on it.
- Status: decided.
- Example legal-template.delete.x.old-msa-gone-for-good: Given "Old MSA" is Archived with v1 to v3, 4 fields, 2 threads and a Word file; Priya's request LR-0388 holds a document drafted from v2; it was made in a chat now in History. When Roger deletes it and lets "Old MSA deleted." go. Then its versions, fields, threads, Activity and Word file are gone, and the chat stays in History; the document in LR-0388 is unchanged; read back: Grace reloads Templates on All Status and searches "Old MSA": nothing; a link to it reads "This template has been deleted."; LR-0388's document reads as before.
- Example legal-template.delete.x.delete-while-matt-is-in-word: Given Matt Rivera, an Editor, has "DPA (EU)" open in Word in Reviewing. When Roger deletes it and the message goes. Then Matt's session ends, its changes not yet back are lost with the template, and the Word file is gone from the library folder; read back: Matt goes back to Clavia; the template page reads "This template has been deleted.".

#### legal-template.delete.r.a-deleted-template-is-offered-nowhere · A deleted template is offered nowhere
**When** a template is deleted, **the system shall** offer it no longer in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) nor in Use Template, and a form where it was picked shall say it is no longer available, by Intake's rule.
- Status: decided.
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Example legal-template.delete.x.priyas-form-says-no-longer-available: Given Priya picked the Published "SaaS MSA" on a New Request form she has not sent. When Roger deletes "SaaS MSA" and the message goes. Then Priya's form says the template she picked is no longer available, by Intake's rule; read back: Priya reloads New Request and the Slack form; neither offers "SaaS MSA".

#### legal-template.delete.r.drafted-documents-are-not-changed · Documents already drafted from it are not changed
**When** a template is deleted, **the system shall** change no document drafted from it before: each stays in its request or chat as it was.
- Status: decided.
- Example legal-template.delete.x.old-msa-gone-for-good: Given "Old MSA" is Archived with v1 to v3, 4 fields, 2 threads and a Word file; Priya's request LR-0388 holds a document drafted from v2; it was made in a chat now in History. When Roger deletes it and lets "Old MSA deleted." go. Then its versions, fields, threads, Activity and Word file are gone, and the chat stays in History; the document in LR-0388 is unchanged; read back: Grace reloads Templates on All Status and searches "Old MSA": nothing; a link to it reads "This template has been deleted."; LR-0388's document reads as before.

#### legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends · A gone template refuses what a page still showing it sends
**If** a change, a publish, an archive, a share, a download, a Use Template or a second delete arrives for a template that is already deleted, **then the system shall** refuse it, change nothing, and the page that sent it shall show "This template has been deleted." with the way back to the list.
- Status: decided.
- Example legal-template.delete.x.matt-types-in-a-deleted-template: Given Matt Rivera has "DPA (EU)" open; Roger deletes it and the message goes. When Matt types in clause 2 and the page saves. Then the save is refused and no suggestion is made; Matt's page reads "This template has been deleted." with ‹ Back to Templates.
- Example legal-template.delete.x.two-people-delete-one-template: Given Grace and Roger both have the list open on "SoW (US)", which Grace owns. When both delete it, and Grace's message goes first. Then Grace's delete takes it; Roger's, when his message goes, is refused as deleted and changes nothing.

#### legal-template.delete.r.a-delete-that-stops-part-way · A delete that stops part way finishes on retry
**If** a delete stops part way (the template is gone but a version, a suggestion, a thread or its Word file is not), **then the system shall** retry the rest by itself, keep the template off every list and read it as deleted meanwhile, and, when it still cannot finish, bring it back with a message that it could not be fully deleted, so Delete can be pressed again. It retries up to 3 times over 10 minutes; then the template comes back, and the person who deleted it is told by a message on the Templates list the next time they open it (a notice wherever they are waits for notifications, later).
- Status: decided; answered: q.legal-template-delete-retries-and-who-is-told.
- Example legal-template.delete.x.sharepoint-does-not-answer: Given Roger's delete of "Old MSA" removes the template, its versions and its threads, and SharePoint does not answer for its Word file. When Grace searches Templates for "Old MSA" a minute later. Then the list does not show it, and the Word file is removed on a later retry with nothing for anyone to do.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.template** (canvas → legal-template): **keep**. A template open beside a chat reads "This template has been deleted.".
  - Rule [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) (decided): **When** a person opens a link to a template that has been deleted, **the system shall** show "This template has been deleted." (conv.deleted-link.r.a-deleted-link-reads-as-deleted).
- **legal-request.l.templates** (legal-request → legal-template): **keep**. A request keeps what it named; the template is offered nowhere, and a form where it was picked says it is no longer available, by Intake's rule.
  - Rule [legal-template.delete.r.a-deleted-template-is-offered-nowhere](../part-3-templates/legal-template/delete.md) · A deleted template is offered nowhere (its words are above).
- **legal-template-comment.l.template** (legal-template-comment → legal-template): **cascade**. Every thread and its replies go with the template.
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).
- **legal-template-field.l.template** (legal-template-field → legal-template): **cascade**. The fields go with the template's row.
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **cascade**. Every suggestion, waiting or settled, goes with the template.
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).
- **legal-template-version.l.template** (legal-template-version → legal-template): **cascade**. Every published version goes with the template, for good.
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).
- **legal-template.l.conversation** (legal-template → chat-thread): **keep**. The template's conversation stays in History, and keeps the people who had it at the delete (its owner, the Legal Admins of that moment and its share list) as its readers, who read and send as before; its template card reads as deleted.
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).

### Things that point at this legal-template, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **canvas.l.template** (canvas stores it at `open.artifact.props.entityId`, while `open.artifact.type` is `Template` (ours: not built)): **keep**. Home: [canvas.l.template](../part-1-chat/canvas/00-about.md).
  - Rule [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (its words are above).
- **legal-request.l.templates** (legal-request stores it at `templateIds[]`): **keep**. Home: [legal-request.l.templates](../part-4-requests/legal-request/00-about.md).
  - Rule [legal-template.delete.r.a-deleted-template-is-offered-nowhere](../part-3-templates/legal-template/delete.md) · A deleted template is offered nowhere (its words are above).
- **legal-template-comment.l.template** (legal-template-comment stores it at planned `templateId`): **cascade**. Home: [legal-template-comment.l.template](../part-3-templates/legal-template-comment/00-about.md).
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).
- **legal-template-field.l.template** (legal-template-field stores it at the parent row: the item sits in its template's `fieldList` (dec.2026-11-29.template-fields-stay-in-the-row)): **cascade**. Home: [legal-template-field.l.template](../part-3-templates/legal-template-field/00-about.md).
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).
  - **legal-template-suggestion.l.field** (legal-template-suggestion stores it at planned `change.fieldKey`, when the tracked words hold a placeholder): **keep**. Home: [legal-template-suggestion.l.field](../part-3-templates/legal-template-suggestion/00-about.md).
    - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **If** the words a waiting suggestion is on are deleted from the draft, or the field it renames or deletes is deleted, **the system shall** keep it waiting and mark it "This suggestion is no longer valid."; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected.
- **legal-template-suggestion.l.template** (legal-template-suggestion stores it at planned `templateId`): **cascade**. Home: [legal-template-suggestion.l.template](../part-3-templates/legal-template-suggestion/00-about.md).
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).
- **legal-template-version.l.template** (legal-template-version stores it at planned `templateId`): **cascade**. Home: [legal-template-version.l.template](../part-3-templates/legal-template-version/00-about.md).
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **clear**. The Word session ends when the delete is final; its changes not yet back go with the template.
  - Rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.template: Template (kind.canvas.template).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-template.delete.x.sharepoint-does-not-answer](../part-3-templates/legal-template/delete.md). Given Roger's delete of "Old MSA" removes the template, its versions and its threads, and SharePoint does not answer for its Word file. When Grace searches Templates for "Old MSA" a minute later. Then the list does not show it, and the Word file is removed on a later retry with nothing for anyone to do.
- **changed-while-open**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **confirm-first**: [legal-template.delete.r.asks-first](../part-3-templates/legal-template/delete.md) · Delete asks first, naming the template (decided).
- **copy**: n/a, a delete copies nothing; a clone made before it is a template of its own and stays (legal-template.clone).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Delete takes no input; it acts on the one template whose row or page it is in.
- **outside**: n/a, the delete removes the template's Word file from the shared library folder and sends nothing else out of the app; that file is the template's own, not another system's record.
- **part-done**: [legal-template.delete.r.a-delete-that-stops-part-way](../part-3-templates/legal-template/delete.md) · A delete that stops part way finishes on retry (decided; answered: q.legal-template-delete-retries-and-who-is-told).
- **same-time**: [legal-template.delete.x.two-people-delete-one-template](../part-3-templates/legal-template/delete.md). Given Grace and Roger both have the list open on "SoW (US)", which Grace owns. When both delete it, and Grace's message goes first. Then Grace's delete takes it; Roger's, when his message goes, is refused as deleted and changes nothing.
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: [legal-template.delete.r.the-template-goes-and-undo-shows](../part-3-templates/legal-template/delete.md) · Delete takes the template away and offers Undo while the message shows (decided).
- **who-may**: [legal-template.delete.r.who-may](../part-3-templates/legal-template/delete.md) · Only the owner or a Legal Admin deletes, in any status (decided).

## 8. Where the screen says something else

- screen.template-delete-dialog.delete shows: Delete “<name>”? It is removed from Templates for everyone. Documents already drafted from it are not changed. Cancel · Delete. What really happens: once the message after it goes, the template is gone for everyone, for good, with its versions, fields, suggestions, threads, Activity and Word file; drafted documents stay (rule [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md)).
- screen.template-delete-dialog.delete shows: <name> deleted. Undo. What really happens: the template is off Templates for everyone; Undo (screen.template-toast.undo), while the message shows for 10 seconds, puts it back where it was, highlighted (rule [legal-template.delete.r.the-template-goes-and-undo-shows](../part-3-templates/legal-template/delete.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).
- [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-delete-is-for-good](../part-3-templates/legal-template/delete.md) (one-way door, answered): A deleted template is removed from Templates for everyone, with Undo while the message shows. What goes with it, and when is it final? If no answer: wait.
- [q.legal-template-a-gone-template-on-an-open-page](../part-3-templates/legal-template/delete.md) (two-way door, answered): A person has a template open, or its row, while someone else deletes it for good; then they type, publish, share, download or delete it too. What happens? If no answer: the call is refused and changes nothing, and the page shows This template has been deleted. with the way back.
- [q.legal-template-delete-retries-and-who-is-told](../part-3-templates/legal-template/delete.md) (two-way door, answered): A delete that stops part way is retried by itself and, when it still cannot finish, the template comes back with a message (your answer of 2026-11-27). How many retries, over how long, before it comes back? And who is sent the message when the person who deleted it has left the page? If no answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "up to 3 retries over 10 minutes; then the template comes back and the person who deleted it is told by a message on the Templates list the next time they open it".
- [q.legal-template-delete-stops-part-way](../part-3-templates/legal-template/delete.md) (two-way door, answered): A delete removes the template and its versions, suggestions, threads and Word file. One part fails (SharePoint does not answer). What then? If no answer: retry the rest by itself, keep it off every list meanwhile, and bring it back with a message when it still cannot finish, so Delete can be pressed again.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

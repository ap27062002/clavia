---
id: book.answer-legal-template-download
kind: generated
title: What happens when someone does this: Download a template as a .docx
status: generated
---

# What happens when: Download a template as a .docx

Action `legal-template.download`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/download.md](../part-3-templates/legal-template/download.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Download, shown only while the company edits templates in Clavia (legal-template.download.r.the-header-download-in-clavia-mode)" on One template's page (ours: the header, on the right, after Comments, where Open in Word stands in Word mode); "Open in Word, shown only while the company edits templates in Word; in Clavia mode there is no Open in Word button at all (legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode)" on One template's page (the header, on the right, after Comments; today a button on the template's own screen that downloads the file in the browser in Clavia mode, and in Word mode only records a made-up session in the browser's memory and opens no real Word file (legal-template.conflict.open-in-word-is-a-download)); "Download" on Templates list (ours: the row menu, fifth, before the divider).
- **Where the code starts it:** `screen.templates-list.row-download`, `screen.template-page.download`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Everyone who can see a template may pick **Download** in its row ⋯. Open in Word never runs it
(dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). In Clavia mode the template page's header
keeps a Download button of its own, for the same people (legal-template.download.r.the-header-download-in-clavia-mode). It
gives a **.docx** of the template, its placeholders in the template's style, with the message
"Downloading <name>.docx". The owner, Legal Admins and Editors get the draft; everyone else gets the
published version. Nothing is stored and nothing is written in Activity. This is the template itself,
with its blanks. Nothing of it is
built (`ours: no-code-yet`).

(from [part-3-templates/legal-template/download.md](../part-3-templates/legal-template/download.md))

## 2. Rules it follows

#### legal-template.download.r.who-may · Everyone who can see the template may download it
**The system shall** offer Download in the row ⋯ of every template the person may see, in any status, and refuse a download of a template they may not see.
- Status: decided.
- Uses the test [legal-template.c.may-see](../part-3-templates/legal-template/00-about.md) (may see this template): the person is signed in and one of these holds: the template is Published (everyone sees a published template, whatever the sharing: legal-template.r.a-published-template-is-seen-by-everyone); or legal-template.c.may-see-the-draft holds. An Archived template is seen by the same people as a draft, the owner, Legal Admins and the people it is shared with, in All Status and Archived (dec.2026-11-27.an-archived-template-is-seen-as-a-draft). A Legal role sees every template it may see; a Non-legal person sees every published template and the drafts shared with them (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts)
- Example legal-template.download.x.nora-cannot-download-graces-draft: Given Grace's Draft "SoW (US)" is shared with no one; Nora is a Legal Junior. When Nora sends a download of it straight to the server. Then it is refused and no file is given; "SoW (US)" is not in Nora's list to download from.
- Example legal-template.download.x.priya-downloads-the-published-nda: Given "Mutual NDA (UK)" is Published at v4 with Curly braces; its draft has a new clause 9 and one waiting suggestion; Priya is Non-legal. When Priya picks Download in its row ⋯. Then the message says "Downloading Mutual NDA (UK).docx", and the file holds v4, with {Counterparty} where the blanks are and no clause 9; read back: Priya opens the downloaded file in Word; it has v4's wording, no tracked changes and no comments; the template's Activity has no new line.

#### legal-template.download.r.who-gets-which-version · The owner, Legal Admins and Editors get the draft; everyone else the published version
**When** a person downloads a template, **the system shall** give the owner, a Legal Admin or an Editor the draft as it stands, and everyone else, a Commenter included, the last published version.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may make a change that waits as a suggestion): legal-template.c.may-change holds for the person and the change is a tracked change, made while someone had Track changes on, in the template's Word file; Clavia's own .docx editor has no Track changes, so a change typed there never waits (legal-template.update.r.no-track-changes-in-the-clavia-editor). Nobody's change is a suggestion because of their role: an Editor's change goes into the draft as the owner's does, and only a tracked change waits as a suggestion (legal-template-suggestion), for the owner or a Legal Admin to accept or reject (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-template.download.x.priya-downloads-the-published-nda: Given "Mutual NDA (UK)" is Published at v4 with Curly braces; its draft has a new clause 9 and one waiting suggestion; Priya is Non-legal. When Priya picks Download in its row ⋯. Then the message says "Downloading Mutual NDA (UK).docx", and the file holds v4, with {Counterparty} where the blanks are and no clause 9; read back: Priya opens the downloaded file in Word; it has v4's wording, no tracked changes and no comments; the template's Activity has no new line.
- Example legal-template.download.x.matt-downloads-the-draft: Given Matt Rivera is an Editor of "Mutual NDA (UK)", whose draft has a new clause 9. When Matt downloads it. Then his file holds the draft, with clause 9; read back: Matt opens the file; clause 9 is there.

#### legal-template.download.r.the-header-download-in-clavia-mode · In Clavia mode the header keeps a Download of its own, for everyone who may download
**While** the company edits templates in Clavia (legal-template.c.wording-is-edited-in-word is false), **the system shall** show a Download button of its own in the template page's header, with no Open in Word beside it, to everyone who may see the template, as the row's Download is (legal-template.download.r.who-may), a Commenter and a person who sees only the published version included, and give each the version legal-template.download.r.who-gets-which-version gives: the draft to the owner, a Legal Admin or an Editor, and the last published version to everyone else.
- Status: decided; answered: q.legal-template-a-download-on-the-template-page-in-clavia-mode.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word): the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Uses the test [legal-template.c.may-see](../part-3-templates/legal-template/00-about.md) (may see this template): the person is signed in and one of these holds: the template is Published (everyone sees a published template, whatever the sharing: legal-template.r.a-published-template-is-seen-by-everyone); or legal-template.c.may-see-the-draft holds. An Archived template is seen by the same people as a draft, the owner, Legal Admins and the people it is shared with, in All Status and Archived (dec.2026-11-27.an-archived-template-is-seen-as-a-draft). A Legal role sees every template it may see; a Non-legal person sees every published template and the drafts shared with them (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts)
- Example legal-template.download.x.ben-downloads-from-the-header: Given the company edits templates in Clavia; "Mutual NDA" is Published at v2 with a changed Notices clause in its draft; Ben is its Commenter and Nora its Editor. When Ben, then Nora, press Download in the template page's header. Then Ben's file holds v2, without the changed Notices clause; Nora's holds the draft, with it; read back: Ben opens his file in Word; it has v2's wording, no tracked changes and no comments, and the template's Activity has no new line.

#### legal-template.download.r.a-docx-with-placeholders-in-the-style · A .docx with the placeholders in the template's style
**When** a download is given, **the system shall** hand the person's browser a .docx named "<name>.docx", laid out as the template's Word file, with each placeholder in the template's placeholder style, show "Downloading <name>.docx", store nothing and write no Activity line.
- Status: decided.
- Example legal-template.download.x.priya-downloads-the-published-nda: Given "Mutual NDA (UK)" is Published at v4 with Curly braces; its draft has a new clause 9 and one waiting suggestion; Priya is Non-legal. When Priya picks Download in its row ⋯. Then the message says "Downloading Mutual NDA (UK).docx", and the file holds v4, with {Counterparty} where the blanks are and no clause 9; read back: Priya opens the downloaded file in Word; it has v4's wording, no tracked changes and no comments; the template's Activity has no new line.

#### legal-template.download.r.what-a-download-holds · A download holds accepted text only
**When** a download is given, **the system shall** put in the file only the wording the person gets, with no waiting suggestion as a tracked change and no comment thread.
- Status: decided.
- Example legal-template.download.x.priya-downloads-the-published-nda: Given "Mutual NDA (UK)" is Published at v4 with Curly braces; its draft has a new clause 9 and one waiting suggestion; Priya is Non-legal. When Priya picks Download in its row ⋯. Then the message says "Downloading Mutual NDA (UK).docx", and the file holds v4, with {Counterparty} where the blanks are and no clause 9; read back: Priya opens the downloaded file in Word; it has v4's wording, no tracked changes and no comments; the template's Activity has no new line.

#### legal-template.download.r.when-there-is-no-version-for-them · A template never published is downloaded as its draft
**When** a person who gets the published version (a Commenter, or anyone who is not the owner, a Legal Admin or an Editor) downloads a template they may see that was never published, **the system shall** give them the draft's accepted wording, since there is no published version to give.
- Status: decided.
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-template.download.x.lena-and-a-new-draft: Given Lena is a Commenter on the Draft "DPA (EU)", never published. When Lena picks Download in its row ⋯. Then she gets "DPA (EU).docx", the draft's accepted wording with no suggestion and no comment.
- Example legal-template.download.x.matt-downloads-the-draft: Given Matt Rivera is an Editor of "Mutual NDA (UK)", whose draft has a new clause 9. When Matt downloads it. Then his file holds the draft, with clause 9; read back: Matt opens the file; clause 9 is there.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, the file is made at the press from what is stored then; a change made after it is not in the file.
- **copy**: n/a, the file goes to the person's own computer and is kept nowhere in the app.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: [legal-template.download.r.when-there-is-no-version-for-them](../part-3-templates/legal-template/download.md) · A template never published is downloaded as its draft (decided).
- **outside**: n/a, the file goes only to the browser of the person who asked; nothing is sent to another system.
- **read-cap**: n/a, it reads one template and its one last published version.
- **same-time**: n/a, a download writes nothing, so two people downloading at once each get their own file.
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the file is made from the template as it stands when Download is pressed.
- **who-may**: [legal-template.download.r.who-may](../part-3-templates/legal-template/download.md) · Everyone who can see the template may download it (decided).

## 8. Where the screen says something else

- screen.templates-list.row-download shows: Downloading <name>.docx. What really happens: a .docx of the draft (for the owner, Legal Admins and Editors) or of the last published version (for everyone else) goes to the browser; nothing is recorded (rule [legal-template.download.r.who-gets-which-version](../part-3-templates/legal-template/download.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-a-download-on-the-template-page-in-clavia-mode](../part-3-templates/legal-template/download.md) (two-way door, answered): In Clavia mode the template page's header used to show Download where Open in Word stands in Word mode. Hitansh Chandra said on 30 Nov that in Clavia mode there is no Open in Word button at all. Does the template page still offer Download in Clavia mode, and to whom? If no answer: no Download on the template page in Clavia mode: Download stays in the list's row ⋯ only, for everyone who may see the template.
- [q.legal-template-download-open-points](../part-3-templates/legal-template/download.md) (two-way door, answered): Download gives the owner, Legal Admins and Editors the draft and everyone else the published version. What does a person who gets the published version get from a template never published, and does a downloaded draft hold waiting suggestions or comments? If no answer: Download is not offered to them until it is published; a download holds accepted text only, with no suggestions and no comments.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

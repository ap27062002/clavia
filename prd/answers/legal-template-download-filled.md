---
id: book.answer-legal-template-download-filled
kind: generated
title: What happens when someone does this: Download the filled document from Use Template
status: generated
---

# What happens when: Download the filled document from Use Template

Action `legal-template.download-filled`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/download-filled.md](../part-3-templates/legal-template/download-filled.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.use-template.open-in-word`.
- **Its own rules:** 3 (3 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

**Since 2026-12-03** the button this page calls Open in Word is named **Download** (dec.2026-12-03.templates-have-no-open-in-word); what it does is unchanged. The page stays removed from Templates, as below.

**Removed on 2026-11-27.** Use Template (section 12 of the request) is not this feature's: what turns a template into a document is the Intake part's, as it already stands, and this run adds no handling of its own. Hitansh Chandra, for the PM team: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". The page and its rules are kept for the record.

What follows is the page as it stood before.

On the Use Template page, **Open in Word** beside Create Draft downloads the filled document as a
.docx: the template's last published version with the values in the boxes, the empty fields left as
their bracketed names. Nothing is recorded: no document is made in Clavia, Drafts made does not move,
no Activity line is written, and the values stay on the page. It is not the template page's Open in
Word, which opens the template itself in SharePoint (legal-template.open-in-editor). Nothing of it is
built (`ours: no-code-yet`).

(from [part-3-templates/legal-template/download-filled.md](../part-3-templates/legal-template/download-filled.md))

## 2. Rules it follows

#### legal-template.download-filled.r.who-may · Everyone who may use the template may download it filled
**The system shall** offer Open in Word on Use Template to everyone who may use the template, and refuse it for anyone else, or for a template no longer offered.
- Status: removed.
- Uses the test [legal-template.c.may-use](../part-3-templates/legal-template/00-about.md) (may use this template): the template is offered (legal-template.c.is-offered) and the person may see it. Then Use Template is offered on its row, and Intake offers it. Use is always from the last published version
- Uses the test [legal-template.c.is-offered](../part-3-templates/legal-template/00-about.md) (is offered): the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere
- Example legal-template.download-filled.x.a-call-for-an-archived-template: Given "SaaS MSA" is Archived. When Priya sends its Use Template download straight to the server. Then it is refused, and no file is given.
- Example legal-template.download-filled.x.priya-downloads-her-nda: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12; Priya filled 5 of its 7 boxes on Use Template. When Priya presses Open in Word beside Create Draft. Then a .docx downloads with the 5 values and "[Counterparty address]" and "[Our signatory]" where nothing was typed; under the recommended answer it is named "Mutual NDA (UK).docx"; her 5 values are still in the boxes; read back: Priya goes back to Templates; the row still reads Drafts made 12, Activity has no new line, and History has no new chat.

#### legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing · Open in Word on Use Template downloads the filled .docx and records nothing
**When** a person presses Open in Word on Use Template, **the system shall** give their browser a .docx of the last published version with the values in the boxes and every empty field as its name in brackets, and record nothing: no document, no Drafts made, no Activity line, and the values stay on the page.
- Status: removed.
- Example legal-template.download-filled.x.priya-downloads-her-nda: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12; Priya filled 5 of its 7 boxes on Use Template. When Priya presses Open in Word beside Create Draft. Then a .docx downloads with the 5 values and "[Counterparty address]" and "[Our signatory]" where nothing was typed; under the recommended answer it is named "Mutual NDA (UK).docx"; her 5 values are still in the boxes; read back: Priya goes back to Templates; the row still reads Drafts made 12, Activity has no new line, and History has no new chat.

#### legal-template.download-filled.r.its-name-and-message · The file's name and the message
**When** the filled file is given, **the system shall** name it "<template name>.docx" and show "Downloading <name>.docx", as Download does (recommended; open).
- Status: removed; answered: q.legal-template-download-filled-name-and-message.
- Example legal-template.download-filled.x.priya-downloads-her-nda: Given "Mutual NDA (UK)" is Published at v4, Drafts made 12; Priya filled 5 of its 7 boxes on Use Template. When Priya presses Open in Word beside Create Draft. Then a .docx downloads with the 5 values and "[Counterparty address]" and "[Our signatory]" where nothing was typed; under the recommended answer it is named "Mutual NDA (UK).docx"; her 5 values are still in the boxes; read back: Priya goes back to Templates; the row still reads Drafts made 12, Activity has no new line, and History has no new chat.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty](../part-3-templates/legal-template/make-a-draft.md) · A new version while the page is open, a draft that fails, and no counterparty (removed; answered: q.legal-template-make-a-draft-open-points).
- **copy**: n/a, the file goes to the person's own computer and is kept nowhere in the app.
- **deleted-link**: [legal-template.make-a-draft.r.no-longer-available](../part-3-templates/legal-template/make-a-draft.md) · A template archived or deleted while Use Template is open (removed; answered: q.legal-template-make-a-draft-after-it-is-archived).
- **empty-input**: [legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing](../part-3-templates/legal-template/download-filled.md) · Open in Word on Use Template downloads the filled .docx and records nothing (removed).
- **outside**: n/a, the file goes only to the browser of the person who asked; nothing is sent to another system.
- **read-cap**: n/a, it reads one template's last published version.
- **same-time**: n/a, it writes nothing; two people each get their own file.
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the file is made at the press from the boxes as they are.
- **who-may**: [legal-template.download-filled.r.who-may](../part-3-templates/legal-template/download-filled.md) · Everyone who may use the template may download it filled (removed).

## 8. Where the screen says something else

- screen.use-template.open-in-word shows: Open in Word. What really happens: it does not open Word from Clavia: it downloads the filled document as a .docx, and records nothing (rule [legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing](../part-3-templates/legal-template/download-filled.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.make-a-draft.r.a-new-version-a-failure-and-no-counterparty](../part-3-templates/legal-template/make-a-draft.md) · A new version while the page is open, a draft that fails, and no counterparty (removed; answered: q.legal-template-make-a-draft-open-points).
- [legal-template.make-a-draft.r.no-longer-available](../part-3-templates/legal-template/make-a-draft.md) · A template archived or deleted while Use Template is open (removed; answered: q.legal-template-make-a-draft-after-it-is-archived).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-download-filled-name-and-message](../part-3-templates/legal-template/download-filled.md) (two-way door, answered): Open in Word on Use Template downloads the filled document. What is the file called, and what does the message say? If no answer: <template name>.docx, with Downloading <name>.docx, as Download does.
- [q.legal-template-make-a-draft-after-it-is-archived](../part-3-templates/legal-template/make-a-draft.md) (two-way door, answered): The template is archived or deleted while its Use Template page is open. What does Create Draft do? If no answer: Create Draft is refused with This template is no longer available., no document is made, and the values stay on the page.
- [q.legal-template-make-a-draft-open-points](../part-3-templates/legal-template/make-a-draft.md) (two-way door, answered): Three things the request does not say about Create Draft. A new version is published while Use Template is open; the chat or the request's document cannot be made; the template has no Counterparty field, or it is empty. What happens? If no answer: the draft is made from the version the page shows; a draft that fails adds nothing to Drafts made and keeps the values; the line reads made a draft with no name.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

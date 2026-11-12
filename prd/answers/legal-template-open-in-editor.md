---
id: book.answer-legal-template-open-in-editor
kind: generated
title: What happens when someone does this: Open a template in Word or Google Docs
status: generated
---

# What happens when: Open a template in Word or Google Docs

Action `legal-template.open-in-editor`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/open-in-editor.md](../part-3-templates/legal-template/open-in-editor.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** ""Open in Word"" on Templates list (one template's own screen).
- **Where the code starts it:** `screen.templates-list.open-in-word`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 2 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Pressing Open in Word, or Open in Google Docs, on a template
is a legal admin's own control. The workspace's one shared Templates folder gets made the first
time anybody opens any template in an editor at all; the template's own file gets made inside it
the first time that particular template is opened; and the caller lands in it, in a new browser
tab, either way. A second admin opening the same
template reuses the same file — the same shape [legal-document.open-in-editor](../part-3-templates/legal-document/open-in-editor.md)
already has, one level up: a shared library folder standing in for a per-request one, because a
template has no request to group under.

(from [part-3-templates/legal-template/open-in-editor.md](../part-3-templates/legal-template/open-in-editor.md))

## 2. Rules it follows

#### legal-template.open-in-editor.r.the-library-folder-is-made-once · The shared library folder is made once and reused by every template
**When** a template is opened in an editor and the workspace has no `template-library-folder` yet, **the system shall** create one — on the workspace's connected SharePoint site, or its connected Google shared drive — and **shall** store it on the settings row, so every later template opened reuses the same folder.
- Status: decided.
- Example legal-template.open-in-editor.x.first-open-makes-the-folder: Given no template has ever been opened in an editor on this workspace. When Grace presses Open in Word on "Mutual NDA v2". Then a SharePoint folder is made for the whole Templates library and stored on the settings row; a file for "Mutual NDA v2" is made inside that folder, from its current version.

#### legal-template.open-in-editor.r.a-templates-file-is-made-once · A template's editor file is made once and reused after
**When** a template is opened in an editor and it has no `editor-file` yet, **the system shall** create one inside the library folder, from the template's current version, and **shall** reuse the same file on every later open.
- Status: decided.
- Example legal-template.open-in-editor.x.second-open-joins-the-first: Given Grace already has "Mutual NDA v2" open in Word, inside the library folder. When Tom, also a legal admin, presses Open in Word on the same template. Then Tom opens the same file Grace has open, not a second copy; read back: reopening the library folder in SharePoint afterward still shows exactly one file for "Mutual NDA v2", open to both Grace and Tom.

#### legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download · With no editor connected, Open in Word falls back to a download
**When** the workspace has connected neither SharePoint nor Google Docs, **the system shall** run the template's own download in its place, the same fallback [legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download](../part-3-templates/legal-document/open-in-editor.md) already takes.
- Status: decided.
- Example legal-template.open-in-editor.x.no-editor-connected-falls-back-to-download: Given the workspace has connected neither SharePoint nor Google Docs in Settings › Connectors. When Grace presses Open in Word on "Mutual NDA v2". Then the control downloads a .doc copy instead, exactly as it does today; no library folder and no editor-file are made, because there is nowhere to put either one; read back: reopening the template afterward still shows no editor-file and no library folder on it, and the download the browser kept is a plain, unsynced copy.

#### legal-template.open-in-editor.r.who-may · Only a legal admin may open a template in an editor
**The system shall** offer Open in Word or Open in Google Docs to a legal admin only, the same role [create](../part-3-templates/legal-template/create.md) and [update](../part-3-templates/legal-template/update.md) are gated to.
- Status: decided; answered: q.legal-template-create-who-else-may.
- Example legal-template.open-in-editor.x.a-lawyer-does-not-see-the-control: Given Ana is a lawyer, not a legal admin. When Ana opens a template's own screen. Then she can read the template, but sees no Open in Word or Open in Google Docs control on it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Google Docs (Legal template editor kinds)** (`kind.legal-template-editor.google`): **n/a: not a wait state**. The same — a Google Doc opens in a new tab with nothing left pending.
  - Rule [legal-template.open-in-editor.r.a-templates-file-is-made-once](../part-3-templates/legal-template/open-in-editor.md) · A template's editor file is made once and reused after (its words are above).
- **SharePoint Word (Legal template editor kinds)** (`kind.legal-template-editor.sharepoint`): **n/a: not a wait state**. The caller is taken straight into the opened file, in a new tab, with nothing left pending.
  - Rule [legal-template.open-in-editor.r.a-templates-file-is-made-once](../part-3-templates/legal-template/open-in-editor.md) · A template's editor file is made once and reused after (its words are above).

## 5. Step kinds and triggers it reaches

It edits a list that people walk through (kind.legal-template-editor). Each kind with an outside effect has its row in section 4.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-template-open-in-editor-folder-made-then-file-fails](../part-3-templates/legal-template/open-in-editor.md). Answered question: Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers.
- **changed-while-open**: n/a, not built yet; the Templates screen's own reload behaviour after a write is not asked here.
- **copy**: n/a, opening a template creates no copy of the template row; the outside file is the only new thing, and legal-template.f.versions is untouched until somebody reclaims it.
- **input-while-busy**: n/a, the outside case above is a refusal to allow edits inside the editor, not a refusal of the Open control itself.
- **outside**: [legal-template.open-in-editor.x.no-editor-connected-falls-back-to-download](../part-3-templates/legal-template/open-in-editor.md). Given the workspace has connected neither SharePoint nor Google Docs in Settings › Connectors. When Grace presses Open in Word on "Mutual NDA v2". Then the control downloads a .doc copy instead, exactly as it does today; no library folder and no editor-file are made, because there is nowhere to put either one; read back: reopening the template afterward still shows no editor-file and no library folder on it, and the download the browser kept is a plain, unsynced copy.
- **part-done**: [q.legal-template-open-in-editor-folder-made-then-file-fails](../part-3-templates/legal-template/open-in-editor.md). Answered question: Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers.
- **same-time**: [legal-template.open-in-editor.x.second-open-joins-the-first](../part-3-templates/legal-template/open-in-editor.md). Given Grace already has "Mutual NDA v2" open in Word, inside the library folder. When Tom, also a legal admin, presses Open in Word on the same template. Then Tom opens the same file Grace has open, not a second copy; read back: reopening the library folder in SharePoint afterward still shows exactly one file for "Mutual NDA v2", open to both Grace and Tom.
- **time**: n/a, the open takes effect at once; nothing about it depends on when it happens.
- **who-may**: [legal-template.open-in-editor.r.who-may](../part-3-templates/legal-template/open-in-editor.md) · Only a legal admin may open a template in an editor (decided; answered: q.legal-template-create-who-else-may).

## 8. Where the screen says something else

- screen.templates-list.open-in-word shows: "Open in Word". What really happens: not built yet: today it downloads a .doc copy under this same label (rule [legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download](../part-3-templates/legal-template/open-in-editor.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-template-open-in-editor-folder-made-then-file-fails](../part-3-templates/legal-template/open-in-editor.md) (one-way door, answered): Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers. If no answer: wait.
- [q.legal-template-create-who-else-may](../part-3-templates/legal-template/create.md) (two-way door, answered): The PM's own answer names "a legal admin" as who approves a template. It does not say whether a lawyer may also create or edit one before approval, only that a legal admin approves. Is template authoring legal-admin-only, or may a lawyer draft one for a legal admin to approve? If no answer: legal admin only, for both authoring and approval, read literally.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

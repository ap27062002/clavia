---
id: dec.2026-12-03.templates-have-no-open-in-word
kind: decision
title: Templates have no Open in Word; a template is edited only in Clavia
status: agreed
---

# Templates have no Open in Word; a template is edited only in Clavia

## 1. Question
Since 2026-11-27 a company edits its templates in Word or in Clavia, as one setting says (Settings ›
Templates, "Where templates are edited", kind.template-edit-mode). In Word mode the template page has Open
in Word, the wording is read only in Clavia, a SharePoint file is made once and reused, and a closed Word
session's changes come back into the draft (legal-template.open-in-editor,
legal-template.reclaim-into-the-draft). Does Templates keep Open in Word?

## 2. Choice

```decision
id: dec.2026-12-03.templates-have-no-open-in-word
question: Does Templates keep Open in Word and the company setting that picks Word or Clavia as the place templates are edited?
options: [No Open in Word for templates: a template is edited only in Clavia, in Clavia's own .docx editor on the template page or by asking Clavia in its chat; the setting "Where templates are edited" and the Settings › Templates tab go; no Word file is made in SharePoint for a template and nothing is read back from Word; Download stays, and Use Template's button that downloads the filled .docx is named Download | Keep Open in Word and the Word or Clavia setting, as decided on 2026-11-27]
chosen: No Open in Word for templates: a template is edited only in Clavia, in Clavia's own .docx editor on the template page or by asking Clavia in its chat; the setting "Where templates are edited" and the Settings › Templates tab go; no Word file is made in SharePoint for a template and nothing is read back from Word; Download stays, and Use Template's button that downloads the filled .docx is named Download
reason: Hitansh Chandra in chat on 2026-12-03, pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "please include here that we need to remove the Open in Word capability completely"
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: []
changes: [feat.template-word-and-download, feat.template-word-and-download.scope.open-in-word, feat.template-word-and-download.scope.editing-and-reviewing, feat.template-word-and-download.scope.back-into-the-draft, legal-template.open-in-editor, legal-template.reclaim-into-the-draft, legal-intake-settings.set-template-edit-mode, legal-intake-settings.f.template-edit-mode, kind.template-edit-mode, screen.settings.templates-edit-mode, legal-template.r.wording-changes-in-clavia-only, legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.s.open-in-word, legal-template.f.editor-file, legal-template.c.wording-is-edited-in-word, screen.template-page.open-in-word, screen.use-template.open-in-word, feat.use-template.scope.download]
may_change_if: customers ask to edit their templates in Word again, and SharePoint is wanted for templates
```

## 3. Why
One-way: it takes a way of editing the company's paper away from every company, drops a stored setting
(legal-intake-settings.f.template-edit-mode) and a stored link to a Word file (legal-template.f.editor-file),
and Templates no longer needs a SharePoint connection. Hitansh Chandra decided it for the PM team, as in
pm:request-2026-11-26-templates.md, while reviewing the clavia-template-drafting skill against the book.

What holds now:

- **One place to edit.** Wording is edited in Clavia alone, by hand in its own .docx editor or through the
  chat; who may change it is as before (legal-template.r.wording-changes-in-clavia-only).
  Every company works as Clavia mode did, so the Clavia-mode rules are always true.
- **No setting.** "Where templates are edited" (kind.template-edit-mode) is removed. It was the only control
  on Settings › Templates, so that tab goes too (screen.settings.templates-edit-mode).
- **No Word file.** No Word file is made in SharePoint for a template, no Word session is opened or
  followed, and nothing is read back from Word (legal-template.open-in-editor,
  legal-template.reclaim-into-the-draft, both removed). timer.editor-idle and actor.editor-connector no longer
  act on templates; they still serve Intake.
- **Download stays.** Row ⋯ › Download and the template page's Download give a .docx with the placeholders in
  the template's style (legal-template.download). Use Template's button named Open in Word, which only ever
  downloaded the filled .docx, is named **Download**; what it does is unchanged (legal-template.download-filled).
- **Upload stays.** Upload still reads .docx and PDF files the person gives. That is reading a file, not
  Open in Word.
- **Intake is not changed.** A request document keeps its Open in Word (legal-document.open-in-editor).

The design (clavia-ten.vercel.app/#templates) shows Open in Word in the template header. This decision
departs from the design on purpose.

**What it supersedes.** Each of these is superseded by this decision, and each says so on its page:
dec.2026-11-26.word-edits-go-into-the-draft, dec.2026-11-27.templates-are-edited-in-word-or-in-clavia,
dec.2026-11-27.templates-are-edited-in-clavia-until-a-legal-admin-picks-word,
dec.2026-11-27.word-mode-needs-sharepoint, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia,
dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live,
dec.2026-11-27.a-mode-switch-lets-open-word-sessions-finish,
dec.2026-11-27.a-clavia-version-holds-the-word-edits-synced-so-far,
dec.2026-11-27.the-word-file-holds-every-waiting-suggestion,
dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only, dec.2026-11-29.the-word-file-is-the-draft-wording,
dec.2026-11-29.template-word-and-download-load-and-cost,
dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle and
dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder.

**Left open.** Since dec.2026-12-02.no-track-changes-in-the-clavia-editor a suggested change came only from
Word's tracked changes. With Word gone, nothing makes one. Whether suggestions leave Templates is not decided
here: it is q.legal-template-suggestions-with-no-source, for Hitansh Chandra to confirm.

Nobody is part way through: none of Open in Word, the setting or the Word file was built (`ours: no-code-yet`).

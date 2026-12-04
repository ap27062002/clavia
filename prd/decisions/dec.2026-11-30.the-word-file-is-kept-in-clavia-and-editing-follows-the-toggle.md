---
id: dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle
kind: decision
title: The Word file is always kept in Clavia, and where it is edited always follows the Settings › Templates toggle
status: agreed
---

# The Word file is always kept in Clavia, and where it is edited always follows the Settings › Templates toggle

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
Engineering wanted the template's Word file always kept in the app's own file storage, even with no SharePoint connected, and editing to fall back to Clavia's own Word editor when SharePoint drops in Word mode. The PM's rules said that with no SharePoint, Open in Word only downloads and keeps no Word file, and that in Word mode the content is read only in Clavia. Is a Word file kept when no SharePoint is connected, and may editing fall back to Clavia's editor when SharePoint drops? (q.legal-template-a-word-file-with-no-sharepoint)

## 2. Choice

```decision
id: dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle
question: Is a template's Word file kept when no SharePoint is connected, what does Open in Word do in each mode, and may editing fall back to Clavia's editor when SharePoint drops in Word mode?
options: [yes, as the engineering answer says: the Word file is always kept in the app's own file storage and edited in Clavia's own Word editor; with no SharePoint, Open in Word still makes no library folder; if SharePoint drops in Word mode, editing falls back to Clavia's Word editor on the stored file | no: with no SharePoint no Word file is kept, Open in Word downloads, and if SharePoint drops in Word mode the wording is read only until it is back | neither as written: the Word file is always kept in Clavia; where it is edited always follows the Settings › Templates toggle; in Edit in Clavia there is no Open in Word button at all; in Edit in Word, Open in Word always opens Word and nudges the person to sign in to SharePoint when it is not connected; if SharePoint drops in Edit in Word, the content stays read only in Clavia with a nudge to reconnect, and editing never moves to Clavia's editor]
chosen: neither as written: the Word file is always kept in Clavia, in the app's own file storage, with or without SharePoint, since every template starts from a Word file imported into Clavia; where it is edited always follows the Settings › Templates toggle; in Edit in Clavia it is edited in Clavia's own Word editor and there is no Open in Word button at all; in Edit in Word it is edited in Word, Open in Word always opens Word, and if SharePoint is not connected the person is nudged to sign in to SharePoint; if SharePoint drops while the toggle is Edit in Word, editing does not move to Clavia's editor: the content stays read only in Clavia, with a nudge to reconnect SharePoint, until it is back; Edit in Word still cannot be picked until SharePoint is connected
reason: Hitansh Chandra on a card, 2026-11-30, pm:answers.md "The Word file is always kept in Clavia: every template starts from a Word file imported into Clavia, so Clavia always has its own copy, with or without SharePoint." and pm:answers.md "Where it is edited always follows the Settings, Templates toggle." and pm:answers.md "Edit in Clavia: edited in Clavia's own Word editor, and there is no Open in Word button at all." and pm:answers.md "Edit in Word: edited in Word; Open in Word always opens Word, and if SharePoint is not connected the person is nudged to sign in to SharePoint." and pm:answers.md "If SharePoint drops while the toggle is Edit in Word, editing does not move to Clavia's editor: the content stays read only in Clavia, with a nudge to reconnect SharePoint, until it is back."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
replaces: [dec.2026-11-27.word-mode-needs-sharepoint]
answers: [q.legal-template-a-word-file-with-no-sharepoint]
changes: [legal-intake-settings.set-template-edit-mode.t.connect-sharepoint-first, legal-template.f.blocks, legal-template.conflict.a-word-file-with-no-sharepoint, legal-template.c.wording-is-edited-in-word, legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode, legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in, legal-template.open-in-editor.r.the-fallback-writes-no-activity-line, legal-template.open-in-editor.t.menu-item, legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint, legal-intake-settings.set-template-edit-mode.t.the-two-modes, legal-intake-settings.f.template-edit-mode, kind.template-edit-mode.word, kind.template-edit-mode.clavia, feat.template-word-and-download.scope.open-in-word, feat.template-word-and-download.scope.download, feat.templates-library.scope.edit-in-word-or-in-clavia]
may_change_if: a company wants its templates edited in Word with no SharePoint at all, or people in Word mode need to keep typing in Clavia while SharePoint is down
```

## 3. Why
Hitansh Chandra answered on a card on 2026-11-30. His answer is neither of the two options as written, and it is a full answer the book can hold. It is one-way: it sets where a template's Word file is stored, and what people part way through a Word session can do when SharePoint drops.

It changes three things in the book:
- **The Word file is kept in Clavia.** Every template starts from a Word file imported into Clavia, so the app always holds its own copy, with or without SharePoint. This completes dec.2026-11-29.the-word-file-is-the-draft-wording, which held only for a company with a SharePoint connection.
- **Open in Word never falls back to a download.** With the toggle on Clavia, the page shows no such button. With the toggle on Word, the button always opens Word, or asks for a SharePoint sign-in when none is connected. The rule legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download is renamed legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in, and legal-template.open-in-editor.r.the-fallback-writes-no-activity-line is removed, since there is no fallback any more.
- **SharePoint drops in Edit in Word: read only, never Clavia's editor.** That half of dec.2026-11-27.word-mode-needs-sharepoint is over, its fallback to Clavia's editor on a dropped connection, so this page replaces it. Its first half, that Edit in Word cannot be picked until SharePoint is connected, is not touched by the answer and is carried here unchanged (pm:request-2026-11-26-templates.md "Word mode cannot be picked until SharePoint is connected (the setting says").

The header button in Clavia mode that read Download in Open in Word's place goes with "no Open in Word button at all". Whether the template page then offers Download anywhere else in Clavia mode is not in the answer, so legal-template.download.r.the-header-download-in-clavia-mode waits on q.legal-template-a-download-on-the-template-page-in-clavia-mode. Download from the list's row ⋯ is unchanged.

The decisions dec.2026-11-27.templates-are-edited-in-word-or-in-clavia and dec.2026-11-27.templates-are-edited-in-clavia-until-a-legal-admin-picks-word stay: their choices (one company toggle; Clavia mode before anyone sets it) hold. Only their words "Open in Word becomes Download" and "Open in Word is Download" no longer hold, and the rows that said so now name this page.

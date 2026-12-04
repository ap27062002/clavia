---
id: dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live
kind: decision
title: In Word mode only typing the wording moves to Word; Clavia's other controls still work and sync into Word live
status: agreed
---

# In Word mode only typing the wording moves to Word; Clavia's other controls still work and sync into Word live

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
While templates are edited in Word, Clavia takes no typing in the wording. Do the controls in Clavia that change the wording otherwise (accept or reject a suggestion, Restore this version, rename or delete a field or placeholder, change the placeholder style) still work, and what happens to an open Word file?

## 2. Choice

```decision
id: dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live
question: While templates are edited in Word, Clavia takes no typing in the wording. Do the controls in Clavia that change the wording otherwise (accept or reject a suggestion, Restore this version, rename or delete a field or placeholder, change the placeholder style) still work, and what happens to an open Word file?
options: [they still work in Clavia and sync into the Word file live; only typing the wording happens in Word | they are off in Clavia in Word mode, and are done in Word | they still work, but are stopped while a Word session is open]
chosen: they still work in Clavia and sync into the Word file live; only typing the wording happens in Word
reason: Hitansh Chandra in chat on 2026-11-27, picking the recommended answer, pm:request-2026-11-26-templates.md "they still work in Clavia and sync into the Word file live; only typing the wording happens in Word."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-template.restore-a-version.r.others-at-work-on-the-draft, legal-template.restore-a-version~legal-template.s.open-in-word]
may_change_if: live sync into an open Word file loses a person's typing there
```

## 3. Why
Since later on 2026-11-27 only its Restore this version half holds: in Word mode the template's content
in Clavia, wording, fields, placeholders, the placeholder style and suggestions, is read only, so
accepting or rejecting, the field and placeholder controls and the style no longer work in Clavia
(dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia, which replaces
legal-template.r.in-word-mode-only-typing-moves-to-word with
legal-template.r.in-word-mode-the-content-is-read-only-in-clavia). Its Restore half stands: a restore
from the Versions list still lands at once in a Word file someone has open.

One-way: it decides who may change the wording from where while the company edits in Word, a permission, and it changes what happens to a person part way through a Word session. It replaces two earlier answers of the same day for an open Word file: a placeholder style no longer waits for the session to close (q.legal-template-placeholder-style-open-points), and Restore this version is no longer stopped while someone is in Word (q.legal-template-restore-a-version-while-others-work); both now sync into the open file live, as Clavia's own changes do. Publish is still stopped while a session is open, as Intake stops a send for signature (legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft).

---
id: dec.2026-11-27.templates-are-edited-in-word-or-in-clavia
kind: decision
title: A company setting decides whether templates are edited in Word or in Clavia, never both
status: agreed
---

# A company setting decides whether templates are edited in Word or in Clavia, never both

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
The request let a template's wording be changed both in Clavia and in Word. The PM asked for a setting so that only one of them is ever on. Is it one company setting, who sets it, and what does each mode do?

## 2. Choice

```decision
id: dec.2026-11-27.templates-are-edited-in-word-or-in-clavia
question: Templates are edited either in Word or in Clavia, never both. Is that one company setting in Settings › Templates, set by a Legal Admin, for every template, with Word mode (wording read only in Clavia, edited in Word, Editors in Reviewing) and Clavia mode (typed in Clavia, Open in Word becomes Download), and in both Clavia's changes still landing with live sync to Word?
options: [one company setting in Settings › Templates, set by a Legal Admin, for every template; Word mode or Clavia mode; Clavia's changes land in both, with live sync to Word | a setting on each template, set by its owner | both stay on, as the request wrote]
chosen: one company setting in Settings › Templates, set by a Legal Admin, for every template; Word mode or Clavia mode; Clavia's changes land in both, with live sync to Word
reason: Hitansh Chandra in chat on 2026-11-27, pm:request-2026-11-26-templates.md "in settings we would have the option to either edit in word or in Clavia. Both can never be done, so that solves a few problem." and, picking the recommended answer, pm:request-2026-11-26-templates.md "Settings › Templates, set by a Legal Admin, for every template."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-27
answers: []
changes: [legal-intake-settings.f.template-edit-mode, legal-intake-settings.set-template-edit-mode.r.a-legal-admin-picks-the-mode, legal-intake-settings.set-template-edit-mode.r.only-a-legal-admin, legal-intake-settings.set-template-edit-mode.r.two-admins-and-a-failed-save, legal-template.c.wording-is-edited-in-word, legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode, feat.templates-library.scope.edit-in-word-or-in-clavia, kind.template-edit-mode.word, kind.template-edit-mode.clavia, legal-intake-settings.set-template-edit-mode.t.the-two-modes]
may_change_if: a company needs some templates edited in Word and others in Clavia
```

## 3. Why
Since later on 2026-11-27 the one company setting stands, but "Editors in Reviewing" does not: Editors
change the draft directly in both modes (dec.2026-11-27.editors-edit-the-draft-directly); Word mode
makes the whole content read only in Clavia, not only the wording
(dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia); and in Clavia mode the template is
edited in Clavia's native editor (legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features).

One-way: it decides who may change the company's paper where, a permission, and a Legal Admin sets it for everyone. It replaces the request's "both are possible" (legal-template.r.wording-changes-in-clavia-only). Which mode holds before anyone sets it, and what happens to someone editing when it is switched, are two-way questions on legal-intake-settings.set-template-edit-mode.

---
id: dec.2026-11-29.the-word-file-is-the-draft-wording
kind: decision
title: The Word file is the draft's wording, kept in the app's own file storage
status: agreed
---

# The Word file is the draft's wording, kept in the app's own file storage

**Superseded on 2026-12-03** by dec.2026-12-03.templates-have-no-open-in-word: Templates have no Open in Word, no Word mode and no Word file in SharePoint, so what this decided no longer applies. This decision is left standing so that a reader knows what the book said before.

## 1. Question
The wording is shown laid out as its Word file (numbering, headings, bold, tables). Today a template keeps its wording as plain paragraphs (`blocks`). Where is the draft's wording kept?

## 2. Choice

```decision
id: dec.2026-11-29.the-word-file-is-the-draft-wording
question: Where is a template draft's wording kept?
options: [the Word file in the shared library folder is the draft's wording, and `blocks` keeps its text paragraph by paragraph for search, placeholders and Clavia, written together | `blocks` grows to hold numbering, bold and tables, and the Word file is made from it when opened | the Word file only]
chosen: the Word file is the draft's wording, kept in the app's own file storage; `blocks` keeps its text paragraph by paragraph for search, placeholders and Clavia, written together with the file; in Clavia mode it is edited in Clavia's own Word editor; in Word mode a working copy opens in SharePoint, as Intake's documents do, and goes back into the stored file when the session closes
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "The Word file is the draft wording and is always kept in the app own file storage" and pm:answers.md "blocks keeps its text paragraph by paragraph for search, placeholders and Clavia, written together with the file" and pm:answers.md "In Word mode a working copy opens in SharePoint, as Intake documents do, and goes back into the stored file when the session closes"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-wording-is-kept-as]
changes: [legal-template.f.blocks, legal-template.f.editor-file, legal-template.conflict.editor-shape-reused-on-purpose]
may_change_if: Hitansh Chandra answers q.legal-template-a-word-file-with-no-sharepoint with no Word file kept when no SharePoint is connected; this decision then holds only for a company with a SharePoint connection
```

## 3. Why
Vinay Khatri answered q.legal-template-wording-is-kept-as on a card on 2026-11-29. It is one-way: it sets the stored shape of a template's wording. The answer is the first option with one change: the Word file is kept in the app's own file storage, not in the SharePoint library folder, and the library folder holds the working copy Word mode opens, as Intake does (pm:answers.md "In Word mode a working copy opens in SharePoint, as Intake documents do, and goes back into the stored file when the session closes").

This page carries the answer for a company with a SharePoint connection only. The answer also keeps a Word file, edited in Clavia's own Word editor, when no SharePoint is connected, and lets editing fall back to that editor when SharePoint drops in Word mode. That clashes with legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download ("make no library folder and no Word file") and with legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, both decided by the PM. The answer itself says so (pm:answers.md "This needs Hitansh to agree that a Word file is kept when no SharePoint is connected"). Neither rule is changed here: that part waits on Hitansh Chandra's answer to q.legal-template-a-word-file-with-no-sharepoint (legal-template.conflict.a-word-file-with-no-sharepoint).

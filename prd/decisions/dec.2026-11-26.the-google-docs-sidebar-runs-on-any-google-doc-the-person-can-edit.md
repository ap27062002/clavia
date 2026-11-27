---
id: dec.2026-11-26.the-google-docs-sidebar-runs-on-any-google-doc-the-person-can-edit
kind: decision
title: The Google Docs sidebar runs on any Google Doc the person can edit
status: agreed
---

# The Google Docs sidebar runs on any Google Doc the person can edit

## 1. Question
Which Google Docs does the sidebar work on: every one the person may edit, or only Clavia's own documents? (q.google-docs-add-on-which-documents, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.the-google-docs-sidebar-runs-on-any-google-doc-the-person-can-edit
question: May the sidebar run on any Google Doc the person can edit, or only on a Clavia document opened from Clavia?
options: [any Google Doc the person can edit, as the Word pane runs on any Word document; only a Clavia document opened in Google Docs from Clavia (kind.legal-document-editor.google); any Google Doc, but runs, applies and undos write nothing to Clavia unless it is a Clavia document]
chosen: any Google Doc the person can edit, as the Word pane runs on any Word document
reason: the PM's answer on a card, pm:answers.md "any Google Doc the person can edit, as the Word pane runs on any Word document"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-which-documents]
changes: [google-docs-add-on.r.opens-from-the-add-on-menu]
may_change_if: the PM wants the sidebar kept to Clavia documents
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. The Word pane runs on any Word document, and the sidebar does the same in Google Docs. A Google Doc that is not a Clavia document gets no request, version or Activity from a run.

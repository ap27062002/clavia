---
id: dec.2026-11-11.one-edit-line-per-version
kind: decision
title: One edited line per person per version per 10 minutes; an older version sets the last editor
status: agreed
---

# One edited line per person per version per 10 minutes; an older version sets the last editor

## 1. Question
Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today?

## 2. Choice

```decision
id: dec.2026-11-11.one-edit-line-per-version
question: Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today?
options: [one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save (recommended); one line per person per document per 10 minutes as today, naming the version of its first save, and the last editor is set as on any save; one line per person per version, and only an edit to the newest version sets the last editor]
chosen: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
reason: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-11
answers: [q.legal-document-edit-in-place-burst-per-version]
changes: [legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document]
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document; it is not built yet.

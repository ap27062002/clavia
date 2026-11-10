---
id: dec.2026-11-11.a-delete-removes-each-versions-word-file
kind: decision
title: A delete removes each version's working Word file
status: agreed
---

# A delete removes each version's working Word file

## 1. Question
Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment?

## 2. Choice

```decision
id: dec.2026-11-11.a-delete-removes-each-versions-word-file
question: Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment?
options: [yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file (recommended); no: the working files stay in the folder, and only the copies inside Clavia are erased]
chosen: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
reason: pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-11
answers: [q.legal-document-delete-each-versions-word-file]
changes: [legal-document.delete.r.each-versions-word-file-on-delete]
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.delete.r.each-versions-word-file-on-delete; it is not built yet.

---
id: dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
kind: decision
title: An edit to an older version writes the usual edited line naming the version; deleting a document erases every version's copy
status: agreed
---

# An edit to an older version writes the usual edited line naming the version; deleting a document erases every version's copy

## 1. Question
Once every version has its own editable copy, what Activity line does an edit of an older version write, and what does a document's delete erase (feat.every-version-editable.scope.history-and-delete)? History and privacy are one-way doors.

## 2. Choice

```decision
id: dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
question: Once every version is editable, what does an edit of an older version write to the Activity, and what does deleting a document erase?
options: [an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy (recommended); something else]
chosen: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
reason: pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.every-version-editable-history-and-delete]
changes: [feat.every-version-editable.scope.history-and-delete]
may_change_if: the PM wants a separate line for edits to older versions, or a delete that keeps any copy
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying in thread e_6af2eb5c2a78505607cd144d to Sujal Aggarwal's comment e_6af318082a78505607d04675), "10 A", the recommended option. The edited line is the one typing writes today, one per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), with the version named. Nothing of feat.every-version-editable is built; until it is, the book's decided rules for today stand (a document has one editable doc, the newest version's, and an older version is shown read only, legal-document.edit-in-place.r.a-read-only-document-says-why). The action pages and rules this changes are owed by chg.2026-11-10.every-version-editable.

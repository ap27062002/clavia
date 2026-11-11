---
id: dec.2026-11-10.only-new-versions-get-an-editable-copy
kind: decision
title: Only versions added after every version is editable get their own editable copy; versions stored before stay read only
status: agreed
---

# Only versions added after every version is editable get their own editable copy; versions stored before stay read only

## 1. Question
Each version needs its own editable copy (feat.every-version-editable.scope.storage), a change to the stored data shape: a document holds one editable doc today, the newest version's (legal-document.f.artifact-id). Which versions get one, and what happens to the documents and versions stored today?

## 2. Choice

```decision
id: dec.2026-11-10.only-new-versions-get-an-editable-copy
question: Which versions get their own editable copy once every version is editable?
options: [every version gets one; versions stored today get theirs the first time they are opened (recommended); only versions added from now on are editable]
chosen: only versions added from now on are editable
reason: pm:answers.md "only versions added from now on are editable"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.every-version-editable-storage]
changes: [feat.every-version-editable.scope.storage, legal-document.edit-in-place.r.every-version-added-since-is-typed-into, legal-document.add.r.each-new-version-gets-its-own-editable-doc, legal-document.edit-in-place.r.a-read-only-document-says-why, legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file, legal-document.edit-in-place.t.read-only]
may_change_if: the PM wants versions stored today to become editable too
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying in thread e_6af2eb5c2a78505607cd144d to Sujal Aggarwal's comment e_6af318082a78505607d04675), "1B", the second option, not the recommended one. So no editable copy is made for a version stored before the feature is built, and such a version keeps the read-only older-version line. The rules that carry it, written by chg.2026-11-10.every-version-editable (LB-561): each version added from then on gets its own editable doc (legal-document.add.r.each-new-version-gets-its-own-editable-doc) and is typed into like the newest (legal-document.edit-in-place.r.every-version-added-since-is-typed-into); a version stored before keeps the older-version line (legal-document.edit-in-place.r.a-read-only-document-says-why) and opens in Word as a copy of itself (legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file). None of it is built yet. What becomes of the newest version stored before, which holds the document's one live doc, is q.legal-document-add-the-last-version-stored-before.

**The PM overruled this on 2026-11-09.** Every version is editable now, the stored-before ones
with the rest: q.legal-document-every-version-is-editable-independently holds, and the carve-out
below is kept only as what stood before it.

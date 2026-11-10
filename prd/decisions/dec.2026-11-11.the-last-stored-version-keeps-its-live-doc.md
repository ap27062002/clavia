---
id: dec.2026-11-11.the-last-stored-version-keeps-its-live-doc
kind: decision
title: The newest version stored before every version was editable keeps its live doc and stays editable
status: agreed
---

# The newest version stored before every version was editable keeps its live doc and stays editable

## 1. Question
The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version?

## 2. Choice

```decision
id: dec.2026-11-11.the-last-stored-version-keeps-its-live-doc
question: The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version?
options: [it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own (recommended); it becomes read only like the other versions stored before, and the words typed into it are kept on it, read only, as "v<n> with edits" (legal-document.edit-in-place.r.typed-text-stays-on-its-version)]
chosen: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
reason: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-11
answers: [q.legal-document-add-the-last-version-stored-before]
changes: [legal-document.add.r.the-last-version-stored-before]
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.add.r.the-last-version-stored-before; it is not built yet.

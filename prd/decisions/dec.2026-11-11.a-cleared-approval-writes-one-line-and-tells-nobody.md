---
id: dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody
kind: decision
title: A cleared approval writes one Activity line and tells nobody
status: agreed
---

# A cleared approval writes one Activity line and tells nobody

## 1. Question
Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told?

## 2. Choice

```decision
id: dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody
question: Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told?
options: [one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody (recommended); the same line, and the approvers are told by the app's usual notice, as a withdrawn approval tells them; no line and no message: the version simply no longer shows as approved]
chosen: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
reason: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-11
answers: [q.legal-document-edit-in-place-a-cleared-approval-who-is-told]
changes: [legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval]
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval; it is not built yet.

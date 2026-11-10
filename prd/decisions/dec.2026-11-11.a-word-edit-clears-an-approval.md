---
id: dec.2026-11-11.a-word-edit-clears-an-approval
kind: decision
title: A Word session's edits clear an approved version's approval
status: agreed
---

# A Word session's edits clear an approved version's approval

## 1. Question
Once every version is editable, editing an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). Today a Word edit leaves a waiting approval as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). When a Word session's edits come back into an approved version, does that clear its approval too?

## 2. Choice

```decision
id: dec.2026-11-11.a-word-edit-clears-an-approval
question: Once every version is editable, editing an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). Today a Word edit leaves a waiting approval as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). When a Word session's edits come back into an approved version, does that clear its approval too?
options: [yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything (recommended); no: a Word edit leaves the approval as it is, as it leaves a waiting approval]
chosen: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
reason: pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-11
answers: [q.legal-document-edit-in-place-a-word-edit-and-an-approval]
changes: [legal-document.edit-in-place.r.a-word-edit-and-an-approved-version]
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.edit-in-place.r.a-word-edit-and-an-approved-version; it is not built yet.

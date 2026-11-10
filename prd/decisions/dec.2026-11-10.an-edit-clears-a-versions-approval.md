---
id: dec.2026-11-10.an-edit-clears-a-versions-approval
kind: decision
title: Editing an approved version clears its approval, and a waiting approval asks to restart
status: agreed
---

# Editing an approved version clears its approval, and a waiting approval asks to restart

## 1. Question
A version carries its approval (legal-document.f.versions). Once an approved older version can be edited, does the edit clear or keep the approval, and does a waiting approval restart (feat.every-version-editable.scope.approvals)?

## 2. Choice

```decision
id: dec.2026-11-10.an-edit-clears-a-versions-approval
question: Once every version is editable, what does an edit do to that version's approval?
options: [editing an approved version clears its approval, and a waiting approval asks to restart (recommended); the approval stays]
chosen: editing an approved version clears its approval, and a waiting approval asks to restart
reason: pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.every-version-editable-approvals]
changes: [feat.every-version-editable.scope.approvals, legal-document.edit-in-place.r.an-edit-clears-the-versions-approval]
may_change_if: the PM wants an approval to survive small edits
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying in thread e_6af2eb5c2a78505607cd144d to Sujal Aggarwal's comment e_6af318082a78505607d04675), "7 A", the recommended option. A waiting approval asks to restart as it does on the newest version today (legal-document.save-version.r.asks-to-restart-a-waiting-approval). The rule that carries it, written by chg.2026-11-10.every-version-editable (LB-561), is legal-document.edit-in-place.r.an-edit-clears-the-versions-approval; a waiting approval keeps legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval, on any version. What the clear writes and who is told is q.legal-document-edit-in-place-a-cleared-approval-who-is-told. None of it is built yet.

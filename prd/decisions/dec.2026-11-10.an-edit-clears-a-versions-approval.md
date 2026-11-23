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
slice: slice.legal-document-every-version-editable
question: Once every version is editable, what does an edit do to that version's approval?
options: [editing an approved version clears its approval, and a waiting approval asks to restart; the approval stays]
chosen: editing an approved version clears its approval, and a waiting approval asks to restart
reason: pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-10
date: 2026-11-10
answers: [q.every-version-editable-approvals]
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
changes: [feat.every-version-editable.scope.approvals, legal-document.edit-in-place.r.an-edit-clears-the-versions-approval]
row_answer: clear
rule_text:
- legal-document.edit-in-place.r.an-edit-clears-the-versions-approval: **When** a save made on the request page changes the words of a version that is approved, on the newest version or an older one, whether typed in place, applied or undone from a card, or settled by accepting or rejecting a change, **the system shall** clear that version's approval, so the version no longer shows as approved; **when** that version has an approval waiting instead, the person who edited it on the page **shall** be asked to restart it when they leave the document, as legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval says, on an older version as on the newest. What a Word session's edits do to an approved version is legal-document.edit-in-place.r.a-word-edit-and-an-approved-version. A change Clavia proposes from a chat is a tracked change that waits for legal (legal-document.propose-edits-by-chat), so it is the accept of it that clears the approval. Not built yet: today an edit never touches an approval.
reference: pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
reference_option: editing an approved version clears its approval, and a waiting approval asks to restart
door_tests:
- stored data: yes, the clear rewrites the stored approval on a version (both the ap and the older approval keys of legal-document.f.versions)
- people part way: yes, approvers already asked about a version, and versions already approved, change state under people part way through an approval
- deletes data: yes, a cleared approval is a record that is removed from the version and does not come back by undoing the edit
- sends to real people: yes, a waiting approval asks to restart, and Restart approval withdraws the ask and asks the approvers again
- money: no, nothing is charged
- law or privacy: yes, an approval is a legal sign-off on contract words, and keeping it on changed words would show approval of words nobody approved
- permissions: no, the same people may edit and approve as today
may_change_if: the PM wants an approval to survive small edits
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying in thread e_6af2eb5c2a78505607cd144d to Sujal Aggarwal's comment e_6af318082a78505607d04675), "7 A", the recommended option. A waiting approval asks to restart as it does on the newest version today (legal-document.save-version.r.asks-to-restart-a-waiting-approval). The rule that carries it, written by chg.2026-11-10.every-version-editable (LB-561), is legal-document.edit-in-place.r.an-edit-clears-the-versions-approval; a waiting approval keeps legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval, on any version. What the clear writes and who is told is q.legal-document-edit-in-place-a-cleared-approval-who-is-told. None of it is built yet.

### 1. Restate the case
Ana (legal) types one word into v2 of the Northwind NDA, which Bo approved last week; v3 is the newest. The save must do something to v2's approval. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path (no save path knows which version it wrote into, and Approval has no clear op).

### 2. Who is hurt, and how many
Each approver whose sign-off sits on a version that is later edited (1 or more per ask), and each legal person who edits an approved or waiting version. The number of approved versions is unknown: count on the tenant. Only versions added once every version is editable, plus the last version stored before, can be edited (dec.2026-11-10.only-new-versions-get-an-editable-copy).

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "7 A": pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart". That is the first option.

### 4. What our code does today
The clear is decided and not built (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval): only the newest version takes typing, and no save path calls Approval. The save records only the document and revision: be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json "The live doc's revision after the save".

### 5. Options
1. Editing an approved version clears its approval, and a waiting approval asks to restart (the PM's answer).
2. The approval stays: an edit never touches an approval, as today.

### 6. Cost to people part way through
An approver who already approved v2: under 1 the approval goes after an edit and v2 no longer shows approved; under 2 it stays on words they never saw. An approver asked about v2 and not yet answered: under 1 the editor is asked to restart when leaving, and Restart approval sends a withdraw and a new ask; under 2 they answer on changed words.

### 7. Data shape and undo
Option 1 writes the cleared state onto the version's stored approval; a cleared approval cannot be put back by undoing the words, the approvers must approve again. Option 2 stores nothing new. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words; keeping it after the words change misstates what was approved. No personal data is added. GDPR: n/a beyond the names already on the approval. No marketing mail, so CAN-SPAM n/a.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "7 A"). Pre-mortem: 3 months later a version still shows approved after an Apply, because only the typing path cleared it (hp.approval-clear-has-no-version-path). Guard: every save path (typing, Apply, Undo, Accept or Reject, a Word edit) clears both keys of the version it wrote into, proven one by one.

### 10. Proof that it works
Given v2 of document D1 approved by Bo, v3 the newest and approved by Cy, and Ana a legal person
When Ana types one word into v2 and it saves
Then v2 no longer shows approved (neither ap nor approval says approved), v3 still shows approved, and the request's Activity has one line saying the edit cleared v2's approval

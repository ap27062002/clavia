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
slice: slice.legal-document-every-version-editable
question: Once every version is editable, editing an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). Today a Word edit leaves a waiting approval as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). When a Word session's edits come back into an approved version, does that clear its approval too?
options: [yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything; no: a Word edit leaves the approval as it is, as it leaves a waiting approval]
chosen: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
reason: pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-edit-in-place-a-word-edit-and-an-approval]
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
changes: [legal-document.edit-in-place.r.a-word-edit-and-an-approved-version]
row_answer: clear
rule_text:
- legal-document.edit-in-place.r.a-word-edit-and-an-approved-version: **When** a Word session's edits come back into a version that is approved, **the system shall** clear that version's approval, as any edit does (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval), with the line of legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval, and **shall not** ask anybody to restart anything; a waiting approval stays as it is after a Word edit (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). Not built yet.
reference: pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything"
reference_option: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
door_tests:
- stored data: yes, the Word sync rewrites the stored approval on the version its file came back into
- people part way: yes, a version already approved, and a Word session open on it when the build ships, lose the approval on the next words that come back
- deletes data: yes, the cleared approval is removed from the version and does not come back by undoing the words
- sends to real people: no, the chosen option sends nothing (nobody is asked to restart, and the line of legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval sends no message)
- money: no, nothing is charged
- law or privacy: yes, an approval is a legal sign-off on contract words; the other option keeps it on words changed in Word
- permissions: no, the same people may open in Word and approve as today
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.edit-in-place.r.a-word-edit-and-an-approved-version; it is not built yet.

### 1. Restate the case
Roger (legal) opens approved v2 of the Northwind NDA in Word, changes a clause and closes the file; v2's words come back into v2's editable doc. Does v2 stay approved? Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path (the Word sync never calls Approval today).

### 2. Who is hurt, and how many
Each approver (1 or more per ask) whose sign-off sits on a version later edited in Word, and each person who opens an approved version in Word. The count of approved versions is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. The answer row: pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything". Two older PM-side answers do not clash with it: pm:answers.md "editing in Word does not disturb a pending approval" covers a waiting approval, which this choice keeps as it is, and pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart" covers any edit of an approved version.

### 4. What our code does today
The Word sync writes the words back and never touches an approval: legal-document.edit-in-place.r.a-word-edit-and-an-approved-version says "Not built yet", and a waiting approval stays after a Word edit (dec.2026-11-03.an-edit-asks-before-restarting-an-approval).

### 5. Options
1. Yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything.
2. No: a Word edit leaves the approval as it is, as it leaves a waiting approval (today).

### 6. Cost to people part way through
An approver who approved v2: under 1 v2 no longer shows approved once Roger's words come back; under 2 v2 still shows approved on words they never saw. A Word session open on v2 when the build ships: under 1 its next sync clears the approval; under 2 nothing changes.

### 7. Data shape and undo
Option 1 writes the cleared state onto the version's stored approval from the Word sync; a cleared approval comes back only by approving again. Option 2 stores nothing new. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words; option 2 shows approval of words changed after it. No personal data is added. GDPR n/a beyond names already on the approval; CAN-SPAM n/a: nothing is sent.

### 9. Pick and why
The person's answer: option 1 (Sujal Aggarwal, 2026-11-11, in chat, the recommended option). Pre-mortem: 3 months later a version edited in Word still shows approved, because the timer sync path wrote the words without the clear while the close path cleared it. Guard: both Word paths (close and timer) clear, proven separately.

### 10. Proof that it works
Given v2 of document D1 approved by Bo, v3 approved by Cy, and Roger with v2 open in Word
When Roger changes a clause in Word and closes the file, and the words come back into v2
Then v2 no longer shows approved, v3 still shows approved, the request's Activity has one line saying the edit cleared v2's approval, and nobody is asked or told anything

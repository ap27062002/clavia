---
id: dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval
kind: decision
title: Leaving a document after editing a version that waits for approval asks whether to restart the approval
status: agreed
---

# Leaving a document after editing a version that waits for approval asks whether to restart the approval

## 1. Question
dec.2026-11-03.an-edit-asks-before-restarting-an-approval asked the person after Save as Version.
Save as Version is gone (dec.2026-11-03.save-as-version-is-removed). When is the work done now, and what
is asked?

## 2. Choice

```decision
id: dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval
slice: slice.legal-document-doc-playbook-ask
question: When is in-place editing done, so the person is asked to restart a waiting approval?
options: [when they leave the document after edits: close the pane, switch document or version, or leave the page; after each pause in typing; never]
chosen: when they leave the document after edits: close the pane, switch document or version, or leave the page
reason: the PM's answer relayed by Vinay Khatri on 2026-11-04, pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval", and his choice pm:answers.md "done editing = when they leave the document"
door: one-way
decided_by: person: Vinay Khatri
date: 2026-11-04
answers: [q.legal-document-restart-approval-on-leave]
cases: [hp.apply-into-a-waiting-approval]
reference: pm:answers.md "done editing = when they leave the document"
reference_option: when they leave the document after edits: close the pane, switch document or version, or leave the page
door_tests:
- stored data: no, Restart approval uses the approval rows that exist
- people part way: yes, approvers already asked about a version are part way through an approval
- deletes data: no, nothing is removed
- sends to real people: yes, Restart approval tells the approvers the ask was withdrawn and asks them again
- money: no, nothing is charged
- law or privacy: no, no personal data moves
- permissions: no, the same people may restart an approval
changes: [legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval, legal-document.edit-in-place.t.restart-approval]
may_change_if: the PM team wants the ask at another moment
```

## 3. Why
**One-way door.** Restart approval asks the approvers again, and that ask reaches real people.
The approvers hear of it only when the person picks Restart approval. Not built yet.

For slice.legal-document-doc-playbook-ask this decision is context for hp.apply-into-a-waiting-approval only: it settles when typing asks, not whether an apply asks. That hard part stays open on q.legal-document-apply-suggestion-restart-approval.

### 1. Restate the case
Ana typed into v2 of D1, which waits for approval from Bo, and then closes the pane. When is she asked to restart the approval? Row: legal-document.apply-suggestion.k.approval-waiting. Hard part: hp.apply-into-a-waiting-approval.

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting (1 or more per ask), and each person who edits such a version. Unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval", with done editing chosen as leaving the document.

### 4. What our code does today
legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval, decided by dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval, not built yet.

### 5. Options
1. When they leave the document after edits.
2. After each pause in typing.
3. Never.

### 6. Cost to people part way through
Bo, mid-approval: under 1 Bo hears of the edit only if the editor picks Restart approval on leaving; under 2 Bo could be asked many times; under 3 Bo approves changed words without knowing.

### 7. Data shape and undo
No new shape. A Restart approval message, once sent, cannot be taken back.

### 8. Law and privacy
n/a: no personal data moves; Restart approval is an in-app ask to colleagues, not marketing mail.

### 9. Pick and why
The person's answer: option 1 (Vinay Khatri for the PM, 2026-11-04). For this slice it settles when the ask comes, not whether an apply counts; that is q.legal-document-apply-suggestion-restart-approval. Pre-mortem: a closed browser tab shows no ask (q.legal-document-restart-approval-on-tab-close).

### 10. Proof that it works
Given v2 of D1 waits for approval from Bo and Ana typed into v2
When Ana closes the pane
Then she is asked "v2 is waiting for approval from Bo. You edited it. Restart the approval?" with Restart approval and Keep it

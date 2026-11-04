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
question: When is in-place editing done, so the person is asked to restart a waiting approval?
options: [when they leave the document after edits: close the pane, switch document or version, or leave the page (recommended) | after each pause in typing | never]
chosen: when they leave the document after edits: close the pane, switch document or version, or leave the page (recommended)
reason: the PM's answer relayed by Vinay Khatri on 2026-11-04, pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval", and his choice pm:answers.md "done editing = when they leave the document"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-04
answers: [q.legal-document-restart-approval-on-leave]
changes: [legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval, legal-document.edit-in-place.t.restart-approval]
may_change_if: the PM team wants the ask at another moment
```

## 3. Why
**One-way door.** Restart approval asks the approvers again, and that ask reaches real people.
The approvers hear of it only when the person picks Restart approval. Not built yet.

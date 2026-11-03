---
id: dec.2026-11-03.an-edit-asks-before-restarting-an-approval
kind: decision
title: After an edit is saved as a version, the person is asked whether to ask for a waiting approval again
status: agreed
---

# After an edit is saved as a version, the person is asked whether to ask for a waiting approval again

## 1. Question
An approval waits on one version of a document (`ap` on that version, written by
`Legal Document | Approval`). A Word edit does not disturb it (pm:answers.md "editing in Word does not disturb a pending approval").
When someone edits the document in place and saves it as the next version, should the approval waiting
on the version before be asked again on the new one?

## 2. Choice

```decision
id: dec.2026-11-03.an-edit-asks-before-restarting-an-approval
question: Does an inline edit, once saved as a version, restart an approval waiting on the version before?
options: [ask the person after the version is saved: Restart approval stops the old ask and asks the same people again on the new version, Keep it leaves it on the old one (recommended) | never: an inline edit leaves the approval where it is, as a Word edit does | always: the new version replaces the old ask by itself]
chosen: ask the person after the version is saved: Restart approval stops the old ask and asks the same people again on the new version, Keep it leaves it on the old one (recommended)
reason: answered by the PM and relayed by Vinay Khatri on 2026-11-03, pm:answers.md "yes but after the work is done ask the user that they have made a edit do they want to restart the pending approval"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-03
answers: [q.legal-document-edit-restarts-approval]
changes: [legal-document.save-version.r.asks-to-restart-a-waiting-approval, legal-document.save-version.t.restart-approval]
may_change_if: the PM team wants an inline edit to leave an approval alone, as a Word edit does
```

## 3. Why
**One-way door.** Restart approval asks the approvers again, and that ask is sent to real people.

**Only after the work is done.** Typing never touches an approval: it changes the live doc, not a
version, and an approval is on a version. Save as Version is the moment the work is done, so that is
when the person is asked. Restart approval replaces the old ask (`op: replace`, said in its Activity
line as replaced by the new version) and asks the same people, level by level, with the same number of
days, on the new version (`op: ask`). Keep it leaves the ask where it was.

---
id: feat.every-version-editable
kind: feature
title: Every version of a document is editable
part: part-4-requests
depth: unknown
status: draft
actors: [actor.lawyer, actor.legal-admin]
load: n/a: the same people edit the same documents as edit the newest version today; the load is asked with the action pages this feature owes
cost: n/a: no new call kind; the editable copy each version keeps is storage, asked with the action pages this feature owes
---

# Every version of a document is editable

Asked for on 2026-11-10 by Apoorva Ankit (PM) on Atlas LB-542 (comment e_6af30fec2a78505607cfce8f), in place of an answer to where an apply on an older version writes ([request](../../prd-work/pm/request-2026-11-10-every-version-editable.md), finding f.2026-11-10-every-version-editable). Sujal Aggarwal ruled the same day that it is a feature of its own, not part of LB-542. The change note is chg.2026-11-10.every-version-editable.

**Nothing here is built, and nothing here changes what the book says is true today.** Until this feature is built, a document has one editable doc, the newest version's (legal-document.f.artifact-id), an older version is a saved copy shown read only with "This is an older version. Go back to the latest to edit." (legal-document.edit-in-place.r.a-read-only-document-says-why), and a playbook or Ask Clavia card takes no apply on an older version (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable). The rows below say what the feature will do once built; the action pages and rules that carry them are owed (§6).

## 1. Job
When a request's document has several versions, I want to open any of them and work on it with every action the newest version has, so I can fix or finish an earlier version without first making it the newest.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.every-version-editable.scope.storage | in | each version added from now on has its own editable copy; versions stored before the feature is built stay read only | the PM chose that only versions added from now on are editable (dec.2026-11-10.only-new-versions-get-an-editable-copy, q.every-version-editable-storage) | pm:answers.md "only versions added from now on are editable" |
| feat.every-version-editable.scope.saving | in | every version stays editable after it is saved; Save version still adds the next version from the newest | taken as the default when the PM skipped the question (dec.2026-11-10.every-version-stays-editable-when-saved, q.every-version-editable-saving) | pm:answers.md "every version stays editable, and Save version still adds the next version from the newest" |
| feat.every-version-editable.scope.track-changes | in | Track changes and Show changes on any version; each version keeps its own tracked changes, accepted or rejected on that version | the PM chose it (q.every-version-editable-track-changes) | pm:answers.md "each version keeps its own tracked changes, accepted or rejected on that version" |
| feat.every-version-editable.scope.compare | in | comparing two versions; a comparison always shows each version as it stands now, so it follows later edits | the PM said it in her own words (q.every-version-editable-compare) | pm:answers.md "comapre always takes the present state of the doc" |
| feat.every-version-editable.scope.comments | in | comment threads on any version; a thread stays on its version, on its words | the PM chose it (q.every-version-editable-comments) | pm:answers.md "a thread stays on its version, on its words" |
| feat.every-version-editable.scope.open-in-word | in | Open in Word on any version: each version opens as its own working Word file, and edits come back into that version | the PM chose it (q.every-version-editable-open-in-word) | pm:answers.md "each version opens as its own working Word file, and edits come back into that version" |
| feat.every-version-editable.scope.approvals | in | editing an approved version clears its approval, and a waiting approval asks to restart | the PM chose it (dec.2026-11-10.an-edit-clears-a-versions-approval, q.every-version-editable-approvals) | pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart" |
| feat.every-version-editable.scope.signing | in | while any version is out for signature or signed, every version of that document is locked | the PM chose it; the signing lock (legal-document.f.locked) covers the whole document (q.every-version-editable-signing) | pm:answers.md "while any version is out for signature or signed, every version of that document is locked" |
| feat.every-version-editable.scope.playbook-and-ask | in | a playbook run, Apply and Undo in the document's side pane work on the version on show | the PM chose it; until this is built, Apply is off on an older version (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable, q.every-version-editable-playbook-and-ask) | pm:answers.md "a run, Apply and Undo work on the version on show" |
| feat.every-version-editable.scope.history-and-delete | in | an edit to an older version writes the usual edited line naming the version; deleting a document erases every version's copy | the PM chose it (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy, q.every-version-editable-history-and-delete) | pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.every-version-editable.step.open-version | pick an older version in the version menu and type into it | screen.request-page.live-doc | legal-document.edit-in-place |

## 4. Work with no screen
None: every edit is started by a person on the request page or in Word.

## 5. Targets
None: the load and cost are n/a in the front matter, asked again with the action pages this feature owes.

## 6. Slices
None: no slice is written. The action pages and rules this feature changes (legal-document.edit-in-place, legal-document.track-changes, legal-document.accept-reject-change, the compare action, the comment actions, legal-document.open-in-editor, legal-document.save-version, the signing lock, legal-document.run-playbook, legal-document.apply-suggestion, legal-document.undo-suggestion, legal-document.delete) are owed by a pass of their own (chg.2026-11-10.every-version-editable), written so the book still says what is true until it is built.

## 7. Questions about scope
Depth is open: q.every-version-editable-depth on [features.md](../part-0-front/features.md). The ten questions this request raised are on features.md too, q.every-version-editable-storage to q.every-version-editable-history-and-delete. Apoorva Ankit answered them on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217): nine in her words, and question 2 (saving) by the recommended option, since she skipped it and the asking comment said a skipped question takes the recommended one. The four one-way doors have decision pages: dec.2026-11-10.only-new-versions-get-an-editable-copy, dec.2026-11-10.every-version-stays-editable-when-saved, dec.2026-11-10.an-edit-clears-a-versions-approval and dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy.

Her storage answer ("1B") means not quite every version: a version stored before this is built stays read only, so legal-document.edit-in-place.r.a-read-only-document-says-why keeps its older-version line for those. Her compare answer means a comparison is never frozen, so the compare action owes a line on what a comparison shows of a version being edited at the same time.

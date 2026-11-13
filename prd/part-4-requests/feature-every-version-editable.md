---
id: feat.every-version-editable
kind: feature
title: Every version of a document is editable
part: part-4-requests
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin]
load: n/a: the same people edit the same documents as edit the newest version today, through the same saves, Word sessions and side pane; editing an older version adds no new kind of call, so the request page's and the side pane's own targets hold (target.request-doc-pane-load)
cost: n/a: no new call kind; every version keeps one editable doc of its own, the versions stored before included, which is storage the PM chose by dec.2026-11-09.every-version-is-editable-the-stored-before-included, and a run or an answer on an older version costs what one on the newest does (cost.request-doc-playbook-run, cost.request-doc-ask-answer)
---

# Every version of a document is editable

Asked for on 2026-11-10 by Apoorva Ankit (PM) on Atlas LB-542 (comment e_6af30fec2a78505607cfce8f), in place of an answer to where an apply on an older version writes ([request](../../prd-work/pm/request-2026-11-10-every-version-editable.md), finding f.2026-11-10-every-version-editable). Sujal Aggarwal ruled the same day that it is a feature of its own, not part of LB-542, and chose full depth on 2026-11-11 (dec.2026-11-11.every-version-editable-depth). The change note is chg.2026-11-10.every-version-editable (LB-561).

**Not built.** The code keeps a single editable doc per document, for its newest version (legal-document.f.artifact-id), and draws every older version read only (legal-document.edit-in-place.r.a-read-only-document-says-why). Each rule this feature adds is the target, marked "Not built yet" on the action page that holds it; the side pane's answer is dec.2026-11-10.the-side-pane-works-on-the-version-on-show.

## 1. Job
When a request's document has several versions, I want to open any of them and work on it with every action the newest version has, so I can fix or finish an earlier version without first making it the newest.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.every-version-editable.scope.storage | in | every version has its own editable copy, the versions stored before the feature included: each version added from now on gets one when it is added, the newest stored before keeps its live doc (dec.2026-11-11.the-last-stored-version-keeps-its-live-doc), and every other stored version is owed one (legal-document.add.r.each-new-version-gets-its-own-editable-doc) | the PM ruled on 2026-11-09 that every version is editable, the stored-before ones included (dec.2026-11-09.every-version-is-editable-the-stored-before-included, q.legal-document-every-version-is-editable-independently), overruling his "1B" of 2026-11-10 (dec.2026-11-10.only-new-versions-get-an-editable-copy) | pm:answers.md "every version of a document is editable, the versions stored before included" |
| feat.every-version-editable.scope.saving | in | every version stays editable after it is saved; Save version still adds the next version from the newest | taken as the default when the PM skipped the question (dec.2026-11-10.every-version-stays-editable-when-saved, q.every-version-editable-saving) | pm:answers.md "every version stays editable, and Save version still adds the next version from the newest" |
| feat.every-version-editable.scope.track-changes | in | Track changes and Show changes on any version; each version keeps its own tracked changes, accepted or rejected on that version | the PM chose it (q.every-version-editable-track-changes) | pm:answers.md "each version keeps its own tracked changes, accepted or rejected on that version" |
| feat.every-version-editable.scope.compare | in | comparing two versions; a comparison always shows each version as it stands now, so it follows later edits | the PM said it in his own words (q.every-version-editable-compare) | pm:answers.md "comapre always takes the present state of the doc" |
| feat.every-version-editable.scope.comments | in | comment threads on any version; a thread stays on its version, on its words | the PM chose it (q.every-version-editable-comments) | pm:answers.md "a thread stays on its version, on its words" |
| feat.every-version-editable.scope.open-in-word | in | Open in Word on any version: each version opens as its own working Word file, and edits come back into that version | the PM chose it (q.every-version-editable-open-in-word) | pm:answers.md "each version opens as its own working Word file, and edits come back into that version" |
| feat.every-version-editable.scope.approvals | in | editing an approved version clears its approval, and a waiting approval asks to restart | the PM chose it (dec.2026-11-10.an-edit-clears-a-versions-approval, q.every-version-editable-approvals) | pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart" |
| feat.every-version-editable.scope.signing | in | any version, a comparison included, may be sent for signature, picked from a dropdown of versions in the send dialog, as it stands now with its edits, not only the newest; only the version out for signature or signed is locked, and every other version of that document stays editable and sendable; a send is refused while that version is open in Word. The send dialog and the any-version send are LB-595's build, which goes first; this feature adds only the lock on the version sent and the Word-session check, after LB-595's Signing is deployed | the PM ruled it on 2026-11-09 (dec.2026-11-09.the-signing-lock-covers-the-version-sent, q.legal-document-the-signing-lock-covers-the-version-sent, legal-document.r.the-signing-lock-covers-the-version-sent), overruling his "8 A" of 2026-11-10 (q.every-version-editable-signing); on 2026-11-11 he let any version be sent (dec.2026-11-11.an-edited-version-leaves-as-it-stands), and the same day on Atlas LB-595 comparisons too (q.legal-request-signing-where-and-what-may-be-sent) | pm:answers.md "only the version sent for signature or signed is locked" · pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest" · pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog" |
| feat.every-version-editable.scope.playbook-and-ask | in | a playbook run, Apply and Undo in the document's side pane work on the version on show | the PM chose it (dec.2026-11-10.the-side-pane-works-on-the-version-on-show, q.every-version-editable-playbook-and-ask); it replaces the interim rule that kept Apply off on every older version until this is built | pm:answers.md "a run, Apply and Undo work on the version on show" |
| feat.every-version-editable.scope.history-and-delete | in | an edit to an older version writes the usual edited line naming the version; deleting a document erases every version's copy | the PM chose it (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy, q.every-version-editable-history-and-delete) | pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.every-version-editable.step.open-version | pick an older version in the version menu and type into it | screen.request-page.live-doc | legal-document.edit-in-place |
| feat.every-version-editable.step.track-on-a-version | turn Track changes on and type into the older version, so the edits are marked on it | screen.request-page.live-doc-track-changes | legal-document.track-changes |
| feat.every-version-editable.step.settle-on-a-version | accept or reject the older version's tracked changes | screen.request-page.live-doc-more | legal-document.accept-reject-change |
| feat.every-version-editable.step.word-on-a-version | open the older version in Word, edit it there, and close Word | screen.request-page.open-in-word | legal-document.open-in-editor |
| feat.every-version-editable.step.run-on-a-version | run a playbook on the older version in its side pane | screen.request-doc-playbook.run | legal-document.run-playbook |
| feat.every-version-editable.step.apply-on-a-version | apply a card's wording into the older version | screen.request-doc-playbook.apply | legal-document.apply-suggestion |

## 4. Work with no screen
None: every edit is started by a person on the request page or in Word. A Word session's words come back into its version when the session closes (legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version), on the editor's own timer, not a new piece of work.

## 5. Targets
None: no new target. The load and cost are n/a in the front matter, with the request page's and the side pane's own targets holding.

## 6. Slices
None: no slice is written yet. The rules are on the action pages the feature changes, each with its own feature home: legal-document.edit-in-place, legal-document.add, legal-document.track-changes, legal-document.accept-reject-change, legal-document.open-in-editor, legal-document.reclaim-as-version, legal-document.run-playbook, legal-document.apply-suggestion, legal-document.undo-suggestion, legal-document.ask-in-pane, legal-document.download, legal-document.delete and legal-comment.sync-comment, and the always-true rules on legal-document and legal-comment (chg.2026-11-10.every-version-editable lists every one).

## 7. Questions about scope
Depth is full (dec.2026-11-11.every-version-editable-depth). Apoorva Ankit answered the ten questions this request raised on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217): nine in his words, and question 2 (saving) by the recommended option, since he skipped it and the asking comment said a skipped question takes the recommended one. The four one-way doors have decision pages: dec.2026-11-10.only-new-versions-get-an-editable-copy, dec.2026-11-10.every-version-stays-editable-when-saved, dec.2026-11-10.an-edit-clears-a-versions-approval and dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy; the side pane's answer has dec.2026-11-10.the-side-pane-works-on-the-version-on-show.

"1B" kept the versions already in the store read only; the PM overruled it on 2026-11-09 (dec.2026-11-09.every-version-is-editable-the-stored-before-included), so every stored version is owed an editable doc of its own, and the newest of each document keeps its live doc as before (dec.2026-11-11.the-last-stored-version-keeps-its-live-doc). The same day he ruled that only the version sent for signature is locked (dec.2026-11-09.the-signing-lock-covers-the-version-sent), in place of "8 A". Writing the action pages left eleven questions his answers do not settle; Sujal Aggarwal decided the seven one-way doors on 2026-11-11 by their recommended options, and the four two-way doors run on their defaults. The eleven: q.legal-document-add-the-last-version-stored-before, q.legal-document-edit-in-place-a-word-edit-and-an-approval, q.legal-document-propose-edits-by-chat-which-version, q.legal-document-add-a-versions-editable-doc-cannot-be-made, q.legal-document-edit-in-place-a-cleared-approval-who-is-told, q.legal-document-edit-in-place-burst-per-version, q.legal-document-a-kept-comparison-follows-later-edits, q.legal-document-run-playbook-switching-versions, q.legal-document-open-in-editor-the-band-names-the-version, q.legal-document-delete-each-versions-word-file and q.legal-document-download-an-edited-older-version.

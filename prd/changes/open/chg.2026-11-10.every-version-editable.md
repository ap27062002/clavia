---
id: chg.2026-11-10.every-version-editable
kind: change
title: Every version of a document is editable, with all the actions of the newest version
status: open
---

# Every version of a document is editable, with all the actions of the newest version

## 1. Why
Apoorva Ankit (PM) asked on Atlas LB-542 on 2026-11-10 (comment e_6af30fec2a78505607cfce8f) for every version of a document to be editable, with all the actions of the latest version (prd-work/pm/request-2026-11-10-every-version-editable.md). Sujal Aggarwal ruled it a feature of its own, built after Playbook and Ask Clavia (chg.2026-11-10.doc-playbook-ask). Its ten questions, first written as prose in finding f.2026-11-10-every-version-editable, were asked in comment e_6af318082a78505607d04675; he answered them in comment e_6af31a50fca19c09b4c26217 the same day. Nine are his own words; question 2 (saving) he skipped, and the asking comment said a skipped question takes the recommended option, so it is recorded as that default, not as his words. The four one-way doors (storage, saving, approvals, history and delete) have decision pages decided_by Apoorva Ankit.

**What this note now carries (LB-561, 2026-11-11).** Sujal Aggarwal chose full depth on 2026-11-11 (dec.2026-11-11.every-version-editable-depth). This pass writes the rules every answer implies on the pages of the actions the feature changes, each marked "Not built yet": typing into an older version (legal-document.edit-in-place), a new version and its editable doc (legal-document.add), tracked changes and their settling per version (legal-document.track-changes, legal-document.accept-reject-change), Open in Word per version and its words coming back (legal-document.open-in-editor, legal-document.reclaim-as-version), the side pane on the version on show (legal-document.run-playbook, legal-document.apply-suggestion, legal-document.undo-suggestion, legal-document.ask-in-pane), Download (legal-document.download), delete (legal-document.delete), comments (legal-comment, legal-comment.sync-comment), and three always-true rules on legal-document (the signing lock, compare, a kept comparison). The side pane's answer gets its own decision, dec.2026-11-10.the-side-pane-works-on-the-version-on-show, which replaces the interim 0B decision (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable); its rule is renamed to legal-document.apply-suggestion.r.apply-works-on-the-version-on-show (old_ids keeps the old id). The new stored shape, a per-version editable doc, is the one-way door dec.2026-11-10.only-new-versions-get-an-editable-copy already settled; the key that holds its handle is the developers'. Eleven questions the answers did not settle were raised; Sujal Aggarwal decided the seven one-way doors on 2026-11-11 and the four two-way doors run on their defaults (end of §3).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.every-version-editable | added | part-4-requests/feature-every-version-editable.md | the feature page (first pass: depth unknown, status draft) |
| feat.every-version-editable.scope.storage | added | part-4-requests/feature-every-version-editable.md | in: only versions added from now on get an editable copy |
| feat.every-version-editable.scope.saving | added | part-4-requests/feature-every-version-editable.md | in: every version stays editable, Save version adds from the newest (default taken) |
| feat.every-version-editable.scope.track-changes | added | part-4-requests/feature-every-version-editable.md | in: each version keeps its own tracked changes |
| feat.every-version-editable.scope.compare | added | part-4-requests/feature-every-version-editable.md | in: a comparison follows later edits |
| feat.every-version-editable.scope.comments | added | part-4-requests/feature-every-version-editable.md | in: a thread stays on its version |
| feat.every-version-editable.scope.open-in-word | added | part-4-requests/feature-every-version-editable.md | in: each version opens as its own working Word file |
| feat.every-version-editable.scope.approvals | added | part-4-requests/feature-every-version-editable.md | in: an edit clears the version's approval |
| feat.every-version-editable.scope.signing | added | part-4-requests/feature-every-version-editable.md | in: every version is locked while any is out for signature or signed |
| feat.every-version-editable.scope.playbook-and-ask | added | part-4-requests/feature-every-version-editable.md | in: run, Apply and Undo on the version on show |
| feat.every-version-editable.scope.history-and-delete | added | part-4-requests/feature-every-version-editable.md | in: the usual edited line naming the version; delete erases every copy |
| feat.every-version-editable.step.open-version | added | part-4-requests/feature-every-version-editable.md | pick an older version and type into it |
| q.every-version-editable-depth | added | part-0-front/features.md | how deep to write it |
| q.every-version-editable-storage | added | part-0-front/features.md | answered "1B" |
| q.every-version-editable-saving | added | part-0-front/features.md | answered by default (skipped) |
| q.every-version-editable-track-changes | added | part-0-front/features.md | answered "3A" |
| q.every-version-editable-compare | added | part-0-front/features.md | answered in his words |
| q.every-version-editable-comments | added | part-0-front/features.md | answered "5 A" |
| q.every-version-editable-open-in-word | added | part-0-front/features.md | answered "6 A" |
| q.every-version-editable-approvals | added | part-0-front/features.md | answered "7 A" |
| q.every-version-editable-signing | added | part-0-front/features.md | answered "8 A" |
| q.every-version-editable-playbook-and-ask | added | part-0-front/features.md | answered "9 A" |
| q.every-version-editable-history-and-delete | added | part-0-front/features.md | answered "10 A" |
| dec.2026-11-10.only-new-versions-get-an-editable-copy | added | decisions/ | one-way: storage |
| dec.2026-11-10.every-version-stays-editable-when-saved | added | decisions/ | one-way: saving, the default taken |
| dec.2026-11-10.an-edit-clears-a-versions-approval | added | decisions/ | one-way: approvals |
| dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy | added | decisions/ | one-way: history and delete |
| feat.every-version-editable | changed | part-4-requests/feature-every-version-editable.md | depth full, load and cost settled as n/a with reasons, the steps, slices and questions written |
| feat.every-version-editable.step.track-on-a-version | added | part-4-requests/feature-every-version-editable.md | Track changes on an older version |
| feat.every-version-editable.step.settle-on-a-version | added | part-4-requests/feature-every-version-editable.md | accept or reject on an older version |
| feat.every-version-editable.step.word-on-a-version | added | part-4-requests/feature-every-version-editable.md | Open in Word on an older version |
| feat.every-version-editable.step.run-on-a-version | added | part-4-requests/feature-every-version-editable.md | run a playbook on an older version |
| feat.every-version-editable.step.apply-on-a-version | added | part-4-requests/feature-every-version-editable.md | apply a card into an older version |
| q.every-version-editable-depth | changed | part-0-front/features.md | answered: full (Sujal Aggarwal, 2026-11-11) |
| q.every-version-editable-playbook-and-ask | changed | part-0-front/features.md | its answer names dec.2026-11-10.the-side-pane-works-on-the-version-on-show |
| dec.2026-11-11.the-last-stored-version-keeps-its-live-doc | added | decisions/ | one-way, decided_by Sujal Aggarwal (2026-11-11): the recommended option of q.legal-document-add-the-last-version-stored-before |
| dec.2026-11-11.an-edited-version-leaves-as-it-stands | added | decisions/ | one-way, decided_by Sujal Aggarwal (2026-11-11): the recommended option of q.legal-document-download-an-edited-older-version |
| dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody | added | decisions/ | one-way, decided_by Sujal Aggarwal (2026-11-11): the recommended option of q.legal-document-edit-in-place-a-cleared-approval-who-is-told |
| dec.2026-11-11.a-word-edit-clears-an-approval | added | decisions/ | one-way, decided_by Sujal Aggarwal (2026-11-11): the recommended option of q.legal-document-edit-in-place-a-word-edit-and-an-approval |
| dec.2026-11-11.one-edit-line-per-version | added | decisions/ | one-way, decided_by Sujal Aggarwal (2026-11-11): the recommended option of q.legal-document-edit-in-place-burst-per-version |
| dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version | added | decisions/ | one-way, decided_by Sujal Aggarwal (2026-11-11): the recommended option of q.legal-document-a-kept-comparison-follows-later-edits |
| dec.2026-11-11.a-delete-removes-each-versions-word-file | added | decisions/ | one-way, decided_by Sujal Aggarwal (2026-11-11): the recommended option of q.legal-document-delete-each-versions-word-file |
| dec.2026-11-11.every-version-editable-depth | added | decisions/ | two-way: depth full, decided by Sujal Aggarwal |
| dec.2026-11-10.the-side-pane-works-on-the-version-on-show | added | decisions/ | two-way: run, Apply and Undo on the version on show (9 A); replaces the interim 0B decision |
| dec.2026-11-10.only-new-versions-get-an-editable-copy | changed | decisions/ | changes lists the rules that carry it |
| dec.2026-11-10.every-version-stays-editable-when-saved | changed | decisions/ | changes lists the rules that carry it |
| dec.2026-11-10.an-edit-clears-a-versions-approval | changed | decisions/ | changes lists the rule that carries it |
| dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy | changed | decisions/ | changes lists the rules and the ripple row that carry it |
| legal-document.f.versions | changed | part-4-requests/legal-document/00-about.md | a version added from now on keeps its own editable doc |
| legal-document.f.artifact-id | changed | part-4-requests/legal-document/00-about.md | each new version keeps the handle of its own editable doc; the key is the developers' |
| legal-document.f.locked | changed | part-4-requests/legal-document/00-about.md | one flag locks every version |
| legal-document.f.editor-file | changed | part-4-requests/legal-document/00-about.md | each version opens as its own working Word file |
| legal-document.keep.for-ever | changed | part-4-requests/legal-document/00-about.md | a delete takes each version's editable doc too |
| legal-document.r.the-signing-lock-covers-every-version | added | part-4-requests/legal-document/00-about.md | decided (8 A) |
| legal-document.r.a-comparison-shows-each-version-as-it-stands-now | added | part-4-requests/legal-document/00-about.md | decided (4, his words) |
| legal-document.r.how-a-kept-comparison-follows-later-edits | added | part-4-requests/legal-document/00-about.md | decided, dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version (Sujal Aggarwal, 2026-11-11) |
| legal-document.edit-in-place.r.every-version-added-since-is-typed-into | added | part-4-requests/legal-document/edit-in-place.md | decided (1B) |
| legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version | added | part-4-requests/legal-document/edit-in-place.md | decided (2, default) |
| legal-document.edit-in-place.r.an-edit-clears-the-versions-approval | added | part-4-requests/legal-document/edit-in-place.md | decided (7 A) |
| legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval | added | part-4-requests/legal-document/edit-in-place.md | decided, dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody (Sujal Aggarwal, 2026-11-11) |
| legal-document.edit-in-place.r.an-older-versions-edit-line-names-it | added | part-4-requests/legal-document/edit-in-place.md | decided (10 A) |
| legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document | added | part-4-requests/legal-document/edit-in-place.md | decided, dec.2026-11-11.one-edit-line-per-version (Sujal Aggarwal, 2026-11-11) |
| legal-document.edit-in-place.r.a-read-only-document-says-why | changed | part-4-requests/legal-document/edit-in-place.md | the older-version line only on a version stored before; the signing line on every version |
| legal-document.add.r.each-new-version-gets-its-own-editable-doc | added | part-4-requests/legal-document/add.md | decided (1B) |
| legal-document.add.r.a-new-version-is-the-next-after-the-newest | added | part-4-requests/legal-document/add.md | decided (2, default) |
| legal-document.add.r.the-last-version-stored-before | added | part-4-requests/legal-document/add.md | decided, dec.2026-11-11.the-last-stored-version-keeps-its-live-doc (Sujal Aggarwal, 2026-11-11) |
| legal-document.add.r.a-versions-editable-doc-cannot-be-made | added | part-4-requests/legal-document/add.md | unknown, q.legal-document-add-a-versions-editable-doc-cannot-be-made |
| legal-document.add.k.call-fails | added | part-4-requests/legal-document/add.md | case row |
| legal-document.add.k.deleted-link | added | part-4-requests/legal-document/add.md | case row |
| legal-document.add.k.empty-input | added | part-4-requests/legal-document/add.md | case row |
| legal-document.track-changes.r.each-version-keeps-its-own-marks | added | part-4-requests/legal-document/track-changes.md | decided (3A) |
| legal-document.accept-reject-change.r.settles-only-the-version-on-show | added | part-4-requests/legal-document/accept-reject-change.md | decided (3A) |
| legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file | added | part-4-requests/legal-document/open-in-editor.md | decided (6 A) |
| legal-document.open-in-editor.r.the-band-names-the-version | added | part-4-requests/legal-document/open-in-editor.md | unknown, q.legal-document-open-in-editor-the-band-names-the-version |
| legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file | changed | part-4-requests/legal-document/open-in-editor.md | only a version with no editable doc of its own |
| legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version | added | part-4-requests/legal-document/reclaim-as-version.md | decided (6 A) |
| legal-document.run-playbook.r.a-run-checks-the-document-as-word-does | changed | part-4-requests/legal-document/run-playbook.md | checks the version on show, not the newest |
| legal-document.run-playbook.r.switching-the-version-on-show | added | part-4-requests/legal-document/run-playbook.md | unknown, q.legal-document-run-playbook-switching-versions |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | changed | part-4-requests/legal-document/apply-suggestion.md | writes the version on show |
| legal-document.apply-suggestion.r.apply-works-on-the-version-on-show | added | part-4-requests/legal-document/apply-suggestion.md | decided (9 A); takes the place of the interim rule, renamed from legal-document.apply-suggestion.r.an-older-version-takes-an-apply |
| legal-document.apply-suggestion.r.an-older-version-takes-an-apply | removed | part-4-requests/legal-document/apply-suggestion.md | renamed to legal-document.apply-suggestion.r.apply-works-on-the-version-on-show (old_ids) |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | changed | part-4-requests/legal-document/undo-suggestion.md | takes it back out of the version it was applied to |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | changed | part-4-requests/legal-document/ask-in-pane.md | reads the version on show |
| legal-document.download.r.an-edited-older-version-leaves-as-it-stands | added | part-4-requests/legal-document/download.md | decided, dec.2026-11-11.an-edited-version-leaves-as-it-stands (Sujal Aggarwal, 2026-11-11) |
| legal-document.delete.r.a-delete-erases-every-versions-editable-doc | added | part-4-requests/legal-document/delete.md | decided (10 A) |
| legal-document.delete.r.each-versions-word-file-on-delete | added | part-4-requests/legal-document/delete.md | decided, dec.2026-11-11.a-delete-removes-each-versions-word-file (Sujal Aggarwal, 2026-11-11) |
| legal-document.delete~legal-document.l.artifact | added | part-4-requests/legal-document/delete.md | ripple: cascade |
| legal-document.delete.k.part-done | added | part-4-requests/legal-document/delete.md | case row |
| legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited | added | part-4-requests/legal-comment/00-about.md | decided (5 A) |
| legal-comment.sync-comment.r.a-versions-word-file-carries-that-versions-threads | added | part-4-requests/legal-comment/sync-comment.md | decided (5 A, 6 A) |
| screen.request-page.live-doc | changed | screens/part-4-requests.md | target: any version with its own editable doc |
| screen.request-page.read-only-reason | changed | screens/part-4-requests.md | target: the older-version line only on a version stored before |
| screen.request-page.open-in-word | changed | screens/part-4-requests.md | target: the version on show opens as its own working file |
| q.legal-document-apply-suggestion-older-version-how | changed | part-4-requests/legal-document/apply-suggestion.md | blocks the renamed rule |
| q.legal-document-apply-suggestion-older-version-until-every-version-editable | changed | part-4-requests/legal-document/apply-suggestion.md | blocks the renamed rule; its answer names the decision that replaces it |
| q.legal-document-add-the-last-version-stored-before | added | part-4-requests/legal-document/add.md | answered, one-way, main: Sujal Aggarwal, 2026-11-11 (dec.2026-11-11.the-last-stored-version-keeps-its-live-doc) |
| q.legal-document-add-a-versions-editable-doc-cannot-be-made | added | part-4-requests/legal-document/add.md | open, two-way, edge |
| q.legal-document-edit-in-place-a-cleared-approval-who-is-told | added | part-4-requests/legal-document/edit-in-place.md | answered, one-way, edge: Sujal Aggarwal, 2026-11-11 (dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody) |
| q.legal-document-edit-in-place-burst-per-version | added | part-4-requests/legal-document/edit-in-place.md | answered, one-way, edge: Sujal Aggarwal, 2026-11-11 (dec.2026-11-11.one-edit-line-per-version) |
| q.legal-document-edit-in-place-a-word-edit-and-an-approval | added | part-4-requests/legal-document/edit-in-place.md | answered, one-way, edge: Sujal Aggarwal, 2026-11-11 (dec.2026-11-11.a-word-edit-clears-an-approval) |
| q.legal-document-propose-edits-by-chat-which-version | added | part-4-requests/legal-document/propose-edits-by-chat.md | open, two-way, edge |
| legal-document.edit-in-place.r.a-word-edit-and-an-approved-version | added | part-4-requests/legal-document/edit-in-place.md | decided, dec.2026-11-11.a-word-edit-clears-an-approval (Sujal Aggarwal, 2026-11-11) |
| legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into | added | part-4-requests/legal-document/propose-edits-by-chat.md | unknown, q.legal-document-propose-edits-by-chat-which-version |
| legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send | added | part-4-requests/legal-document/reclaim-as-version.md | decided: a Word session on any version refuses the send (review r1.04) |
| legal-document.reclaim-as-version.r.a-session-close-makes-no-version | changed | part-4-requests/legal-document/reclaim-as-version.md | a session's edits land on the version its file was made from |
| legal-document.run-playbook.r.a-new-version-after-a-run | changed | part-4-requests/legal-document/run-playbook.md | Re-run checks the version on show |
| legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | changed | part-4-requests/legal-document/open-in-editor.md | a session's edits land on its own version |
| legal-document.l.artifact | changed | part-4-requests/legal-document/00-about.md | one handle per version added once every version is editable |
| q.legal-document-a-kept-comparison-follows-later-edits | added | part-4-requests/legal-document/00-about.md | answered, one-way, edge: Sujal Aggarwal, 2026-11-11 (dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version) |
| q.legal-document-run-playbook-switching-versions | added | part-4-requests/legal-document/run-playbook.md | open, two-way, edge |
| q.legal-document-open-in-editor-the-band-names-the-version | added | part-4-requests/legal-document/open-in-editor.md | open, two-way, edge |
| q.legal-document-delete-each-versions-word-file | added | part-4-requests/legal-document/delete.md | answered, one-way, edge: Sujal Aggarwal, 2026-11-11 (dec.2026-11-11.a-delete-removes-each-versions-word-file) |
| q.legal-document-download-an-edited-older-version | added | part-4-requests/legal-document/download.md | answered, one-way, main: Sujal Aggarwal, 2026-11-11 (dec.2026-11-11.an-edited-version-leaves-as-it-stands) |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.every-version-editable
why: the PM asked for every version of a document to be editable, with all the actions of the latest version
decisions: [dec.2026-11-10.only-new-versions-get-an-editable-copy, dec.2026-11-10.every-version-stays-editable-when-saved, dec.2026-11-10.an-edit-clears-a-versions-approval, dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy, dec.2026-11-10.the-side-pane-works-on-the-version-on-show, dec.2026-11-11.every-version-editable-depth, dec.2026-11-11.the-last-stored-version-keeps-its-live-doc, dec.2026-11-11.an-edited-version-leaves-as-it-stands, dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody, dec.2026-11-11.a-word-edit-clears-an-approval, dec.2026-11-11.one-edit-line-per-version, dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version, dec.2026-11-11.a-delete-removes-each-versions-word-file]
added: [feat.every-version-editable, feat.every-version-editable.scope.storage, feat.every-version-editable.scope.saving, feat.every-version-editable.scope.track-changes, feat.every-version-editable.scope.compare, feat.every-version-editable.scope.comments, feat.every-version-editable.scope.open-in-word, feat.every-version-editable.scope.approvals, feat.every-version-editable.scope.signing, feat.every-version-editable.scope.playbook-and-ask, feat.every-version-editable.scope.history-and-delete, feat.every-version-editable.step.open-version, q.every-version-editable-depth, q.every-version-editable-storage, q.every-version-editable-saving, q.every-version-editable-track-changes, q.every-version-editable-compare, q.every-version-editable-comments, q.every-version-editable-open-in-word, q.every-version-editable-approvals, q.every-version-editable-signing, q.every-version-editable-playbook-and-ask, q.every-version-editable-history-and-delete, feat.every-version-editable.step.track-on-a-version, feat.every-version-editable.step.settle-on-a-version, feat.every-version-editable.step.word-on-a-version, feat.every-version-editable.step.run-on-a-version, feat.every-version-editable.step.apply-on-a-version, legal-document.r.the-signing-lock-covers-every-version, legal-document.r.a-comparison-shows-each-version-as-it-stands-now, legal-document.r.how-a-kept-comparison-follows-later-edits, legal-document.edit-in-place.r.every-version-added-since-is-typed-into, legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version, legal-document.edit-in-place.r.an-edit-clears-the-versions-approval, legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval, legal-document.edit-in-place.r.an-older-versions-edit-line-names-it, legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document, legal-document.add.r.each-new-version-gets-its-own-editable-doc, legal-document.add.r.a-new-version-is-the-next-after-the-newest, legal-document.add.r.the-last-version-stored-before, legal-document.add.r.a-versions-editable-doc-cannot-be-made, legal-document.add.k.call-fails, legal-document.add.k.deleted-link, legal-document.add.k.empty-input, legal-document.track-changes.r.each-version-keeps-its-own-marks, legal-document.accept-reject-change.r.settles-only-the-version-on-show, legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file, legal-document.open-in-editor.r.the-band-names-the-version, legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version, legal-document.run-playbook.r.switching-the-version-on-show, legal-document.apply-suggestion.r.apply-works-on-the-version-on-show, legal-document.download.r.an-edited-older-version-leaves-as-it-stands, legal-document.delete.r.a-delete-erases-every-versions-editable-doc, legal-document.delete.r.each-versions-word-file-on-delete, legal-document.delete~legal-document.l.artifact, legal-document.delete.k.part-done, legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited, legal-comment.sync-comment.r.a-versions-word-file-carries-that-versions-threads, q.legal-document-add-the-last-version-stored-before, q.legal-document-add-a-versions-editable-doc-cannot-be-made, q.legal-document-edit-in-place-a-cleared-approval-who-is-told, q.legal-document-edit-in-place-burst-per-version, q.legal-document-a-kept-comparison-follows-later-edits, q.legal-document-run-playbook-switching-versions, q.legal-document-open-in-editor-the-band-names-the-version, q.legal-document-delete-each-versions-word-file, q.legal-document-download-an-edited-older-version, q.legal-document-edit-in-place-a-word-edit-and-an-approval, q.legal-document-propose-edits-by-chat-which-version, legal-document.edit-in-place.r.a-word-edit-and-an-approved-version, legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into, legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send]
changed: [dec.2026-11-10.only-new-versions-get-an-editable-copy, dec.2026-11-10.every-version-stays-editable-when-saved, dec.2026-11-10.an-edit-clears-a-versions-approval, dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy, legal-document.f.versions, legal-document.f.artifact-id, legal-document.f.locked, legal-document.f.editor-file, legal-document.keep.for-ever, legal-document.edit-in-place.r.a-read-only-document-says-why, legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file, legal-document.run-playbook.r.a-run-checks-the-document-as-word-does, legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.undo-suggestion.r.undo-takes-the-apply-back, legal-document.ask-in-pane.r.clavia-answers-from-the-document, screen.request-page.live-doc, screen.request-page.read-only-reason, screen.request-page.open-in-word, q.legal-document-apply-suggestion-older-version-how, q.legal-document-apply-suggestion-older-version-until-every-version-editable, legal-document.reclaim-as-version.r.a-session-close-makes-no-version, legal-document.run-playbook.r.a-new-version-after-a-run, legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file, legal-document.l.artifact]
removed: [legal-document.apply-suggestion.r.an-older-version-takes-an-apply]
```

The rows are written in full on the pages named in §2. Every rule is marked "Not built yet" on its page.

**Questions this pass raised.** Eleven questions the PM's answers did not settle were raised. Sujal Aggarwal decided the seven one-way doors in chat on 2026-11-11, each by its recommended option, with a decision page decided_by him: q.legal-document-add-the-last-version-stored-before (dec.2026-11-11.the-last-stored-version-keeps-its-live-doc), q.legal-document-download-an-edited-older-version (dec.2026-11-11.an-edited-version-leaves-as-it-stands), q.legal-document-edit-in-place-a-cleared-approval-who-is-told (dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody), q.legal-document-edit-in-place-a-word-edit-and-an-approval (dec.2026-11-11.a-word-edit-clears-an-approval), q.legal-document-edit-in-place-burst-per-version (dec.2026-11-11.one-edit-line-per-version), q.legal-document-a-kept-comparison-follows-later-edits (dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version), q.legal-document-delete-each-versions-word-file (dec.2026-11-11.a-delete-removes-each-versions-word-file). The four two-way doors run on their defaults and stay open for the PM:
- q.legal-document-add-a-versions-editable-doc-cannot-be-made (edge): nothing is added, the person is told why.
- q.legal-document-run-playbook-switching-versions (edge): the tab shows the run of the version on show, or the empty tab.
- q.legal-document-open-in-editor-the-band-names-the-version (edge): one "Editing v<n> in Word since … by …" line per version.
- q.legal-document-propose-edits-by-chat-which-version (edge): Clavia's chat proposals go into the newest version, as today; an older version is changed through its side pane.

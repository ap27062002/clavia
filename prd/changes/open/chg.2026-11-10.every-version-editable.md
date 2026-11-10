---
id: chg.2026-11-10.every-version-editable
kind: change
title: Every version of a document is editable, with all the actions of the newest version
status: open
---

# Every version of a document is editable, with all the actions of the newest version

## 1. Why
Apoorva Ankit (PM) asked on Atlas LB-542 on 2026-11-10 (comment e_6af30fec2a78505607cfce8f) for every version of a document to be editable, with all the actions of the latest version (prd-work/pm/request-2026-11-10-every-version-editable.md). Sujal Aggarwal ruled it a feature of its own, built after Playbook and Ask Clavia (chg.2026-11-10.doc-playbook-ask). Its ten questions, first written as prose in finding f.2026-11-10-every-version-editable, were asked in comment e_6af318082a78505607d04675; she answered them in comment e_6af31a50fca19c09b4c26217 the same day. Nine are her own words; question 2 (saving) she skipped, and the asking comment said a skipped question takes the recommended option, so it is recorded as that default, not as her words. The four one-way doors (storage, saving, approvals, history and delete) have decision pages decided_by Apoorva Ankit.

**Draft.** This note adds the feature page, its scope rows, its questions and their answers, and the four decisions. It does not yet write the action pages and rules the feature changes: legal-document.edit-in-place, legal-document.save-version, legal-document.track-changes, legal-document.accept-reject-change, the compare action, the comment actions, legal-document.open-in-editor, the signing lock, legal-document.run-playbook, legal-document.apply-suggestion, legal-document.undo-suggestion and legal-document.delete. Those rows are written by a later pass of this note, as target rules (`ours: no-code-yet`) beside today's, so the book keeps saying what is true until the feature is built. The decided rules for today are untouched: a document has one editable doc, the newest version's, an older version is shown read only (legal-document.edit-in-place.r.a-read-only-document-says-why), and Apply is off on an older version (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable). Its depth is still open (q.every-version-editable-depth). The note stays in changes/open until those pages are written.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.every-version-editable | added | part-4-requests/feature-every-version-editable.md | the feature page, depth unknown, status draft |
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
| q.every-version-editable-depth | added | part-0-front/features.md | open: how deep to write it |
| q.every-version-editable-storage | added | part-0-front/features.md | answered "1B" |
| q.every-version-editable-saving | added | part-0-front/features.md | answered by default (skipped) |
| q.every-version-editable-track-changes | added | part-0-front/features.md | answered "3A" |
| q.every-version-editable-compare | added | part-0-front/features.md | answered in her words |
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

## 3. New and changed rows in full

```change
id: chg.2026-11-10.every-version-editable
why: the PM asked for every version of a document to be editable, with all the actions of the latest version
decisions: [dec.2026-11-10.only-new-versions-get-an-editable-copy, dec.2026-11-10.every-version-stays-editable-when-saved, dec.2026-11-10.an-edit-clears-a-versions-approval, dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy]
added: [feat.every-version-editable, feat.every-version-editable.scope.storage, feat.every-version-editable.scope.saving, feat.every-version-editable.scope.track-changes, feat.every-version-editable.scope.compare, feat.every-version-editable.scope.comments, feat.every-version-editable.scope.open-in-word, feat.every-version-editable.scope.approvals, feat.every-version-editable.scope.signing, feat.every-version-editable.scope.playbook-and-ask, feat.every-version-editable.scope.history-and-delete, feat.every-version-editable.step.open-version, q.every-version-editable-depth, q.every-version-editable-storage, q.every-version-editable-saving, q.every-version-editable-track-changes, q.every-version-editable-compare, q.every-version-editable-comments, q.every-version-editable-open-in-word, q.every-version-editable-approvals, q.every-version-editable-signing, q.every-version-editable-playbook-and-ask, q.every-version-editable-history-and-delete]
changed: []
removed: []
```

The rows are written in full on the feature page and on features.md. The action pages' rows are owed (see §1).

---
slice: slice.lb-1178-document-delete-and-run-races
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-build LB-1178 (Claude), from the QA exports engineering deployed on 2026-11-30
made_at: 2026-11-30T10:00:00Z
status: draft
slice_kind: bug
---

# Today: a document's delete and two races (LB-1178, LB-1322, LB-1142, LB-1180)

## 1. The ask
> Backend-only, already built and deployed on QA today by engineering (Harshal Kotti, decisions on each ticket as comments): tickets LB-1178, LB-1322, LB-1142, LB-1180.

The four tickets were filed by the QA loop (2026-11-28 full run) from failed QA cases, not from gap rows:

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.run-playbook.r.where-a-run-is-kept.lb-1178 | rule-differs | legal-document.run-playbook.r.where-a-run-is-kept | before v34 a document's delete left its runs' OBJ_lb_contract and review clause rows, so the request could not be deleted (LB-1178) |
| marked-not-built:legal-document.delete.r.a-delete-erases-every-versions-editable-doc.lb-1322 | marked-not-built | legal-document.delete.r.a-delete-erases-every-versions-editable-doc | before v34 a deleted document's version copies were still readable by their handle (LB-1322) |
| rule-differs:legal-document.open-in-editor.r.a-documents-file-is-made-once.lb-1142 | rule-differs | legal-document.open-in-editor.r.a-documents-file-is-made-once | before v73 the second of two opens at the same moment was refused: "SharePoint did not take the file" (LB-1142) |
| rule-differs:legal-document.run-playbook.r.where-a-run-is-kept.lb-1180 | rule-differs | legal-document.run-playbook.r.where-a-run-is-kept | before v54 two runs at the same moment made two contracts, the key being 'WORD-' + executionId (LB-1180) |

Seeds: legal-document.delete, legal-document.run-playbook, legal-document.open-in-editor.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder | decisions/dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it | decisions/dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy | decisions/dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.call-fails | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.changed-while-open | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.copy | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.input-while-busy | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.outside | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.part-done | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.same-time | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.time | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.k.who-may | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.a-delete-erases-every-versions-editable-doc | part-4-requests/legal-document/delete.md | changes | no longer not built | t.03 |
| legal-document.delete.r.a-delete-takes-the-threads-and-the-row | part-4-requests/legal-document/delete.md | reads | the new steps run before its thread and row steps | t.01 |
| legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.a-missing-document-is-refused | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.each-versions-word-file-on-delete | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | part-4-requests/legal-document/delete.md | changes | its "every copy stays" sentence is out of date; a failed erase now stops the delete | t.04 |
| legal-document.delete.r.nothing-brings-a-deleted-document-back | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.only-legal-may-delete | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.refused-until-every-copy-can-be-erased | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.r.the-decided-rule-is-permanent-not-this | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.t.delete-item | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.t.delete-question | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete.x.every-versions-doc-goes | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete~legal-document.l.artifact | part-4-requests/legal-document/delete.md | changes | the doc record is erased in the run, not left for a platform purge | t.03 |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | reads | the erase reads the row artifactId | t.03 |
| legal-document.f.contract-id | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.f.editor-file | part-4-requests/legal-document/00-about.md | reads | the second open reads editorFile again | t.06 |
| legal-document.f.versions | part-4-requests/legal-document/00-about.md | reads | the erase reads every versions[].artifactId | t.03 |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.call-fails | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.changed-while-open | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.copy | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.input-while-busy | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.outside | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.part-done | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.same-time | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.time | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.k.who-may | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.a-documents-file-is-made-once | part-4-requests/legal-document/open-in-editor.md | changes | now built for two opens at once | t.06 |
| legal-document.open-in-editor.r.a-failed-rebuild-shows-its-reason | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.a-locked-document-opens-read-only | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.a-requests-folder-is-made-once | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.the-band-names-the-version | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.who-may | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.t.menu-item | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor.x.second-open-joins-the-first | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor~kind.legal-document-editor.google | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor~kind.legal-document-editor.sharepoint | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.open-in-editor~legal-document.l.request | part-4-requests/legal-document/open-in-editor.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.call-fails | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.changed-while-open | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.copy | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.deleted-link | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.empty-input | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.input-while-busy | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.outside | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.outside-value | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.part-done | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.read-cap | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.same-time | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.server-check | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.time | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.k.who-may | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.a-clause-shows-its-section-number | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.a-new-version-after-a-run | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.a-run-checks-the-document-as-word-does | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.an-inserted-clause-stays-under-missing | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.history | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.no-results-for-non-legal | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.one-run-at-a-time | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.only-legal-runs | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.switching-the-version-on-show | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.the-keyboard-is-words | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.the-list-lasts-for-the-pane | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.the-pane-shows-words-states | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.the-risk-bar-counts-the-last-run | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.the-tab-for-non-legal | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.r.where-a-run-is-kept | part-4-requests/legal-document/run-playbook.md | changes | now built: one contract per reader, document and playbook even at once; the delete takes the runs | t.01, t.02, t.05 |
| legal-document.run-playbook.t.tab-off-today | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.x.ana-runs-the-nda-playbook | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook.x.the-nda-is-deleted | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.run-playbook~legal-document.l.contract | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| q.every-version-editable-history-and-delete | part-0-front/features.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| q.legal-document-run-playbook-where-a-run-is-kept | part-4-requests/legal-document/run-playbook.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| screen.request-doc-playbook.rerun | screens/part-4-requests.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| screen.request-doc-playbook.run | screens/part-4-requests.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| screen.request-document-artifact.open-in-word | screens/part-4-requests.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| screen.request-page.delete-document | screens/part-4-requests.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |
| screen.request-page.open-in-word | screens/part-4-requests.md | not touched | the change only adds steps to op delete, op open and the run's contract write; this row says nothing those steps change | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | yes | the document object: versions[].artifactId, lastEdited.userId, signing.envelopeId |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_43.json | 43 | 43 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | 24 | 24 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | 38 | 38 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json | 34 | 34 | yes | Legal Document \| Change: op delete |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | 23 | 23 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | 27 | 27 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json | 73 | 73 | yes | Legal Document \| SharePoint: op open |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | 14 | 14 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_31.json | 31 | 31 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | 21 | 21 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | 33 | 33 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | 18 | 18 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | 17 | 17 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | 20 | 20 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | 31 | 31 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | 19 | 19 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | 19 | 19 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | 21 | 21 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | 23 | 23 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | 24 | 24 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | 4 | 4 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | 2 | 2 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | 2 | 2 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | 3 | 3 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:App.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/bindings.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/contracts.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:data/signing.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: not changed by the four fixes; only the three automations above changed |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_54.json | 54 | 54 | yes | added by reader: LB \| review.analyse_document: the run's contract |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The delete fetches every OBJ_lb_contract naming the document, deletes each one's review clause rows, then the contracts, before the threads and the row. | legal-document.run-playbook.r.where-a-run-is-kept | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1178: then the runs' contracts" | yes |
| t.02 | A clause row is found by its contract key. | legal-document.run-playbook.r.where-a-run-is-kept | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1178: this run's review clause rows" | yes |
| t.03 | The delete erases each version's e_artifact_doc (the row's artifactId and every versions[].artifactId) before the row goes. | legal-document.delete.r.a-delete-erases-every-versions-editable-doc | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1322: every version's editable doc, before the row goes" | no |
| t.04 | The erase step stops the run on failure, so a doc that cannot be erased stops the delete before the row. | legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1322: this version's editable doc" | no |
| t.05 | The new contract key comes from source, reader, lookup hash and playbook key, written by an upsert with one retry onto the other run's row. | legal-document.run-playbook.r.where-a-run-is-kept | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_54.json "LB-1180: a second run at the same moment lands on the same row" | yes |
| t.06 | A first open whose file name is taken, or whose upload failed, waits 3 s, reads the document again and joins the other open's file. | legal-document.open-in-editor.r.a-documents-file-is-made-once | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "LB-1142: join the other open's file, if it kept one" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json json_paths, OBJ_lb_contract.legal_document_id and e_artifact_doc.artifactId in the three exports | 4 |
| used-by | grep app/src for the three automation ids and names | 0 |
| history | the delete's activity line, unchanged | 0 |
| timer | none of the three runs on a timer | 0 |
| shared-code | app/src/data/callable.ts reads run failures | 0 |
| copy | e_artifact_detail rows of a deleted document | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-document | OBJ_lb_contract | `legal_document_id` | a contract left after the delete blocks the request's delete | legal-document.run-playbook.r.where-a-run-is-kept | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "the document's runs, kept as contracts naming it" |
| h.02 | json | legal-document | e_artifact_doc | `versions[].artifactId` | a copy left after the delete is readable by its handle | legal-document.delete.r.a-delete-erases-every-versions-editable-doc | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1322: this version's editable doc" |
| h.03 | copy | legal-document | e_artifact_detail | its title | the title-only row stays (F-2026-11-30-861134) | legal-document.delete.r.a-delete-erases-every-versions-editable-doc | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1322: every version's editable doc, before the row goes" |
| h.04 | json | legal-document | user | `lastEdited.userId` | not touched: the delete removes the row that holds it | legal-document.delete.r.a-delete-takes-the-threads-and-the-row | be:entities/ENTITY_TYPE/legal_document_14.json "\"userId\": {" |
| h.05 | json | legal-document | signing envelope | `signing.envelopeId` | not touched: a document out for signature refuses the delete before any new step | legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first | be:entities/ENTITY_TYPE/legal_document_14.json "\"envelopeId\": {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-document.delete.r.a-delete-erases-every-versions-editable-doc | not built yet | built on QA v34 | source-stale |
| d.02 | t.04 | legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | a delete goes ahead while a copy cannot be erased | a failed erase stops the delete | wrong-fact |

## 7. Already true?
Answer: yes
- Engineering built and deployed all four on QA on 2026-11-30 (t.01, t.03, t.05, t.06); this slice records it in the book and the repo. d.02 waits on a person (F-2026-11-30-927783).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: both one-way points sit on rows already settled (q.legal-document-delete-with-no-platform-doc-delete, dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The code differs from the first (d.02); that difference and the copies deleted before the fix go to the PM as findings F-2026-11-30-927783 and F-2026-11-30-861134.

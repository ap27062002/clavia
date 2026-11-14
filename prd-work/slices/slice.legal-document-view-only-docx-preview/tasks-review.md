---
id: tasks-review.legal-document-view-only-docx-preview
kind: tasks-review
slice: slice.legal-document-view-only-docx-preview
reviewed_by: size-checker-fresh-round-3
verdict: pass
goes_to: none
cost: 1 reader run, about 40000 tokens, about 5 minutes
task_count: 16
range: 9 to 16
judged: 6771f50c8274251060373d8e0415d97e5ed7879e8016cfd16e5f1766ded75021
---

# Size check: slice.legal-document-view-only-docx-preview

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | small | small, chosen in features.md | yes |
| c.rows | rows to cover | 15 | 11 changed rules in chg.md plus 4 ripple rows in cases.md = 15 | yes |
| c.build | rows to build | 0 | 0: all 15 are in section 4, nothing in section 2 | yes |
| c.proofs | proofs | 9 | 9 distinct proof ids named in tasks.md, each found in prd/proofs.md | yes |
| c.count | tasks | 16 | 16, inside 9 to 16 | yes |
| c.per-row | tasks per proof | 1.8 | 7 proofs have a screen task and a run task (two test agents), 2 proofs have one: 16 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | edit-in-place.r.every-version-is-shown-as-its-word-file | task:test-a-version-shows-its-word-file-and-takes-no-typing | yes: the pane is drawn by viewPane | app:clavia/intake/RequestPage.tsx "const pane = viewPane({ doc, ver, latest: at === latestI, withEdits: !!snapEdits })" |
| s.2 | edit-in-place.r.a-files-own-word-comments-are-not-drawn | same | yes | app:clavia/shared/docxView/render.ts "renderComments: false," |
| s.3 | edit-in-place.r.no-selection-or-highlight-on-the-word-view | task:test-no-selection-or-highlight-on-the-word-view | yes: with the switch off a drawn Word file is never anchorable | app:clavia/intake/documentPane.ts "if (!editing) return !s.drawsWord && s.hasBlocks" |
| s.4 | accept-reject-change.r.changes-are-settled-in-word | task:test-clavias-changes-are-settled-in-word-on-screen | yes: Apply/Accept/Undo refuse with the view-only reason | app:clavia/intake/documentEditing.ts "return editing ? blocked : VIEW_ONLY_REASON" |
| s.5 | propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | task:test-the-chat-panel-shows-the-word-file-read-only | yes | app:clavia/artifact/viewers/RequestDocumentArtifact.tsx "if (!DOCUMENT_EDITING) {" |
| s.6 | edit-in-place.r.the-newest-version-is-typed-into-in-place | task:test-a-version-shows-its-word-file-and-takes-no-typing | yes: removal holds, editor gated | app:clavia/intake/RequestPage.tsx "const typesHere = DOCUMENT_EDITING && !snapEdits" |
| s.7 | edit-in-place.r.the-page-follows-the-files-layout | task:test-a-long-document-fits-the-view-and-the-panel | yes | app:clavia/intake/editorParts.tsx "if (!DOCUMENT_EDITING) return Promise.resolve()" |
| s.8 | accept-reject-change.r.accept-all-and-reject-all and legal-accepts-or-rejects-one-change | task:test-clavias-changes-are-settled-in-word-on-screen | yes | app:clavia/intake/RequestPage.tsx ") : DOCUMENT_EDITING ? (" |
| s.9 | accept-reject-change.r.show-clean-copy | same | yes | app:clavia/intake/editorParts.tsx "const snapshot = part(() => import('./SnapshotView'))" |
| s.10 | edit-in-place~legal-document.l.artifact | task:test-run-a-version-view-changes-nothing-stored | yes: view reads revision only | app:clavia/intake/versionDocx.ts "return { k: 'live', url: file, revision: ver.revision, position }" |
| s.11 | open question: q.legal-document-view-only-apply-from-the-tabs | no task waits on it | holds: it is built as its recommended option and R03 counts 0 waiting tasks | check.py R03 0 |

## 3. Send back
None: counts match, every sampled no-build reason holds in the code, the 7 two-task proofs each need a screen test and a stored-state run.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.

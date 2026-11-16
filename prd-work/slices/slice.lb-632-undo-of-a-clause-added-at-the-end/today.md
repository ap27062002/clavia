---
slice: slice.lb-632-undo-of-a-clause-added-at-the-end
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb632
made_at: 2026-11-16T07:53:33Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: Undo takes back a missing clause added at the end of the document

The code was read on this branch (fix/lb-632-missing-clause-undo), merge base origin/main
(HEAD b6db2b26: "LB-632: Undo takes back a missing clause added at the end of the document").

## 1. The ask
> Atlas LB-632 (Nishtha Sharma, QA, 15 Nov 2026): "undo not working after apply" for a missing
> clause added as a tracked change. Two causes. On a compared document the add accepted the other
> side's changes in the paragraph it follows (LB-889's cause, fixed by #692; the new tests check
> it for the add). At the end of the document, where a clause the run gave no place goes
> (legal-document.apply-suggestion.r.where-a-missing-clause-goes: "if no place fits ... the clause
> goes at the end of the document"), Word marks the last paragraph's own mark as inserted: the add
> read back from the new paragraph only and said "mismatch"; Undo read each paragraph without its
> mark and left an empty paragraph behind; a second clause added right after the first could not
> be found once the first was undone.

Seeds given to find_touched.py: legal-document.apply-suggestion.r.where-a-missing-clause-goes (the
rule that sends a clause with no named place to the end of the document), legal-document.undo-suggestion.r.undo-takes-the-apply-back
(the rule Undo must still satisfy there).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.apply-writes-into-the-live-document | decisions/dec.2026-11-10.apply-writes-into-the-live-document.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it | decisions/dec.2026-11-14.a-missing-clause-goes-where-the-run-places-it.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| feat.request-doc-playbook-ask.scope.missing-clause-card | part-4-requests/feature-request-doc-playbook-ask.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | part-4-requests/legal-document/apply-suggestion.md | changes | seed; the clause's own insert and its read-back must both still work at the end of the document, where Word moves the last paragraph's mark onto the new one | t.01 |
| legal-document.apply-suggestion.x.ana-inserts-after-9-2 | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice (an insert in the middle of the document, not at the end) | n/a: not touched by this slice |
| legal-document.apply-suggestion.x.no-place-found | part-4-requests/legal-document/apply-suggestion.md | reads | this is the exact example the fix covers: a clause the run named no place for goes at the end, and now its add reads back correctly and its Undo leaves no empty paragraph | t.01, t.05 |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | part-4-requests/legal-document/undo-suggestion.md | reads | seed; its own sentence is unchanged (decided, untouched by this slice); Undo must put the clause's words back exactly even when the clause sits at the end of the document and carries the last paragraph's own mark | t.02, t.03, t.04 |
| legal-document.undo-suggestion.t.undo | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion.x.ana-undoes-fallback-1 | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion~legal-document.l.artifact | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-apply-suggestion-writes-the-document | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-missing-clause-place | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-run-playbook-same-as-word | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/engine/apply/run/writePhase.ts | n/a | n/a | yes | `writeAndVerify` now takes `start = located.region[0].getRange('Start')` BEFORE the write, and passes `start` (not `located.region[0]`) into `readBackMatches`, so the read-back begins at a position fixed before Word moves the last paragraph's mark onto a newly added one (changed this commit) |
| fe:word/engine/apply/word/verify.ts | n/a | n/a | yes | `readThrough` and `readBackMatches` now type their `first` argument `Word.Paragraph \| Word.Range`, so they accept the Range `writePhase.ts` now captures before the write, not only a live paragraph object (changed this commit) |
| fe:word/engine/undo/readChanges.ts | n/a | n/a | yes | `loadChanges` now reads `para.getRange('Whole').getTrackedChanges()` instead of `para.getTrackedChanges()`, so a paragraph whose own tracked-change mark Word moved onto it (the document's last paragraph, once a clause is added after it) still returns that mark to Undo (changed this commit) |
| fe:word/engine/undo/collect.ts | n/a | n/a | yes | `classifyChange` adds `newParagraph`, true when the change is an insert with no words and the proposal has more lines than the original; `fits` is now `newParagraph \|\| (hasText && ...)`, so a bare paragraph mark with no words is swept as the apply's own whenever it is a new paragraph, even on Word desktop's to-the-minute clock (changed this commit) |
| fe:review/logic/reviewClauses.ts | n/a | n/a | yes | new export `afterAddUndone(records, undone)`: once an added clause is undone, every other clause record whose `addAfter` equals the undone clause's last added line is rewritten to the undone clause's own `addAfter`, so a clause added straight after it still finds its place (added this commit) |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | `undoClause` now calls `afterAddUndone(undone.records, before[clauseId])` and uses its result as `outcome.records` whenever `clearsRecord(undone.code)` is true, so the repoint runs only once Undo actually cleared the record (changed this commit) |
| fe:word/dev/__tests__/addMissingClauseUndo.test.ts | n/a | n/a | yes | new file this commit, 9 tests: "the end of the document, where a clause the run gave no place goes, Word marks the last paragraph's own mark as inserted: the add read back as a mismatch, and Undo left that mark, an empty paragraph, behind." All fail on main (pre-fix) and pass on this branch |
| fe:word/engine/apply/__tests__/writePhase.test.ts | n/a | n/a | yes | the fake `FakeParagraph.getRange()` now returns a `FakeRange` whose own `getRange()` returns itself, matching the real `Word.Range.getRange('Start')` the fix now calls on the captured start (changed this commit) |
| fe:word/engine/undo/__tests__/collect.test.ts | n/a | n/a | yes | new describe block "a paragraph mark the apply added" (2 tests): a bare inserted paragraph mark is swept as the apply's own when the proposal adds a line, and never swept when it does not, both on a to-the-minute clock (added this commit) |
| fe:review/logic/__tests__/addMissingClause.test.ts | n/a | n/a | yes | new describe block "a clause added after another added clause, once that one is undone" (3 tests) for `afterAddUndone` (added this commit) |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 11 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:App.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/bindings.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/contracts.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/signing.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |

(Every `be:` and `fe:` file above that find_touched.py listed by its table-name grep, and that this
commit does not change, is marked skipped: this fix touches only the Word add-in's apply/undo
engine and review logic, files the grep cannot find because they name no `legal_document`/`legal_request`/`legal_comment`
table literally. The 101 code files of touched.json are all accounted for, either read above by
name or in the `WORKFLOW_DEFINITION` rows above.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Apply now takes the write region's start as a `Word.Range` (`located.region[0].getRange('Start')`) BEFORE writing, and reads back from that captured Range rather than from the live paragraph object. At the end of the document, where the clause's own insert lands with no place named, Word moves the document's last paragraph's own mark onto the new paragraph; reading back from the live paragraph (the old code) then started from the wrong place and the read-back said "mismatch". Reading from the Range fixed before the write starts in the right place regardless. | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:word/engine/apply/run/writePhase.ts "the region's start, taken BEFORE writing: a paragraph added after the document's last" | no |
| t.02 | Undo's `loadChanges` now reads each paragraph's tracked changes from `para.getRange('Whole').getTrackedChanges()`. Before, `para.getTrackedChanges()` on the document's last paragraph, once a clause is added after it and Word moves that paragraph's own mark onto the new one, returned no changes for the paragraph that actually carries the mark, so Undo had nothing to reject there and left an empty paragraph behind. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/readChanges.ts "each paragraph WITH its mark: a clause added after the document's last paragraph marks" | no |
| t.03 | `classifyChange` now also fits a bare inserted mark with no words (`newParagraph`) as the apply's own, whenever the proposal has more lines than the original — which is true exactly when the apply added a whole new paragraph. Before, `fits` required matching words (`hasText && ...`), so the paragraph-mark-only insert Word attributes to the end of a newly added clause was never collected as "ours", even though it is part of the same apply, including when Word desktop's tracked-change timestamp reads only to the minute. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/engine/undo/collect.ts "the apply's own new paragraph, left to the timestamp like a change with no words" | no |
| t.04 | `afterAddUndone` (new, in `reviewClauses.ts`) rewrites every clause record whose `addAfter` equals the just-undone clause's own last added line, pointing it at what the undone clause itself followed. `useWordActions.ts`'s `undoClause` calls it right after `host.undo` returns, and only applies its result when `clearsRecord(undone.code)` is true, so a clause added straight after a now-undone clause still has a valid "add after" target and its own Undo can still find it. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/reviewClauses.ts "another clause added straight after it now follows what it followed, so that clause's Undo" | no |
| t.05 | `addMissingClauseUndo.test.ts` (new, 9 tests) exercises the end-of-document case directly: a missing clause the run named no place for, applied at the end, whose add used to read back as a mismatch and whose Undo used to leave an empty paragraph; it also covers undoing a clause added right before another added clause. All 9 fail on main and pass on this branch. | legal-document.apply-suggestion.x.no-place-found | fe:word/dev/__tests__/addMissingClauseUndo.test.ts "paragraph's own mark as inserted: the add read back as a mismatch, and Undo left that mark, an" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored apply/undo record's `addAfter`/`addText` fields; not a json-stored path, `addAfter`/`addText` are plain object fields on `ClauseRecord`, read in memory, never through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `readBackMatches`, `readThrough`, `loadChanges`, `classifyChange`, `afterAddUndone` | 2 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: Word desktop's to-the-minute tracked-change timestamp is read, not a timer this code sets | 0 |
| shared-code | grep for every reader of `ClauseRecords`/`ClauseRecord.addAfter`/`addText` outside `reviewClauses.ts` and `useWordActions.ts` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `writePhase.ts`'s `readBackMatches(run.context, start, last, ...)` | `verify.ts`'s `readThrough`/`readBackMatches` | the `first` parameter's type, widened from `Word.Paragraph` to `Word.Paragraph \| Word.Range` | every caller that still passes a bare `Word.Paragraph` (the add's `commentPhase.ts`/`editPlan.ts` paths, unchanged by this commit) must still work with the widened type; both still pass a `.getRange('Start')`-compatible value, so no caller broke | legal-document.apply-suggestion.r.where-a-missing-clause-goes | fe:word/engine/apply/word/verify.ts "first: Word.Paragraph \| Word.Range," |
| h.02 | used-by | `undoClause`'s own `before[clauseId]` (the clause's record from just before this Undo) | `afterAddUndone(undone.records, before[clauseId])` | the returned `records` map `useWordActions.ts` folds into `outcome` | every other clause whose `addAfter` textually equals the undone clause's last added line has its own record rewritten; two different clauses that happen to share wording ending in the same line would both be repointed, which `afterAddUndone`'s own match is a plain string-equality test, not an id | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/reviewClauses.ts "typeof record.addAfter === 'string' && record.addAfter.trim() === lastLine" |
| h.03 | shared-code | `ClauseRecord.addAfter` / `addText` | `toAddEngineClause` (unchanged this commit, reads the same fields to build the apply's own `EngineClause`) and now also `afterAddUndone` (reads them to decide which records to repoint) | the in-memory `ClauseRecords` map kept by the review session, never persisted outside it | a third reader of `addAfter`/`addText` added later must keep the same meaning (the clause's place-after text and its own added wording) or `afterAddUndone`'s string match silently stops matching | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:review/logic/reviewClauses.ts "undone.addText.split('\n').map((line) => line.trim())" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03 | legal-document.undo-suggestion.r.undo-takes-the-apply-back | Undo shall "put the clause's words back as they were before it", with no exception for where the clause sits in the document | before this fix, at the end of the document (where legal-document.apply-suggestion.r.where-a-missing-clause-goes sends a clause with no named place), Word's own last-paragraph-mark behaviour made the add's read-back fail and made Undo leave an empty paragraph instead of putting the clause's words back; the rule's promise held everywhere except there | wrong-fact |
| d.02 | t.04 | legal-document.undo-suggestion.r.undo-takes-the-apply-back | Undo shall put the applied clause back as it was before the apply; the rule says nothing about a second clause added straight after the first | before this fix, once the first of two clauses added back-to-back (both with no place, so both at the end) was undone, the second clause's own `addAfter` still named the first clause's wording, which no longer existed in the document, so the second clause's own Undo could not find its place either; the rule's promise broke one clause further than the one actually undone | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.04 show the gap was real before this fix: at the end of the document, Apply's read-back
  and Undo's reject both worked from the wrong place once Word moved the last paragraph's own mark,
  and a second clause added after the first lost its own place once the first was undone. t.05 shows
  the merged fix (HEAD b6db2b26) now passes the new test file covering exactly these cases, which
  fails on main.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | `afterAddUndone`'s repoint matches by comparing `addAfter`'s trimmed text against the undone clause's last added line, a plain string match, not a stored id. Two different added clauses whose wording happens to end in the same line would both be repointed by one Undo. Is a text match good enough here, or does a record need its own id to chain on? This is a code question about an in-memory shape, not yet a stored-data shape decision. | no | t.04, h.02 |
| o.02 | The `newParagraph` test in `collect.ts` counts any insert with no words as "ours" whenever the proposal has one more line than the original, with no check that the new line is in fact at the clause's own end (rather than, for instance, a blank line Word's own autoformat inserted elsewhere in the same window). Is line-count alone enough, or does Undo need to also check the new line's position? | no | t.03 |


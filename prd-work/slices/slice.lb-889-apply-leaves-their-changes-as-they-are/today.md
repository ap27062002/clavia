---
slice: slice.lb-889-apply-leaves-their-changes-as-they-are
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb889
made_at: 2026-11-16T02:30:00Z
status: draft
slice_kind: bug
---

# Today: Apply no longer accepts another author's tracked changes, so Undo puts the clause back exactly

The code was read on this branch (fix/lb-889-undo-comparison-doc), merge base origin/main (HEAD de43e444: "LB-889: Apply leaves the other side's tracked changes as they are, so Undo restores the clause exactly").

## 1. The ask
> Atlas LB-889 (Apoorva Ankit, from QA testing, 16 Nov): on a compared document every difference
> from the other side reads in as a tracked change by the compare's author. Apply accepted those
> its wording kept (the old STEP 8b, "agreed" changes turned black), then Undo rejected only our
> changes. Word cannot take an accept back, so after Undo the other side's marks were gone, and in
> Word on the web the end of the clause went with them (his video: "but may retain one copy if
> required by law" lost, 271 words down to 262).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are.accepted-the-other-sides-changes | rule-differs | legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | before this fix, Apply accepted another author's tracked changes its picked wording kept, so Undo (which can only reject, never un-accept) could not put the clause back as it stood before the apply |

Seeds given to find_touched.py: legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are (the new rule this slice's fix proves), legal-document.undo-suggestion.r.undo-takes-the-apply-back (the rule that depends on nothing of the other side's being accepted).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.apply-writes-into-the-live-document | decisions/dec.2026-11-10.apply-writes-into-the-live-document.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| dec.2026-11-16.apply-leaves-their-changes-as-they-are | decisions/dec.2026-11-16.apply-leaves-their-changes-as-they-are.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | part-4-requests/legal-document/apply-suggestion.md | changes | seed; Apply must not touch another author's tracked change | t.01, t.02 |
| legal-document.apply-suggestion.x.a-compared-clauses-tracked-change-survives-an-apply | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | part-4-requests/legal-document/undo-suggestion.md | reads | seed; Undo must put the clause back exactly once nothing of the other side was accepted | t.02 |
| legal-document.undo-suggestion.t.undo | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion.x.ana-undoes-fallback-1 | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.undo-suggestion~legal-document.l.artifact | part-4-requests/legal-document/undo-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| proof.apply-leaves-the-compared-documents-marks | proofs.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-apply-accepts-the-other-sides-changes | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-apply-suggestion-writes-the-document | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-run-playbook-same-as-word | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |


## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/engine/apply/run/runApply.ts | n/a | n/a | yes | the accept step before the write ("[C-08] accept BEFORE the word ranges are taken") is removed; `runApply` now goes straight from `planEdits` to `planWordEdits`, with the comment "[LB-889] the other side's tracked changes are never accepted" (changed this commit, not in the stale inventory) |
| fe:word/engine/apply/word/ownRedlines.ts | n/a | n/a | yes | new file, replacing `acceptAgreed.ts`: `hasOwnRedlines` reads the clause's tracked changes and accepts none; it returns only whether they are the applying person's own, for "Apply with comment" on an already-applied clause (added this commit) |
| fe:word/engine/apply/word/acceptAgreed.ts | n/a | n/a | yes | removed this commit: the old STEP 8b, which walked the clause's tracked changes and accepted every one whose words the picked wording kept |
| fe:word/engine/apply/plan/agreed.ts | n/a | n/a | yes | removed this commit: `isAgreedChange`, the match test STEP 8b used to decide which of the other side's changes counted as "agreed" and so got accepted |
| fe:word/engine/apply/outcome/record.ts | n/a | n/a | yes | `RunState.accepted` (STEP 8b's count of accepted changes) is removed; `buildOutcome` no longer calls `acceptedThenStopped`, which had turned a code that says "unchanged" into `partial` whenever `state.accepted > 0`; the kept record field `accepted` is now always written as `0`, so an older apply's record still reads (changed this commit) |
| fe:word/engine/apply/outcome/codeFor.ts | n/a | n/a | yes | no longer returns `'accepted-only'` (a code that meant "nothing of ours changed, but we accepted some of theirs"); the message for that code is left in `messages.ts` so a stored older record still reads (changed this commit) |
| fe:word/engine/apply/run/commentPhase.ts | n/a | n/a | yes | new file, replacing `acceptPhase.ts`: `finishWithoutEdits` no longer runs an accept step before saying the document already matched; `commentOnClause` is otherwise the same (changed this commit) |
| fe:word/engine/apply/run/editPlan.ts | n/a | n/a | yes | its only change is the import path, from `acceptPhase` to `commentPhase` (changed this commit) |
| fe:word/engine/apply/run/writePhase.ts | n/a | n/a | yes | its only change is the import path, from `acceptPhase` to `commentPhase` (changed this commit) |
| fe:word/engine/apply/applyClause.ts | n/a | n/a | yes | its only change is the import path, from `acceptPhase` to `commentPhase` (changed this commit) |
| fe:word/dev/__tests__/undoOnComparedDocument.test.ts | n/a | n/a | yes | new file this commit: the clause from Apoorva's video, tracked and with a comment, a rewrite inside their insertion, and two clauses with one undone; every tracked change and the whole clause text are compared with the document before Apply. All fail on main (pre-LB-889) |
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


## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this fix, `runApply` ran an accept step (`acceptPhase`, the old STEP 8b) before writing the picked wording: it walked the clause's tracked changes and, for each one whose words the picked wording kept (`isAgreedChange`), accepted it. On a compared document that is every difference from the other side the picked wording happens to keep, so Apply turned the counterparty's own tracked changes black. Now it does not: `runApply` goes straight from planning the edit to writing it. | legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | fe:word/engine/apply/run/runApply.ts "the other side's tracked changes are never accepted: Word cannot take an accept back," | no |
| t.02 | `hasOwnRedlines` (the new `ownRedlines.ts`) still reads the clause's tracked changes, but only to tell whether they are the applying person's own, for "Apply with comment" on a clause already applied; it accepts nothing. | legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | fe:word/engine/apply/word/ownRedlines.ts "Reads the changes and accepts none: the other side's" | yes |
| t.03 | Undo (unchanged by this fix) only ever rejects the applying person's own tracked change; since Apply no longer accepts anyone else's, there is nothing of the other side's for Undo to fail to take back, and the clause returns to exactly what it held before the apply. The new test `undoOnComparedDocument.test.ts` compares the whole clause text and every tracked change with the pre-apply document, for a clause already carrying the counterparty's own tracked change, a comment, and a rewrite inside their insertion; it fails on main and passes on this branch. | legal-document.undo-suggestion.r.undo-takes-the-apply-back | fe:word/dev/__tests__/undoOnComparedDocument.test.ts "Apply now leaves the other side's changes as they are (Apoorva," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored apply outcome's `accepted` field | 1 |
| used-by | grep for every caller of `acceptPhase`/`commentPhase` and `acceptAgreed`/`ownRedlines` | 1 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: no timer in this change | 0 |
| shared-code | grep for every reader of `codeFor`'s `'accepted-only'` code, and of `record.accepted` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | `RunState.accepted` / `ClauseRecord.accepted` | the applied-clause record | the record's `accepted` field, kept but always `0` now | a reader of an older apply's stored record (one made before this fix) can still show a nonzero `accepted` count; a record made from here on always reads `0`, which this slice's new rule requires | legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | fe:word/engine/apply/outcome/record.ts "nothing of the other side's is accepted since LB-889; an older apply's record says how many were" |
| h.02 | used-by | `acceptPhase.ts` | `runApply.ts`, `applyClause.ts`, `editPlan.ts`, `writePhase.ts` | the module's exports (`commentOnClause`, `finishWithoutEdits`), now in `commentPhase.ts` | every one of the 4 importers must switch to `commentPhase`, or the build fails; all 4 were updated in this commit | legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | fe:word/engine/apply/run/runApply.ts "import { commentOnClause, finishWithoutEdits } from './commentPhase';" |
| h.03 | shared-code | `codeFor.ts`'s `'accepted-only'` code | `messages.ts`'s `CODE_LEVEL`/message table, Undo's `acceptedGone` | the message string and level kept for the code, even though nothing can write it from here on | a stored record from before this fix can still show that code and its message; removing the message would break reading an old record, so it stays | legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | fe:word/engine/apply/outcome/codeFor.ts "'accepted-only' is no longer written: an apply accepts none of the other side's changes (LB-889)" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-document.apply-suggestion.r.apply-leaves-their-changes-as-they-are | Apply shall leave every other author's tracked change exactly as it is | before this fix the book said nothing on the point (a book miss); the code accepted the other side's tracked changes, which this slice's new rule (decided by Apoorva Ankit, dec.2026-11-16.apply-leaves-their-changes-as-they-are) now forbids | missing-in-book |

## 7. Already true?
Answer: no
- t.01 shows the gap was real before this fix: Apply accepted the other side's tracked changes, and Undo could not take that back. t.02 and t.03 show the merged fix (HEAD de43e444) now leaves every other author's tracked change untouched, so Undo puts the clause back exactly, as the new test proves.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | An "Apply with comment" on a clause already applied (`hasOwnRedlines`) still has to read whether the clause's tracked changes are the applying person's own, so the author probe (`whoAmI`, `authorProbe.ts`) still runs and still switches the reader's Track Changes setting to read the author and switches it back. That probe is unchanged by this fix and not re-checked here. | no | t.02 |
| o.02 | The record's `accepted` field is kept, always `0` from here on, so an older apply's stored record (made before this fix, with a nonzero count) still reads through the same field. Nothing marks which apply version wrote it. Is a `0` always read as "nothing of the other side's was accepted", even for a record this old code wrote where that happened to also be true? (A two-way question about reading old data, not a one-way door.) | no | h.01 |

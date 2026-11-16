---
slice: slice.b4-1-one-run-at-a-time
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-b41
made_at: 2026-11-16T10:40:00Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: One run at a time in a pane

The code was read on this branch (fix/b4-1-one-run-at-a-time), merge base origin/main
(HEAD b23a8968: "LB-895, LB-896: a missing clause is added, undone and shown at its place, not
found by its words (#715)"), after the fix commit d45be65e ("B4.1: one run at a time in a pane;
Run and Re-run are off, with the reason, while one goes").

## 1. The ask
> Sujal Aggarwal's QA pass in real Word on the web, case B4.1 (16 Nov 2026): with "QA Cority -
> Pilatus 15Nov" running (0 of 19), the playbook name dropdown's "Run a playbook" sheet still
> offered Run on every playbook and Re-run on the current one. Running "Cority – Mutual NDA"
> started a new run and silently dropped the Pilatus one, which went on on the server; back on
> Pilatus it showed Run and restarted from 0 of 19. No Atlas ticket.

Seeds given to find_touched.py: legal-document.run-playbook.r.one-run-at-a-time (the rule that
keeps Run and Re-run off in a pane while a run goes there).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.one-run-at-a-time-in-a-pane | decisions/dec.2026-11-10.one-run-at-a-time-in-a-pane.md | reads | the decision the rule records; unchanged by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by the seed's thing, not touched by this slice | n/a: not touched by this slice |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by the seed's action, not touched by this slice | n/a: not touched by this slice |
| legal-document.run-playbook.k.input-while-busy | part-4-requests/legal-document/run-playbook.md | not touched | names the rule; the case itself is unchanged | n/a: not touched by this slice |
| legal-document.run-playbook.k.same-time | part-4-requests/legal-document/run-playbook.md | not touched | names the rule; the case itself is unchanged | n/a: not touched by this slice |
| legal-document.run-playbook.r.one-run-at-a-time | part-4-requests/legal-document/run-playbook.md | reads | seed; its own sentence is unchanged (decided); the code must follow it everywhere a run can be started in the pane, not only from the sheet that started the bug | t.01, t.02, t.03, t.04, t.05 |
| legal-document.run-playbook.x.ben-runs-while-ana-does | part-4-requests/legal-document/run-playbook.md | reads | the example the fix covers directly: a second Run (here, of a different playbook) while one goes | t.01, t.02, t.05 |
| q.legal-document-run-playbook-two-at-once | part-4-requests/legal-document/run-playbook.md | not touched | the answered question behind the decision; unchanged by this slice | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/session/runGate.ts | n/a | n/a | yes | new file this commit: `onRunPressed(going, playbookId, isReviewed)` returns `'start' \| 'show' \| 'refuse'` — `refuse` whenever another playbook's run is going; `mayRerun(going)` is `!going`. The session's own gate, whatever button calls it |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | `runPlaybookById` now calls `onRunPressed` and returns on `'refuse'`; `rerun` now calls `mayRerun(getSession(sessionKey).watched)` before `beginRun`; new export `RUN_GOING` ("A playbook is running in this pane. Run another when it finishes."); `runGoingWhy: watched ? RUN_GOING : undefined` added to the session's return value; `onRerun: canWrite && chosenRow ? rerun : undefined` itself unchanged — it names no run-going guard of its own, only `rerun`'s internal `mayRerun` check (changed this commit, see t.04) |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | `LibraryList` now gets `canRun={Boolean(session.onRunPlaybook) && !session.runGoingWhy}` and `cannotRunWhy={session.runGoingWhy ?? session.cannotRunWhy}`; `LibrarySheet` now gets `runOffWhy={session.runGoingWhy}`. `ReviewHead` still gets only `onRerun={session.onRerun}` and `isRunning={isRunning}` (this screen's own `isRunning`, true only when the run going is THIS playbook's own), with no `runGoingWhy`/`session.runGoingWhy` passed at all (unchanged this commit, see t.04). The inline "Run" button (data-kind="run", shown before the first run) and the "Re-run playbook" `Placeholder` action (shown after a run failed) both still call `session.onRerun` directly, with no `disabled` and no reason shown (unchanged this commit, see t.05) |
| fe:review/parts/ReviewHead.tsx | n/a | n/a | yes | the Re-run icon button: `disabled={isRunning}`, `title="Re-run playbook"` always (never the run-going reason) — `isRunning` is the prop passed in from `PlaybookReviewScreen.tsx`, this playbook's own run only, not whether some other playbook's run is going in the pane (unchanged this commit, see t.04) |
| fe:review/parts/LibrarySheet.tsx | n/a | n/a | yes | `description={runOffWhy ?? 'Pick a playbook to run on this document, or open one already run.'}`; passes `runOffWhy` to `PlaybookPicker` (changed this commit) |
| fe:review/parts/LibraryList.tsx | n/a | n/a | yes | `PlaybookPicker` takes `runOffWhy` and passes it to each `PlaybookRow`; `LibraryList`'s own `visible.map` now passes `runOffWhy={canRun ? undefined : cannotRunWhy}` to each `PlaybookRow` (changed this commit) |
| fe:review/parts/PlaybookRow.tsx | n/a | n/a | yes | the action button: `disabled={Boolean(runOffWhy) && action.kind !== 'view'}`, `title={action.kind !== 'view' ? runOffWhy : undefined}` — View always stays on; Run and Re-run are off with the reason whenever `runOffWhy` is set (changed this commit) |
| fe:review/parts/__tests__/oneRunAtATime.test.ts | n/a | n/a | yes | new file this commit, 3 tests: the sheet's Re-run and Run are off with the reason while View stays on; with no run going every button is on; the library says why and its Run buttons are off. All exercise `LibraryList`/`PlaybookPicker` only, none exercises `ReviewHead` or the inline Run/Re-run playbook buttons in `PlaybookReviewScreen.tsx` |
| fe:review/session/__tests__/runGate.test.ts | n/a | n/a | yes | new file this commit, 4 tests, for `onRunPressed` and `mayRerun` alone |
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

(Every file above from `be:` or `fe:` with `read: no` is in touched.json by `find_touched.py`'s own
table-name grep (it names `legal_document`, `legal_request`, `legal_comment` or `OBJ_lb_contract`
literally); none of them is changed by this commit, which touches only the review pane's run-start
controls and the session's own run gate, files the grep cannot find because they name no table
literally. All 101 code files of touched.json are accounted for above.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `onRunPressed(going, playbookId, isReviewed)` returns `'refuse'` whenever `going` names a different playbook, so `runPlaybookById` (which calls it) now returns before starting a second run, whatever playbook the Run button named. Before this fix, `runPlaybookById` checked only whether `going.playbookId === nextPlaybookId`, so starting a different playbook always called `beginRun`, dropping the first run. | legal-document.run-playbook.r.one-run-at-a-time | fe:review/session/runGate.ts "going.playbookId === playbookId ? 'show' : 'refuse'" | yes |
| t.02 | `rerun` now calls `mayRerun(getSession(sessionKey).watched)` before `beginRun`, so Re-run itself refuses once any run is going in the pane, not only the chosen playbook's own run. Before this fix, `rerun` called `beginRun` unconditionally whenever `chosenRow` was set. | legal-document.run-playbook.r.one-run-at-a-time | fe:review/session/useReviewSession.ts "if (chosenRow && mayRerun(getSession(sessionKey).watched)) beginRun(chosenRow)" | yes |
| t.03 | The "Run a playbook" sheet (`LibrarySheet`/`PlaybookPicker`/`PlaybookRow`) and the Library's own Run buttons (`LibraryList`) now disable Run and Re-run, with `session.runGoingWhy`'s text as the `title`, whenever a run is going anywhere in the pane; View stays on (`action.kind !== 'view'` is excluded from `disabled`). | legal-document.run-playbook.r.one-run-at-a-time | fe:review/parts/PlaybookRow.tsx "disabled={Boolean(runOffWhy) && action.kind !== 'view'}" | yes |
| t.04 | `ReviewHead`'s own Re-run icon button, and the two run-starting controls `PlaybookReviewScreen.tsx` still renders directly (the inline "Run" button before the first run, and the "Re-run playbook" `Placeholder` action after a run failed), are not wired to `session.runGoingWhy` at all. `ReviewHead`'s button is disabled only by `isRunning`, this screen's own playbook's run, so while a DIFFERENT playbook's run goes in the pane, all three buttons stay visually on, with no reason shown; pressing any of them calls `session.onRerun`, which still silently does nothing (t.02's `mayRerun` check inside `rerun` returns false), with no toast or message telling the person why. The rule says the system "shall keep Run and Re-run off in that pane" — off, with the reason on them (the commit message's own words) — not merely refuse to act once pressed. | legal-document.run-playbook.r.one-run-at-a-time | fe:review/PlaybookReviewScreen.tsx "action={session.onRerun ? { label: 'Re-run playbook', press: session.onRerun } : undefined}" | no |
| t.05 | `oneRunAtATime.test.ts` (new, 3 tests) and `runGate.test.ts` (new, 4 tests) exercise `LibraryList`/`PlaybookPicker`/`runGate.ts` directly; neither renders `ReviewHead` or the inline Run/Re-run playbook controls of `PlaybookReviewScreen.tsx`, so t.04's gap is not caught by either new test file. | legal-document.run-playbook.x.ben-runs-while-ana-does | fe:review/parts/__tests__/oneRunAtATime.test.ts "describe('the Run a playbook sheet while a run goes" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored run record naming a playbook id; `OBJ_lb_contract`'s own fields hold no in-pane "which run is going" state (that lives only in the session store, `watched`, in memory) | 0 |
| used-by | grep for every caller of `onRunPressed`, `mayRerun`, `session.onRerun`, `session.onRunPlaybook`, `session.runGoingWhy` | 2 |
| history | grep for an Activity line a run or its refusal writes; none (dec.2026-11-10.a-run-writes-no-activity-line) | 0 |
| timer | n/a: no timer; the run going is read live from the session store, not polled | 0 |
| shared-code | grep for every reader of `RunWatch`/`watched` outside `runGate.ts` and `useReviewSession.ts` | 1 |
| copy | n/a: no copy made of the run-going state | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `useReviewSession.ts`'s `watched` (the session store's own run-going state) | `onRunPressed`, `mayRerun`, and now `runGoingWhy` | the session store, in memory, keyed by `sessionKey` | every reader of "is a run going" must read the same `watched` value; `ReviewHead`'s own `isRunning` reads it too, but narrowed to this playbook's own run (`playbookId && watched?.playbookId === playbookId`), so a reader that wants "any run going" (as `runGoingWhy` is) must use `runGoingWhy`/`watched` directly, not `isRunning` — `ReviewHead` was never changed to do this | legal-document.run-playbook.r.one-run-at-a-time | fe:review/session/useReviewSession.ts "const isRunning = Boolean(playbookId && watched?.playbookId === playbookId)" |
| h.02 | used-by | `session.onRerun` (`rerun`, gated by `mayRerun` since this commit) | `ReviewHead`'s Re-run button, the inline "Run" button, the "Re-run playbook" `Placeholder` action | the function reference `PlaybookReviewScreen.tsx` passes down three times | all three callers still assume `onRerun` being defined means pressing it is safe; since this commit `onRerun` can silently no-op (t.02), and none of the three callers were changed to read `runGoingWhy` and show it | legal-document.run-playbook.r.one-run-at-a-time | fe:review/PlaybookReviewScreen.tsx "onClick={session.onRerun} type=" |
| h.03 | shared-code | `RunWatch` (`playbookId`, `startedAt`) | `onRunPressed`, `mayRerun`, `ReviewHead`'s `isRunning` (narrowed) | the session store's `watched` field, in memory only, never persisted | a fourth reader added later must read the same shape or a run-going check elsewhere silently diverges again, as `ReviewHead`'s narrowed `isRunning` already has | legal-document.run-playbook.r.one-run-at-a-time | fe:review/session/runGate.ts "export function onRunPressed(going: RunWatch \| undefined" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-document.run-playbook.r.one-run-at-a-time | "the system shall keep Run and Re-run off in that pane" while a run goes, with no exception for which control starts them | `ReviewHead`'s Re-run icon button, the inline "Run" button and the "Re-run playbook" failure action are not kept off (no `disabled`, no reason) while a DIFFERENT playbook's run goes in the pane; only the "Run a playbook" sheet and the Library's own Run buttons were fixed to do this | wrong-fact |
| d.02 | t.05 | legal-document.run-playbook.x.ben-runs-while-ana-does | the example proves "Ana's Run and Re-run are off until her run finishes" for the sheet she picked another playbook from | the two new test files (`oneRunAtATime.test.ts`, `runGate.test.ts`) exercise only `LibraryList`/`PlaybookPicker`/`runGate.ts`; neither renders `ReviewHead` or the inline Run/Re-run controls `PlaybookReviewScreen.tsx` renders directly, so the example's own promise is untested at those three places, where t.04 shows it does not hold | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.03 show the merged fix (HEAD d45be65e) does make `runPlaybookById`, `rerun` and the
  "Run a playbook" sheet's and Library's own buttons follow the rule for the exact case B4.1
  reported (a different playbook's Run from the sheet). t.04 and t.05 show the same rule still does
  not hold at three other places that can press the same `onRerun`: `ReviewHead`'s own Re-run icon,
  and the two Run/Re-run controls `PlaybookReviewScreen.tsx` renders directly, none of which read
  `session.runGoingWhy`. Pressing any of them while a different playbook's run goes is a silent
  no-op today (the session's own `mayRerun` guard still refuses it), with no "off, with the reason"
  the rule and the commit message both ask for.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | `ReviewHead`'s Re-run button, the inline "Run" button and the "Re-run playbook" failure action all need the same `runGoingWhy`-based disable and title the sheet and the Library got. Is the fix simply to thread `session.runGoingWhy` to `ReviewHead` and to the two inline buttons in `PlaybookReviewScreen.tsx`, the same way `LibrarySheet`/`LibraryList` already take it? | no | t.04, h.02 |

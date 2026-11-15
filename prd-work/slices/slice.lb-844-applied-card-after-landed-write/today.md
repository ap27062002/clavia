---
slice: slice.lb-844-applied-card-after-landed-write
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb844
made_at: 2026-11-15T15:20:00Z
status: draft
slice_kind: bug
---

# Today: an apply whose write landed no longer ends on a Failed card

The code was read on this branch (fix/lb-228-playbook-apply), merge base origin/main 73fe53cc.

## 1. The ask
> Atlas LB-844: Apply wrote the edit into the Word document, but the card said Failed. The Word
> add-in's apply has no book page of its own (f.2026-11-13-word-ask-tab-has-no-book-page); the
> nearest rule is the side pane's apply-writes-into-the-live-document.

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:legal-document.apply-suggestion.r.apply-writes-into-the-live-document.word-add-in-landed-write-shown-failed | sibling-differs | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | in the Word add-in, when the edit's write had already landed in the document but a later step (the font fix-up, or putting the reader's Track Changes setting back) then failed, the card said Failed even though the words were written |

Seeds given to find_touched.py: legal-document.apply-suggestion.r.apply-writes-into-the-live-document (the side pane's rule; the Word add-in's apply has no page of its own).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.apply-writes-into-the-live-document | decisions/dec.2026-11-10.apply-writes-into-the-live-document.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | part-4-requests/legal-document/apply-suggestion.md | reads | seed; the nearest rule to the Word add-in's apply, which has no page of its own | t.01, t.02, t.03 |
| legal-document.apply-suggestion.t.apply-menu | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion.x.ana-applies-fallback-1 | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion.x.ana-applies-on-v1 | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion.x.ana-applies-without-tracking | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion~legal-document.l.artifact | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.f.artifact-id | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| q.legal-document-apply-suggestion-writes-the-document | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |


## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/engine/apply/run/writePhase.ts | n/a | n/a | yes | commit's write sync is now the only step inside the try/catch that can turn a result into rejected; the font fix-up and restoreUserTrackMode run after the write is already in the document (added by reader: a new file this PR adds, not in the stale inventory) |
| fe:word/engine/apply/applyClause.ts | n/a | n/a | yes | after runWord settles, if state.trackModeLeft is set the put-back runs again in its own batch; a caught error's settled result is still returned when it is a settled status or afterWrite is true (added by reader: a new file this PR adds, not in the stale inventory) |
| fe:word/engine/apply/run/trackMode.ts | n/a | n/a | yes | putTrackModeBackAfterFailure now returns true/false instead of void, so a caller can tell whether Word took the setting back (added by reader: a new file this PR adds, not in the stale inventory) |
| fe:word/engine/apply/outcome/record.ts | n/a | n/a | yes | RunState gains trackModeLeft?: boolean, set when the put-back must be retried after the batch (added by reader: a new file this PR adds, not in the stale inventory) |
| fe:word/engine/apply/word/verify.ts | n/a | n/a | yes | probeAfterFailure takes the write's queued last-new paragraph and reads through it before falling back to reading the region alone (added by reader: a new file this PR adds, not in the stale inventory) |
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
| t.01 | Before this fix, any failure after the write sync succeeded (the font fix-up, or putting Track Changes back) was treated the same as a failure to write at all: the run fell through to the failure probe and could end the card on Failed even though the edit was already in the document. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:word/engine/apply/run/writePhase.ts "the write is in the document from here on. A step after it that fails" | no |
| t.02 | Now, once the write's sync has returned, the edit counts as written: a failure in the font fix-up or the Track Changes put-back is caught separately and never turns the result into a rejected write. A failed put-back is recorded as `trackModeLeft`, and `applyClause` retries it once in its own batch; if that retry also fails, the run adds a trace line `restore: FAILED` and still returns the settled (applied) result. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:word/engine/apply/applyClause.ts "if (!(await putTrackModeBackAfterFailure(userTrackMode))) trace.add('restore', 'FAILED');" | yes |
| t.03 | A write that failed partway through but still added new paragraphs to the document is now probed by reading those new paragraphs too, not just the original region: `probeAfterFailure` reads through the write's last queued new paragraph before falling back to the region alone, so a partially-landed insert is no longer read as "nothing written". | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:word/engine/apply/word/verify.ts "the new paragraphs Word made, when it made them: something landed if they read as more" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored apply outcome or trace field | 0 |
| used-by | grep for `putTrackModeBackAfterFailure` and `probeAfterFailure` callers | 1 |
| history | grep for an Activity line this change writes | 0 |
| timer | n/a: no timer in this change | 0 |
| shared-code | grep for every caller of `commit` and `afterRejectedWrite` in writePhase.ts | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `putTrackModeBackAfterFailure` | `applyClause.ts`, `writePhase.ts` | the function's boolean return, read by both callers | both call sites must read the new `true`/`false` the same way, or one could still treat a failed put-back as silent success | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:word/engine/apply/run/trackMode.ts "export async function putTrackModeBackAfterFailure" |
| h.02 | shared-code | `commit`'s try block | `afterRejectedWrite` | the `queued` variable, now declared outside the try so a partial write can still be probed | a write that threw after `queueWrites` ran must still pass its queued paragraphs to the failure probe, or t.03's new-paragraph read never happens | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:word/engine/apply/run/writePhase.ts "return afterRejectedWrite(run, args, error, queued);" |


_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | the system shall put the picked wording in place of the clause's words... and mark the card applied with Undo | before this fix, a landed write whose closing step then failed was marked as if it had not written at all (the card said Failed); the book is right that a successful write should mark the card applied | wrong-fact |

## 7. Already true?
Answer: no
- t.01 shows the gap was real before this fix: a landed write could still end on a Failed card. t.02 and t.03 show the fix now tells a landed write apart from one that truly failed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | If Word refuses the Track Changes put-back twice (once inside `commit`, once in `applyClause`'s retry), the card still says Applied, with only a trace line `restore: FAILED` to show the reader's setting was left changed. Nothing on the card itself tells the reader their Track Changes setting may now be wrong. Should the card show something, and if so what words (a one-way door: user-visible text)? | yes | t.02 |
| o.02 | The Word add-in's apply flow (applyClause.ts, writePhase.ts, trackMode.ts, verify.ts) has no book page of its own; every claim above is checked against the nearest page, the side pane's apply-writes-into-the-live-document, which was written for the request page, not Word. (Same finding as f.2026-11-13-word-ask-tab-has-no-book-page.) | no | t.01, t.02, t.03 |

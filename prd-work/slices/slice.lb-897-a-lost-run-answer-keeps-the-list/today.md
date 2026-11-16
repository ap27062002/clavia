---
slice: slice.lb-897-a-lost-run-answer-keeps-the-list
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb897
made_at: 2026-11-16T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: a lost run answer keeps the list, instead of showing a gateway's own page

The code was read on this branch (fix/lb-897-gateway-timeout-keeps-list), merge base origin/main
(commits 8b1132cc and ac50c98a: "a gateway's 504 keeps the clauses on screen, and no failure shows
a web page" and "the pane waits 10 minutes for a long run, not 4").

## 1. The ask
> Atlas LB-897 (QA, 16 Nov 2026): "Run for long playbook, showing time out intermittently. We are
> facing timeout issues for a long playbook. When this issue occurs it take 2-3 reruns." In real
> Word on QA, a run longer than about 4 minutes (RUN_TIMEOUT_MS) ended in a gateway 504 with its
> own HTML body; the pane replaced the whole list, Added cards and their Undo too, with "Couldn't
> run the playbook: <html><head><title>504 Gateway Time-out…". A 58-clause run took 6 to 7 minutes
> and the pane gave up at 4 while the run went on.

Seeds given to find_touched.py: legal-document.run-playbook.r.the-pane-shows-words-states (the
rule that fixes the pane's states while a run goes and after it fails).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.the-word-add-in-is-the-reference | decisions/dec.2026-11-10.the-word-add-in-is-the-reference.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.run-playbook.r.the-pane-shows-words-states | part-4-requests/legal-document/run-playbook.md | changes | seed; the pane's "while a run goes" and "after a run that failed" states must still be the ones this rule names even when the run's own answer is a gateway's own page, or lost for longer than a short run takes | t.01, t.02, t.03, t.04 |
| legal-document.run-playbook.x.a-run-that-fails | part-4-requests/legal-document/run-playbook.md | reads | the book's own example of a run that fails; proof.a-run-that-fails exercises it by turning the automation off (a real, worded failure), never a gateway's own page or a run slower than the pane's wait, so neither of this bug's two causes had a proof | t.05 |
| legal-document.run-playbook.x.before-the-first-run | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| q.legal-document-run-playbook-same-as-word | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| screen.request-doc-playbook.k.before-first-answer | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| screen.request-doc-playbook.k.loads-in-pieces | part-4-requests/legal-document/run-playbook.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/session/run.ts | n/a | n/a | yes | `isLostAnswer` now returns true as soon as `failure.status` is 502, 503 or 504, whatever the body; it also returns true for a gateway's own HTML page carried as `failure.payload` or `failure.message` with no status at all (`isGatewayPage`, a string starting with `<` that names a 50x code or the word "gateway"). Before this commit it returned `false` the moment `failure.payload` held anything, so a gateway's 504 with its own HTML body counted as a real failure, not a lost answer. `RUN_TIMEOUT_MS`, how long the pane itself waits before giving up on the review, moved from 4 minutes to 10: a 58-clause run took 6 to 7 minutes on QA, past the old 4-minute wait (changed this commit) |
| fe:data/callable.ts | n/a | n/a | yes | `failureMessage` now passes every payload and error message through `readable()`, a new function that returns `''` (so the fallback is used) when the text starts `<!doctype`, `<html`, `<head` or `<body`; before this commit it returned `payload.message \|\| payload.errorMessage \|\| fallback` and `failure.message` as-is, so a gateway's own HTML page reached the pane as the failure's own words, "Couldn't run the playbook: <html><head><title>504 Gateway Time-out…" (changed this commit) |
| fe:review/session/__tests__/store.test.ts | n/a | n/a | yes | new describe block "a run whose answer is lost" gains two tests: `isLostAnswer` takes a 504/502/503 and a gateway's own page (with or without a status) as lost, but not a different status with a different HTML page or a worded refusal; and a run whose `analyse` rejects with a gateway 504 and its HTML page keeps the clauses on screen and never calls `failed`. Both fail on main and pass on this branch (added this commit) |
| fe:review/session/__tests__/runProgress.test.ts | n/a | n/a | yes | the running-review test now advances `RUN_TIMEOUT_MS + 60 * 1000` (imported from `run.ts`) instead of a bare `5 * 60 * 1000`, so it keeps proving the pane still times out eventually, at whatever `RUN_TIMEOUT_MS` is set to, rather than a number that quietly drifted out of step with it (changed this commit) |
| fe:data/callable.test.ts | n/a | n/a | yes | new describe block "failureMessage never shows a web page" (2 tests): a page in the payload's message or in an `Error`'s own message falls back to the given fallback text, including a bare `<!DOCTYPE html>` page with no words at all; a real worded refusal from the server ("Playbook not found.", "Fees must be < 5% of the total.") still comes through unchanged. Both fail on main and pass on this branch (added this commit) |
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

(`touched.json`'s 101 `be:`/`fe:` files, from find_touched.py's grep for the literal table names
`legal_document`/`legal_request`/`legal_comment`, are all skipped: this fix touches only the Word
add-in's run engine (`isLostAnswer`, `RUN_TIMEOUT_MS`) and its shared callable-failure reader
(`failureMessage`), files that name no such table literally, the same gap find_touched.py's grep
left in slice.lb-632-undo-of-a-clause-added-at-the-end. Every file is accounted for, either read
above by name or skipped as "in touched.json by a wider seed, not touched by this slice's fix".)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `isLostAnswer` checks `failure.status` for 502, 503 or 504 first, and returns true the moment it matches, whatever the error's `payload` holds. Before this commit, any `payload` at all made the function return `false` before the status was ever read, so a gateway's 504 with its own HTML body was read as the run failing, not as a lost answer, even though the review was still running on the server. | legal-document.run-playbook.r.the-pane-shows-words-states | fe:review/session/run.ts "GATEWAY_STATUSES.has(failure.status)) return true" | no |
| t.02 | `isGatewayPage` reads `failure.payload` and `failure.message` for a string that starts with `<` and names a 50x code or the word "gateway", and `isLostAnswer` now takes that as a lost answer too, even with no `status` field at all (the shape a gateway sometimes sends). Before this commit a lost answer was known only by its `status`; a gateway's own page with no status on the error object was read as a real failure. | legal-document.run-playbook.r.the-pane-shows-words-states | fe:review/session/run.ts "isGatewayPage(failure.payload) \|\| isGatewayPage(failure.message)) return true" | no |
| t.03 | `failureMessage` now runs every candidate message through `readable()` before using it, which returns an empty string (so the next candidate, or the fallback, is used instead) for text starting `<!doctype`, `<html`, `<head` or `<body`. Before this commit it returned a payload's `message`/`errorMessage` or an `Error`'s own `message` unchanged, so a gateway's own HTML page reached the screen as the failure's reason, word for word. | legal-document.run-playbook.r.the-pane-shows-words-states | fe:data/callable.ts "text && /^\s*<(!doctype\|html\|head\|body)\b/i.test(text) ? '' : text" | no |
| t.04 | `RUN_TIMEOUT_MS`, the pane's own wait before it gives up on a run and shows it as timed out, moved from `4 * 60 * 1000` to `10 * 60 * 1000`. A 58-clause playbook took 6 to 7 minutes on QA, longer than the old 4-minute wait, so the pane declared the run timed out (and, before t.01/t.02, showed the gateway's own page as the reason) while the review was still going on the server. The book names no number for this wait, only that the pane keeps "the list with a note at its foot" while the run goes and shows the failed state only "after a run that failed" (see open point o.01). | legal-document.run-playbook.r.the-pane-shows-words-states | fe:review/session/run.ts "export const RUN_TIMEOUT_MS = 10 * 60 * 1000" | yes |
| t.05 | The new tests (`store.test.ts`, `runProgress.test.ts`, `callable.test.ts`) exercise both causes directly: a gateway 504 (with or without its HTML page, with or without a `status` field) is taken as lost, never as the run failing, and the list of clauses stays on screen; a page in a payload's message or in an `Error`'s own message is never shown as the failure's words, only the given fallback is; a real worded refusal from the server still comes through unchanged. All fail on main and pass on this branch. | legal-document.run-playbook.x.a-run-that-fails | fe:review/session/__tests__/store.test.ts "takes a gateway answer as lost whatever its body, never as the run failing" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored run/failure shape; not a json-stored path, `isLostAnswer`'s `failure` and `failureMessage`'s `payload`/`fallback` are plain function arguments read in memory from a rejected promise, never through a JSON id path in the inventory | 0 |
| used-by | grep for every caller of `isLostAnswer`, `failureMessage`, `RUN_TIMEOUT_MS`, `GATEWAY_STATUSES`, `isGatewayPage`, `readable` | 1 |
| history | grep for an Activity line this change writes; a run writes no Activity line (dec.2026-11-10.a-run-writes-no-activity-line, unchanged), and neither function in this fix writes one | 0 |
| timer | `setTimeout`/interval readers of `RUN_TIMEOUT_MS` and `POLL_INTERVAL_MS` | 1 |
| shared-code | grep for every other reader of `failureMessage` outside `run.ts`'s own run loop | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `isLostAnswer(error)` | `runPlaybook`'s own catch, which polls `findWritten` again instead of calling `failed` when `isLostAnswer` is true | the review session's own in-memory loop state, never persisted | every caller that relies on `isLostAnswer` returning `false` for a real failure still gets `false` for a different status with a different (non-gateway) body, or for a worded refusal with no status; only a 502/503/504, or an unmistakable gateway page, is now taken as lost | legal-document.run-playbook.r.the-pane-shows-words-states | fe:review/session/run.ts "export function isLostAnswer(error: unknown): boolean" |
| h.02 | timer | `RUN_TIMEOUT_MS` | the run loop's own elapsed-time check, read against `Date.now()` since the run started | not persisted; read fresh on each poll tick | every run, long or short, now waits up to 10 minutes (not 4) before the pane gives up and shows the failed state; `PROGRESS_INTERVAL_MS` and `POLL_INTERVAL_MS`, unchanged by this commit, still drive how often the pane polls and redraws the clause count within that longer window | legal-document.run-playbook.r.the-pane-shows-words-states | fe:review/session/run.ts "export const RUN_TIMEOUT_MS = 10 * 60 * 1000" |
| h.03 | shared-code | `failureMessage(failure, fallback)` | every other caller of the same callable layer outside the Playbook run loop (the Ask tab and other callable automations that show a failure's words on screen) | nothing stored; each caller reads the function's return value straight into its own screen state | every other screen that shows a callable's failure message also stops showing a web page as the reason, the same fix, with no separate change needed there; a future caller that bypasses `failureMessage` and reads `payload.message` directly would reopen this gap for itself | legal-document.run-playbook.r.the-pane-shows-words-states | fe:data/callable.ts "export function failureMessage(failure: unknown, fallback: string): string" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03 | legal-document.run-playbook.r.the-pane-shows-words-states | "while a run goes, the system shall show... the list with a note at its foot that counts how many of the playbook's clauses have finished their run"; only "after a run that failed" does the pane show "Couldn't run the playbook" with the reason | before this fix, a lost gateway answer (a 502, 503 or 504, with or without its own HTML page) was read as the run failing: the list was replaced by "Couldn't run the playbook" with that page's HTML as the reason, even though the review was still running on the server, not failed | wrong-fact |
| d.02 | t.03 | legal-document.run-playbook.r.the-pane-shows-words-states | "after a run that failed" the pane shows "Couldn't run the playbook" with the reason (a reason, in words) | before this fix, `failureMessage` could return a gateway's own HTML page, `<html><head><title>504 Gateway Time-out…`, as that reason, which is not words a person reading the pane can use | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.03 show the gap was real before this fix: a lost gateway answer (status or page) was read
  as the run failing, and the reason shown could be a raw web page instead of words. t.04 shows the
  pane's own wait was shorter than a real long run on QA. t.05 shows the merged fix (this branch) now
  passes new tests covering both causes directly, which fail on main.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The book names no number for how long the pane waits before it gives up on a run (`RUN_TIMEOUT_MS`); it only says the pane shows the list "while a run goes" and the failed state "after a run that failed". This fix moved the wait from 4 to 10 minutes, a tuning number, not a rule the book states or contradicts; it is not a stored data shape, a send to a real person, a change for someone part way through, a deletion, money, law, privacy or a permission, so it reads as a two-way door this slice may just note, not one the person must decide. Is 10 minutes enough for the slowest playbook on QA, or should the pane's own wait come from the book instead of a code constant? | no | t.04 |
| o.02 | The backend side of LB-897 (why a run longer than about 4 minutes reaches the gateway at all, rather than finishing inside it) is out of this slice: it is the agent team's work (Naman Kumar is also assigned on LB-897). This fix only stops the pane from showing that gateway answer as a failure and stops it giving up too early; it does not make a long run finish any faster. | no | t.01, t.02, t.04 |

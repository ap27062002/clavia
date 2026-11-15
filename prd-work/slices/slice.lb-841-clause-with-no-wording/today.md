---
slice: slice.lb-841-clause-with-no-wording
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb841
made_at: 2026-11-15T15:00:00Z
status: draft
slice_kind: bug
---

# Today: a suggestion the analysis sent no wording for is found by its reasons' quotes

The code was read on this branch (fix/lb-228-playbook-apply), merge base origin/main 73fe53cc.

## 1. The ask
> Atlas LB-841: "LB | review.analyse_document" drops the model's `clauseText` when it is not word
> for word in the document, yet still sends a fallback or not-acceptable clause its proposed
> wording. The row then has no `text`, no `original` and no tracked changes, so the list showed no
> section number and Apply had no words to replace.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.apply-writes-into-the-live-document.clause-with-no-wording-not-found | rule-differs | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | a clause the analysis sent with no clauseText, original or tracked-change segments had nothing for the list or Apply to use, so it showed no section number for it and Apply had no words to replace |

Seeds given to find_touched.py: legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.run-playbook.r.a-clause-shows-its-section-number, legal-document.apply-suggestion.r.the-comment-is-a-thread (the three book ids the ticket names).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-10.apply-writes-into-the-live-document | decisions/dec.2026-11-10.apply-writes-into-the-live-document.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | in touched.json by a wider seed, not touched by this slice's fix | n/a: not touched by this slice |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | part-4-requests/legal-document/apply-suggestion.md | changes | seed; Apply needs the clause's wording to put the picked wording in its place | t.01, t.02 |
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
| fe:review/logic/clauseWording.ts | n/a | n/a | yes | new file: clauseWordingFromQuotes finds a clause's wording in the document from its reasons' verified quotes, widened only to sentences the proposal carries over (added by reader: a new file this PR adds, not in the stale inventory) |
| fe:review/logic/reviewClauseRows.ts | n/a | n/a | yes | toReviewClauseFromRow's clauseText fallback chain now ends with clauseWordingFromQuotes(...) when the row has no text, no original span and is not missing (added by reader: a new file this PR adds, not in the stale inventory) |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | exports TYPED_NUMBER so clauseWording.ts can strip a typed section number from the wording it finds (added by reader: a new file this PR adds, not in the stale inventory) |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | its 3 calls to `toReviewClausesFromRows` now pass the run's read document text (`documentText`/`readText`), so the new fallback has something to search (added by reader: not in the stale inventory) |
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
| t.01 | Before this fix, a row with no `text`, no `original` span and no tracked-change segments had no wording at all, so the list showed no section number and Apply had no words in the live document to replace, matching the ticket's report. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:review/logic/clauseWording.ts "the list showed no section number" | no |
| t.02 | Now the clause's wording is taken from the document itself: a reason's quote that sits in exactly one paragraph, whose sentence the proposed wording mostly rewrites, and that is clearly ahead of every other paragraph's sentences. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:review/logic/clauseWording.ts "the quote's sentence must be the one the proposal rewrites, clearly ahead of every sentence of" | yes |
| t.03 | A clause whose position is `missing` is never run through the quote fallback: a missing clause has no wording in the document to find, so `clauseText` stays empty and the card shows View playbook clause only, as before. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/reviewClauseRows.ts "(position === 'missing'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at OBJ_lb_contract_review_clause's `reasoning`, `segments`, `text`, `original` | 0 |
| used-by | grep for `toReviewClauseFromRow` and `toReviewClausesFromRows` callers | 1 |
| history | grep for a history row this change writes | 0 |
| timer | n/a: no timer in this change | 0 |
| shared-code | `sectionNumbers.ts`'s `TYPED_NUMBER`, now exported and reused by `clauseWording.ts` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `toReviewClausesFromRows` | `useReviewSession.ts` | the run's `readText`/`documentText`, passed as the function's second argument at each of its 3 call sites | all 3 call sites must pass the document's text or the fallback has nothing to search; the live run passes it as soon as it is read, but a replay before any read has happened still shows no wording, which is fail-safe, not a new gap | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | fe:review/session/useReviewSession.ts "the words the run read, to find a clause it sent no wording for" |
| h.02 | shared-code | `sectionNumbers.ts` | `clauseWording.ts` | `TYPED_NUMBER` regex, now exported | both files must agree on what a "typed section number" looks like at the start of a paragraph, or the found wording could keep or lose a number the other rule relies on | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/sectionNumbers.ts "export const TYPED_NUMBER" |


_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | Apply puts the picked wording in place of the clause's words in the live doc | before this fix a clause with no wording had nothing for Apply to put in place; the book was always right about what Apply must do, the code could not do it for this case | wrong-fact |

## 7. Already true?
Answer: no
- t.01 shows the gap the ticket reports was real: before this change, a clause the analysis sent with no wording had no words for the list to show or Apply to replace. t.02 and t.03 show the fix now finds that wording (or correctly finds none, for a genuinely missing clause).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Two clauses that differ only by a number of one or two digits (e.g. "30 days" vs "60 days") can share every other telling word; the fallback can find no clause clearly ahead of the other and finds nothing, failing safe rather than risking the wrong one. Should a near-miss ever be shown with a warning instead of nothing? | no | t.02 |
| o.02 | Two clauses that are near-identical twins elsewhere in the document (a mirrored indemnity clause in each party's favour) can both score within `CLEAR_MARGIN` of each other, so the fallback finds neither. Is silently showing no wording the wanted behaviour for every such pair, or should some pairs disambiguate by their heading? | no | t.02 |
| o.03 | A quote that is read back from a table cell is checked against that cell read as one paragraph (cells joined by tabs become one line); a quote that spans two cells of the same row is never found this way. Is that an accepted gap for now? | no | t.02, h.01 |

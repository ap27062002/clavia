---
slice: slice.lb-636-apply-choice-notes
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-636
made_at: 2026-11-13T12:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.apply-choice-notes-and-untracked-undo
skill_version: git:7d111d4a files:f91479fe
---

# Today: each Apply choice says whether it can be undone, and an apply without tracking keeps no Undo

Read on branch fix/lb-636-apply-menu-undo. The Apply menu, on the review cards (CardControls' ApplyMenu) and on the chat's
clause cards (ClauseCard's ApplyPill), listed Apply as tracked change, Apply without tracking and Apply with comment with no
word on what each does, and every applied card showed Undo. The engine's record for each apply already keeps `tracked`, so an
apply without tracking can be told apart after a reload. This branch adds one shared row (ApplyModeItem) with a note beside it
on hover, and hides Undo when the record says the clause was applied without tracking.

## 1. The ask
> To let user know about the behavior of whether they can revert on not we want to give info when they hover on option as shown in the image for 3 types.

(Atlas LB-636 and its Cority copy LB-647, raised by Nishtha Sharma, 13 Nov 2026; also: "And once applied remove undo option which we currenlty get when we click on apply without tracking. Option should be kept for other two options". Sujal Aggarwal took them.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone.no-note | rule-differs | legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone | the Apply menu lists its choices with no word on what each does |
| rule-differs:legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo.undo-offered | rule-differs | legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo | every applied card shows Undo, whatever the apply's mode |

Seeds given to find_touched.py: the gap rows' own book ids, legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone and legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | named by legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone; named by legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone; thing of legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | action of legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |
| legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone | part-4-requests/legal-document/apply-suggestion.md | changes | the Apply menu's notes and the Undo after an apply without tracking | t.01 |
| legal-document.apply-suggestion.x.ana-reads-what-each-apply-does | part-4-requests/legal-document/apply-suggestion.md | not touched | named by legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | named by legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone; named by legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |
| legal-document.undo-suggestion | part-4-requests/legal-document/undo-suggestion.md | not touched | action of legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |
| legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo | part-4-requests/legal-document/undo-suggestion.md | changes | the Apply menu's notes and the Undo after an apply without tracking | t.02, t.03, t.04 |
| legal-document.undo-suggestion.x.ana-applies-without-tracking | part-4-requests/legal-document/undo-suggestion.md | not touched | named by legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |
| q.legal-document-apply-suggestion-apply-choice-notes | part-4-requests/legal-document/apply-suggestion.md | not touched | named by legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone; named by legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo; the change is the Apply menu's notes and when Undo is shown | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/labels.ts | n/a | n/a | yes | APPLY_MODE_NOTE, the three notes |
| fe:review/parts/CardControls.tsx | n/a | n/a | yes | ApplyModeItem, one Apply choice with its note on hover; the review menu uses it |
| fe:ask/clauseCard/ClauseCard.tsx | n/a | n/a | yes | the chat clause card: its Apply menu uses ApplyModeItem, and its Undo follows the record |
| fe:review/logic/wordRecords.ts | n/a | n/a | yes | appliedWithoutTracking, read from the record Word keeps |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | canUndo for the review screen |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | the review card gets no onUndo after an apply without tracking |
| fe:word/word.css | n/a | n/a | yes | the note: a white card beside the menu |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document, legal_email, legal_request |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: not changed by this slice; names table legal_comment, legal_document |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_document, legal_email |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_document, legal_email, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_email |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_email |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_email |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_comment |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_document |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_document, legal_request |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_document |
| fe:App.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_document, legal_request |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_comment |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_comment |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| fe:data/bindings.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| fe:data/contracts.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document, legal_request |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_comment, legal_document, legal_request |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_comment |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document, legal_request |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/signing.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document, legal_request |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document, legal_request |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_document |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Each Apply choice shows its note beside the menu on hover or focus, in the review menu and the chat card's menu alike. | legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone | fe:review/parts/CardControls.tsx "export function ApplyModeItem({ mode, onSelect }: { mode: ApplyMode; onSelect: () => void })" | yes |
| t.02 | An apply without tracking is told apart by the record Word keeps for the clause, so it holds after a reload. | legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo | fe:review/logic/wordRecords.ts "return records[clauseId]?.tracked === false" | yes |
| t.03 | The review card gets no Undo once its clause was applied without tracking. | legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo | fe:review/PlaybookReviewScreen.tsx "onUndo: canWrite && word.canUndo(id) ?" | yes |
| t.04 | The chat clause card gets no Undo once its clause was applied without tracking. | legal-document.undo-suggestion.r.an-apply-without-tracking-offers-no-undo | fe:ask/clauseCard/ClauseCard.tsx "const canUndo = canWrite && !appliedWithoutTracking(state.records, clauseId)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names legal-document lastEdited.userId and legal-document signing.envelopeId; neither is read or written here: the change reads only the Word engine record's tracked field | 0 |
| used-by | grep for ApplyMenu, ApplyPill and onUndo in app/src: SuggestionCard (review) and ClauseCard (chat card) are the two surfaces; UnappliedCard gets the same onUndo | 0 |
| history | no history row | 0 |
| timer | none | 0 |
| shared-code | ApplyModeItem is shared by both Apply menus; appliedWithoutTracking by both cards | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main no Apply choice has a note and every applied card shows Undo; t.01 to t.04 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

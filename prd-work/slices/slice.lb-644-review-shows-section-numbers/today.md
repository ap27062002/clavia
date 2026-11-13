---
slice: slice.lb-644-review-shows-section-numbers
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-644
made_at: 2026-11-13T12:15:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.review-shows-section-numbers
skill_version: git:b00a46b8 files:ef27b2ec
---

# Today: each clause in the review list shows its section number

Read on branch fix/lb-644-section-number. The playbook analysis reads the document as plain text (Word's No Markup
text, or `body.text`), and that text leaves out Word's automatic list numbers, so a clause's "9.2" never reaches the
analysis and the review list showed titles only. The branch reads the numbers from the document itself in the Word pane,
after a run, and draws each one before its clause's title. A clause missing from the document gets none. The request
document's side pane has no reader, because its live doc carries no numbering, so it shows no numbers yet.

## 1. The ask
> Can you please add Section numbers to the analysis summary (regardless of playbook) when referring to the agreement? It can be difficult sometimes to identify what section of the agreement the analysis is referring to and also where the proposed changes will be made. Section numbers should always be included in the summary.

(Atlas LB-644, under LB-619, raised for Cority, 13 Nov 2026. Sujal Aggarwal's answer, in chat, 13 Nov: "before the clause title, missing clause should show no numbers and for now summary".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.run-playbook.r.a-clause-shows-its-section-number.no-number | rule-differs | legal-document.run-playbook.r.a-clause-shows-its-section-number | the review list shows each clause's title with no section number |

Seeds given to find_touched.py: legal-document.run-playbook.r.a-clause-shows-its-section-number (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the rule is decided under: the PM's answer is the reference | n/a: a decision, no code |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of the seed rule; the change stores and reads no record | n/a: not touched |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | reads | action of the seed rule; the change is only what the review list draws, it stores and runs nothing new | n/a: the run itself is unchanged |
| legal-document.run-playbook.r.a-clause-shows-its-section-number | part-4-requests/legal-document/run-playbook.md | changes | the gap row's rule: each clause in the review list shows its section number; target text kept | t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08 |
| legal-document.run-playbook.x.ana-sees-section-numbers | part-4-requests/legal-document/run-playbook.md | changes | the rule's example: Indemnification shows 9.2, a missing Non-Solicit shows none; target text kept | t.02, t.05, t.06 |
| q.legal-document-run-playbook-section-number | part-4-requests/legal-document/run-playbook.md | changes | the rule's question, answered from LB-644 and Sujal's words; target text kept | t.06, t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_email, legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_comment, legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_email, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:App.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| fe:data/bindings.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| fe:data/contracts.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:data/signing.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:documentHost/types.ts | n/a | n/a | yes | DocumentHost gains an optional sectionNumbers reader; only the Word host fills it |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the web host reads the live doc, which carries no numbering, and it is not changed |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:review/logic/sectionNumbers.ts | n/a | n/a | yes | added by reader: finds each clause's paragraph by its wording and takes its list number, a typed number, or the number of the nearest numbered paragraph up to 3 above it |
| fe:review/session/useSectionNumbers.ts | n/a | n/a | yes | added by reader: reads the numbers once a run is done; a missing clause or a host with no reader gets none |
| fe:review/parts/ClauseRow.tsx | n/a | n/a | yes | added by reader: draws the number before the clause's title |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | added by reader: feeds the numbered clauses to the list; serves the Word pane and a request document's Playbook tab |
| fe:review/types.ts | n/a | n/a | yes | added by reader: ReviewedClause gains section |
| fe:review/review.css | n/a | n/a | yes | added by reader: .word-rv-row-section styles the number |
| fe:word/bridge/wordActions.ts | n/a | n/a | yes | added by reader: documentText reads plain text with no list numbers; the new paragraphs() reads each paragraph's text and its listString |
| fe:word/bridge/types.ts | n/a | n/a | yes | added by reader: PlaybookBridge gains an optional paragraphs reader |
| fe:word/useWordHost.ts | n/a | n/a | yes | added by reader: the Word host's sectionNumbers reads paragraphs() and runs sectionNumbersFor |
| fe:documentHost/web/webHost.ts | n/a | n/a | yes | added by reader: the web host (a request document's side pane) has no sectionNumbers, so no number shows there |
| fe:clavia/intake/DocPlaybook.tsx | n/a | n/a | yes | added by reader: the request document's side pane draws the same PlaybookReviewScreen |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The analysis reads the document as plain text, Word's No Markup text or `body.text`, which carries no automatic list number; so the Word pane reads each paragraph's words and the list number Word draws before it, on its own. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:word/bridge/wordActions.ts "var text = reviewed ? reviewed.value : body.text" · fe:word/bridge/wordActions.ts "var item = p.listItemOrNullObject;" | yes |
| t.02 | A clause's paragraph is found by the first 60 characters of its wording, or the first 25 when a pending tracked deletion breaks the longer match, and the clause takes that paragraph's list number, with a trailing dot dropped (9.2. reads 9.2). | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/sectionNumbers.ts "const NEEDLE_LENGTHS = [60, 25]" · fe:review/logic/sectionNumbers.ts "const list = (paragraph.list ?? '').trim()" | yes |
| t.03 | With no list number, a number typed at the start of the paragraph counts (12. Governing law, Section 4.1); a bullet is not a number. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/sectionNumbers.ts "return TYPED_NUMBER.exec(paragraph.text)?.[1]" · fe:review/logic/sectionNumbers.ts "if (/[0-9a-z]/i.test(list))" | yes |
| t.04 | A paragraph with no number of its own (a clause body under its heading, or a clause's second paragraph) takes the number of the nearest numbered paragraph up to 3 above it. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/logic/sectionNumbers.ts "const LOOK_BACK = 3" · fe:review/logic/sectionNumbers.ts "const number = paragraphNumber(paragraphs[index]!)" | yes |
| t.05 | A clause missing from the document, or one with no wording, gets no number; a clause whose place is not found gets none. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/session/useSectionNumbers.ts "clause.position !== 'missing' && Boolean(clause.clauseText?.trim())" · fe:review/logic/sectionNumbers.ts "if (at < 0) return undefined" | yes |
| t.06 | The clause row draws the number before the clause's title. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/parts/ClauseRow.tsx "<span className=\"word-rv-row-section\">{clause.section}</span>" | yes |
| t.07 | The numbers are read once a run is done, not while it goes, and only from a host that has a reader. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:review/session/useSectionNumbers.ts "const read = host.available && !isRunning ? host.sectionNumbers : undefined" | yes |
| t.08 | Only the Word host has the reader; a request document's side pane uses the web host, which has none, so it shows no number. | legal-document.run-playbook.r.a-clause-shows-its-section-number | fe:word/useWordHost.ts "sectionNumbers: async (clauseTexts) =>" · fe:documentHost/types.ts "sectionNumbers?: (clauseTexts" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's two JSON paths (`lastEdited.userId` on legal-document, `signing.envelopeId` on legal-document): a section number reads neither, and nothing is stored | 0 |
| used-by | grep for sectionNumbers, useSectionNumbers and word-rv-row-section in app/src: PlaybookReviewScreen, ClauseRow, useWordHost and the DocumentHost type only | 0 |
| history | the number is drawn, never saved; no history row | 0 |
| timer | none | 0 |
| shared-code | PlaybookReviewScreen and ClauseRow serve the Word pane and a request document's Playbook tab (DocPlaybook); the number shows where the host can read it, today the Word pane only, as the rule says | 0 |
| copy | Clavia's chat replies and the suggestion card do not read `section`; they are out of this rule for now | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the review list shows titles only: t.01's analysis text has no list numbers and nothing reads them; t.02 to t.08 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

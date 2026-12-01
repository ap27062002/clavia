---
slice: slice.lb-633-close-canvas-optional
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-633-close-canvas
made_at: 2026-11-13T11:20:00Z
status: draft
slice_kind: bug
skill_version: git:53349cbd files:437bcb17
---

# Today: the app builds where the SDK patch is not applied

QA's publish of main failed on 13 Nov: `tsc -b` stopped at ImportAgentPlaybook.tsx(73,11), TS2339, "Property 'closeCanvas'
does not exist on type 'CopilotActions'". closeCanvas is added to useCopilotActions by our SDK patch
(app/patches/sdk/@unifyapps%2Fapp-builder-sdk@0.10.3.patch (moved there from app/patches/ on 2026-12-01), through bun's patchedDependencies); the platform's publish installs
the SDK without it. This branch reads closeCanvas as optional. With it, nothing changes. Without it, the copilot's canvas is
neither hidden nor closed, and New Chat moves onto the playbook's chat (the #561 behaviour) rather than dock beside a canvas it
cannot close.

## 1. The ask
> this error is coming on the publishing on qa check this fast

(Sujal Aggarwal, 13 Nov 2026, with the QA publish log: ImportAgentPlaybook.tsx(73,11): error TS2339: Property 'closeCanvas' does not exist on type 'CopilotActions'.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays.publish-build-fails | rule-differs | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | without the SDK patch the app does not build, so QA cannot publish |

Seeds given to find_touched.py: the gap row's own book id, obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays; the change only makes one SDK action optional | n/a: not touched |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays; the change only makes one SDK action optional | n/a: not touched |
| obj-lb-playbook.f.source-eb-playbook-id | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays; the change only makes one SDK action optional | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | action of obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays; the change only makes one SDK action optional | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | changes | the code that follows it must build without the SDK patch | t.01, t.02, t.03 |
| obj-lb-playbook.lb-playbook-import-from-eb.x.submit-with-ai-builds-a-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays; the change only makes one SDK action optional | n/a: not touched |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays; the change only makes one SDK action optional | n/a: not touched |
| q.obj-lb-playbook-import-from-request-chats | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays; the change only makes one SDK action optional | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/ImportAgentPlaybook.tsx | n/a | n/a | yes | reads closeCanvas as optional; without it hides nothing and New Chat moves instead of docking |
| fe:clavia/clavia.css | n/a | n/a | yes | the canvas is hidden only where data-lb-close-canvas says it can be closed |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, legal_request |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_4.json | 4 | 4 | no | skipped: not changed by this slice; names table OBJ_lb_playbook |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_version |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, legal_request |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_71.json | 71 | 71 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_version |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 4 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 1) |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json | 4 | 4 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 8 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 2) |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_8.json | 8 | 8 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 5 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 1) |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json | 5 | 5 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 1); names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 1); names table OBJ_lb_playbook, OBJ_lb_playbook_clause |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_1.json | 1 | 7 | no | skipped: not changed by this slice; holds obj-lb-playbook.lb-playbook-import-from-eb; runs obj-lb-playbook.lb-playbook-import-from-eb (inventory version 1) |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 7 | 7 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; names automation 6ae1a3d90b29da15b98ab40e |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | 6 | 10 | no | skipped: not changed by this slice; writes e_artifact_detail, which a seed or called automation reads (inventory version 6) |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json | 9 | 9 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_version |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json | 15 | 15 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json | 2 | 2 | no | skipped: not changed by this slice; names table OBJ_lb_playbook |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_2.json | 2 | 2 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_request |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request |
| fe:App.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/bindings.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request |
| fe:data/callables.ts | n/a | n/a | no | skipped: not changed by this slice; names automation 6ae1a3d90b29da15b98ab40e |
| fe:data/contracts.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause, legal_request |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/signing.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | closeCanvas is read as optional, so the app type-checks with or without the SDK patch. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | fe:clavia/playbooks/ImportAgentPlaybook.tsx "as Omit<CopilotActions, 'closeCanvas'> & { closeCanvas?: () => void }" | yes |
| t.02 | When nothing closes the canvas, New Chat moves onto the playbook's chat instead of docking beside it. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | fe:clavia/playbooks/ImportAgentPlaybook.tsx "cannotClose.current = true" | yes |
| t.03 | The canvas is marked for clavia.css to hide only while something can close it; when nothing can, the mark is taken off and it shows. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | fe:clavia/playbooks/ImportAgentPlaybook.tsx "el.dataset.lbCloseCanvas = ''" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON paths | 0 |
| used-by | grep for closeCanvas in app/src: ImportAgentPlaybook.tsx only, and sdkCloseCanvas.test.ts | 0 |
| history | no history row | 0 |
| timer | none | 0 |
| shared-code | the clavia.css rule now also needs data-lb-close-canvas, set only by ImportAgentPlaybook | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main, a build without the SDK patch fails at ImportAgentPlaybook.tsx(73,11); t.01 to t.03 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

---
slice: slice.lb-633-close-canvas-on-qa
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-633-close-on-qa
made_at: 2026-11-13T13:30:00Z
status: draft
slice_kind: bug
skill_version: git:5dc6b3f5 files:aab010e1
---

# Today: New Chat docks the playbook where the SDK patch is not applied too

On QA (13 Nov), whose publish installs the SDK without our patch, a New Chat playbook showed the copilot's own canvas from
54 s to 63 s, then the chat moved onto the playbook's chat and reloaded: the flicker. #566 had made closeCanvas optional and
fell back to that move. This branch closes the copilot's canvas by its own X (an icon button whose glyph is
M20 4 4 20M4 4l16 16) when closeCanvas is missing, so New Chat docks beside the same chat everywhere; only when nothing can
close the canvas does it show and the chat move.

## 1. The ask
> create a new playbook and see the flicker, i want this fix smoothly , please do it , check this first

(Sujal Aggarwal, 13 Nov 2026, on QA.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in.moves-on-qa | rule-differs | obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | where the SDK patch is missing, the copilot's canvas shows and the chat moves and reloads |

Seeds given to find_touched.py: the gap row's own book id, obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in; the change is how the copilot's canvas is closed | n/a: not touched |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in; the change is how the copilot's canvas is closed | n/a: not touched |
| obj-lb-playbook.f.source-eb-playbook-id | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in; the change is how the copilot's canvas is closed | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | action of obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in; the change is how the copilot's canvas is closed | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | changes | New Chat docks beside the chat where the SDK patch is missing too | t.01, t.02, t.03 |
| obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in; the change is how the copilot's canvas is closed | n/a: not touched |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in; the change is how the copilot's canvas is closed | n/a: not touched |
| q.obj-lb-playbook-import-from-new-chat | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | named by obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in; the change is how the copilot's canvas is closed | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/ImportAgentPlaybook.tsx | n/a | n/a | yes | closes the copilot canvas by its own X when closeCanvas is missing; docks unless nothing could close it |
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
| t.01 | The copilot canvas's own close button is found by its X glyph. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | fe:clavia/playbooks/ImportAgentPlaybook.tsx "const CANVAS_CLOSE_GLYPH = 'M20 4 4 20M4 4l16 16'" | yes |
| t.02 | Without the SDK's closeCanvas, the canvas is closed by clicking that button. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | fe:clavia/playbooks/ImportAgentPlaybook.tsx "return clickCanvasClose(root?.current)" | yes |
| t.03 | When nothing can close the canvas, it shows and New Chat moves rather than docks. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | fe:clavia/playbooks/ImportAgentPlaybook.tsx "cannotClose.current = true" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON paths | 0 |
| used-by | grep for clickCanvasClose and closeNow in app/src: ImportAgentPlaybook.tsx only | 0 |
| history | no history row | 0 |
| timer | none | 0 |
| shared-code | the request chats close the canvas the same way after their import | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main, without the SDK patch, the canvas shows and the chat moves; t.01 to t.03 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

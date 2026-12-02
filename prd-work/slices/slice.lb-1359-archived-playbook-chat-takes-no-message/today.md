---
slice: slice.lb-1359-archived-playbook-chat-takes-no-message
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1359-reader
made_at: 2026-11-30T21:20:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: an archived playbook's chat still offers a message

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import.lb-1359 | rule-differs | obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import | in an archived playbook's chat the composer stays open, so a message can be sent and Clavia replies that it changed the playbook, which the import then refuses (Atlas LB-1359) |
| rule-differs:obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only.lb-1359 | rule-differs | obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | in an archived playbook's chat the composer stays open, so a message can be sent and Clavia replies that it changed the playbook, which the import then refuses (Atlas LB-1359) |

Atlas LB-1359, from the automated QA run of 2026-11-28, case
qa.flow.playbooks-build.archived-import-skipped: the box in an archived playbook's chat took a
message, the reply claimed a change, and the import then wrote nothing. Engineering decided the
shape (Harshal Kotti, 2026-11-30): the box is shut with the book's words, the import keeps its own
refusal. Carried by dec.2026-11-30.an-archived-playbooks-chat-takes-no-message.

Seeds given to find_touched.py: obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only,
obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | part-1-chat/chat-thread/playbook-thread.md | changes | added by reader: the rule this slice builds, written with the decision; the code must follow it | t.01, t.02 |
| chat-thread.playbook-thread.t.archived-chat-box | part-1-chat/chat-thread/playbook-thread.md | changes | added by reader: the words drawn in the box's place, the book's own row for them | t.01, t.02 |
| chat-thread.playbook-thread.x.an-archived-playbooks-chat-takes-no-message | part-1-chat/chat-thread/playbook-thread.md | changes | added by reader: the rule's example, the archived case | t.01, t.02 |
| obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | seed and gap row; it says an archived playbook takes no clause write, and its chat is how a write is asked for; the code already reads the sheet as read only | t.05 |
| obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | reads | seed and gap row; the refusal it keeps is shown from its own reason, and the server half already does what it says | t.03, t.04 |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | reads | the action of that rule; its refusal toast is kept as it is | t.03 |
| obj-lb-playbook.lb-playbook-import-from-eb.x.an-archived-playbook-is-skipped | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | reads | the rule's example: the skipped import and the unchanged sheet | t.04 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing of the import rule; its chat is the screen this slice changes | t.01 |
| obj-lb-playbook.f.status | part-2-playbooks/obj-lb-playbook/00-about.md | reads | named by both seed rules; the archived state the chat must read | t.01 |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | reads | named by the import rule; the state the box shuts in | t.01 |
| obj-lb-playbook-clause | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | the thing of the clause rule; context only | n/a: context only |
| q.obj-lb-playbook-clause-archived-is-read-only | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | named by the import rule; answered, and the decision carries it | t.05 |
| dec.2026-11-02.playbook-delete-and-archive | decisions/dec.2026-11-02.playbook-delete-and-archive.md | reads | named by the import rule; the archived case it settled is kept, and this slice does not reopen it | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json | 4 | 4 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json | 12 | 12 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json | 13 | 13 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json | 10 | 10 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_79.json | 79 | 79 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 64), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes service_hub_case, which a seed or called automation reads (inventory version 60), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_43.json | 43 | 43 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json | 14 | 14 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 14)); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json | 21 | 21 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 21), names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json | 24 | 24 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 24), names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_23.json | 23 | 23 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 23), names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | 17 | 17 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 17), names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json | 14 | 14 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 14), names table OBJ_lb_playbook, OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | yes | read for this slice: the import; it skips an archived playbook and says to restore it to a draft first |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, service_hub_case, which a seed or called automation reads (inventory version 72), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes e_artifact_detail, which a seed or called automation reads (inventory version 29), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_52.json | 52 | 52 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_31.json | 31 | 31 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | 17 | 17 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 17), names table OBJ_lb_playbook); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 19), names table OBJ_lb_playbook, OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae915db96b0a2559c467de3_8.json | 8 | 8 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | 29 | 29 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 29), names table OBJ_lb_playbook, OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 1), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af71820ad137d342f6e0c88_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names automation 6ae1a3d90b29da15b98ab40e); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 0), names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 0), names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af84244e9bfd92d845eafe0_8.json | 8 | 8 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 8), names table OBJ_lb_playbook, OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 0), names table OBJ_lb_playbook, OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af873796201ab116dd82039_6.json | 6 | 6 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names automation 6ae1a3d90b29da15b98ab40e); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json | 6 | 6 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 6)); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afb30065d7fcf776683ccb1_3.json | 3 | 3 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names automation 6ae1a3d90b29da15b98ab40e); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 1), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 0), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 1), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes legal_intake_settings, which a seed or called automation reads (inventory version 0), names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b011e0f9c6ddc2267b73934_17.json | 17 | 17 | no | skipped: listed by find_touched.py as naming a table of a seed thing (writes service_hub_case, which a seed or called automation reads (inventory version 17)); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:App.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook); the change is what the chat draws and touches none of them |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook); the change is what the chat draws and touches none of them |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:data/bindings.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request); the change is what the chat draws and touches none of them |
| fe:data/callables.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names automation 6ae1a3d90b29da15b98ab40e); the change is what the chat draws and touches none of them |
| fe:data/contracts.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook_clause, legal_request); the change is what the chat draws and touches none of them |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version); the change is what the chat draws and touches none of them |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:data/signing.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook); the change is what the chat draws and touches none of them |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table legal_request); the change is what the chat draws and touches none of them |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook); the change is what the chat draws and touches none of them |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: listed by find_touched.py as naming a table of a seed thing (names table OBJ_lb_playbook_clause); the change is what the chat draws and touches none of them |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: the playbook's chat; it draws CopilotDock whatever the playbook's status, so the box takes a message on an archived playbook; the file this slice changes |
| fe:clavia/playbooks/ImportAgentPlaybook.tsx | n/a | n/a | yes | added by reader: brings the agent's playbook in when a reply ends; on a refusal it shows "Clavia's playbook could not be brought in (<reason>)", which is kept |
| fe:clavia/templates/chat/TemplateChatThread.tsx | n/a | n/a | yes | added by reader: the sibling that already shuts its box on an archived template with these words |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: our composer; it is drawn or hidden by its `hidden` prop only, and reads no status |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the chat's styles; the box's place gets a shut style beside .pb-blocked |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the docked sheet; `const editable = latest && !archived` already reads an archived playbook read only |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | yes | added by reader: the import; it skips an archived playbook and answers "is archived, so this import was not applied. Restore it to a draft first." |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The playbook's chat draws our composer whatever the playbook's status: the dock is hidden only by the chat's own access check and by `hiding` while that check runs, and nothing in the file reads the playbook's status. | chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | fe:clavia/playbooks/PlaybookAgentThread.tsx "placeholder={isNew ?" | no |
| t.02 | The templates' chat already draws a shut box in the composer's place on an archived template, with the words "This template is archived. Restore it to a draft to change it." | chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | fe:clavia/templates/chat/TemplateChatThread.tsx "This template is archived. Restore it to a draft to change it." | yes |
| t.03 | A skipped import is shown as "Clavia's playbook could not be brought in" with the automation's own reason in brackets, and nothing else is written. | obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import | fe:clavia/playbooks/ImportAgentPlaybook.tsx "Clavia's playbook could not be brought in" | yes |
| t.04 | The deployed import automation skips a playbook that is archived, writes nothing for it, and gives the reason that it must be restored to a draft first. | obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "is archived, so this import was not applied. Restore it to a draft first." | yes |
| t.05 | The docked sheet reads an archived playbook read only: `editable` needs the newest version AND not archived, so no clause of an archived playbook can be typed in. | obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const editable = latest && !archived" | yes |
| t.06 | Our composer is drawn or not by its `hidden` prop alone; it reads no playbook and no status, so a chat that needs no box must not mount it. | chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | fe:clavia/chat/CopilotDock.tsx "placeholder = CONVERSATION_PLACEHOLDER" | yes |
| t.07 | A person the chat lets read but not write is told nothing in the composer's place today: the dock is hidden and nothing is drawn in its room. | chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send | fe:clavia/playbooks/PlaybookAgentThread.tsx "hidden={!canSend \|\| hiding} />" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no json id path; grep app/src for the playbook chat's own store keys (localStorage `lb.playbookCase`) | 0 |
| used-by | grep app/src for CopilotDock and for PlaybookAgentThread: the dock is mounted by every copilot chat, and this page by ThreadScreen only | 0 |
| history | the import writes no history row (writes_history is empty) and the chat's own turns are the platform's case | 0 |
| timer | grep PlaybookAgentThread.tsx for setTimeout/setInterval on the status: the lookup's timer only (LOOKUP_TIMEOUT_MS), none on the status | 0 |
| shared-code | CopilotDock.tsx is shared by every copilot chat; this slice changes only what the playbook's chat passes it (nothing), never the dock | 0 |
| copy | grep app/src for other chats that shut their box: the templates' chat does (TemplateChatThread.tsx); the playbook's is the one missing it | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change is what the chat draws; nothing keeps an id of it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message | while a playbook is archived its chat draws no box that takes a message, and says so in the box's place | the box is drawn whatever the status, so a message goes out and Clavia's reply claims a change the import then refuses | wrong-fact |
| d.02 | t.07 | chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send | a Commenter on a playbook's chat reads it, and the box's place says "You can comment on this playbook but not change it." | the dock is hidden for them and nothing is drawn in its room, so the chat reads as a screen with a missing box | wrong-fact |

d.01 and d.02 are code errors: the rules are right (engineering decided them on 2026-11-30, on this
ticket), and the code follows them. The import's own refusal (t.03, t.04) and the sheet's read-only
(t.05) are already right and are kept.

## 7. Already true?
Answer: no
- t.01: the composer is drawn on an archived playbook's chat, so the message this slice must stop is
  offered (d.01). t.02 to t.06 are already true and are kept as they are.
- t.07: a Commenter's box's place is empty, so the word that says why is missing (d.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The words in the box's place: the book's own sentence, the same one the templates' chat uses. Engineering decided them on 2026-11-30 (dec.2026-11-30.an-archived-playbooks-chat-takes-no-message); nothing here waits on a person | no | t.02 |

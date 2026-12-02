---
slice: slice.lb-1177-set-link-name-claims-and-reads-again
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1177
made_at: 2026-11-30T17:20:00Z
status: draft
slice_kind: bug
---

# Today: two playbooks given one link name at the same moment

The code was read on origin/main b1a7ba11a (export `6ae9162c9be7ac5b0797fb4b_37.json`) and live on QA
(`LB | playbook.edit` saved v39, deployed v38), and the fix is the QA export `6ae9162c9be7ac5b0797fb4b_44.json`.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact.lb-1177 | rule-differs | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | set_link_name paged only live playbooks and wrote with no read after the write, so two drafts given one name at once both kept it (Atlas LB-1177) |

Seeds given to find_touched.py: none beyond the gap row's book id.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | part-2-playbooks/obj-lb-playbook/set-link-name.md | changes | the seed and the gap row; its sentence is kept, its sources gain the edit automation's lines | t.01, t.02, t.03 |
| obj-lb-playbook.set-link-name | part-2-playbooks/obj-lb-playbook/set-link-name.md | changes | section 1 words follow the code: set_link_name now claims and reads again | t.02 |
| obj-lb-playbook.set-link-name.x.two-pick-one-name | part-2-playbooks/obj-lb-playbook/set-link-name.md | reads | the example the race proof follows | t.03 |
| obj-lb-playbook.set-link-name.x.a-taken-name | part-2-playbooks/obj-lb-playbook/set-link-name.md | reads | a taken name is refused with the book's words | t.02 |
| obj-lb-playbook.set-link-name.t.taken | part-2-playbooks/obj-lb-playbook/set-link-name.md | reads | the words the refusal now carries | t.02 |
| obj-lb-playbook.set-link-name.t.available | part-2-playbooks/obj-lb-playbook/set-link-name.md | reads | still true: only playbooks are checked | n/a: not changed |
| obj-lb-playbook.set-link-name.k.changed-while-open | part-2-playbooks/obj-lb-playbook/set-link-name.md | reads | the case row naming the rule | t.03 |
| q.playbook-link-name-scope | part-2-playbooks/obj-lb-playbook/set-link-name.md | reads | answered; other kinds of artifact stay not built (may_change_if of the decision) | n/a: not changed |
| dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name | decisions/dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name.md | reads | the decision the change follows | t.02, t.03 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing; no field or state changes | n/a: nothing stored changes shape |
| obj-lb-playbook.f.unique-name | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the field written, as before | n/a: shape unchanged |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the state both racers are in | n/a: not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json | 44 | 44 | yes | `LB \| playbook.edit`; set_link_name is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json | 33 | 33 | yes | `LB \| playbook.publish`; the claim and read-again the change copies |
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | n/a | n/a | yes | added by reader: sends set_link_name only for an owner whose press publishes nothing; shows the server's words |
| fe:data/playbookActions.ts | n/a | n/a | yes | added by reader: the set_link_name call shape, unchanged |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json | 4 | 4 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json | 12 | 12 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json | 13 | 13 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json | 10 | 10 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_79.json | 79 | 79 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json | 29 | 29 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json | 31 | 31 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_29.json | 29 | 29 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json | 14 | 14 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json | 74 | 74 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json | 31 | 31 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_52.json | 52 | 52 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_32.json | 32 | 32 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | 17 | 17 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae915db96b0a2559c467de3_8.json | 8 | 8 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af84244e9bfd92d845eafe0_8.json | 8 | 8 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:App.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook; it does not run set_link_name, and nothing in it changes |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook; it does not run set_link_name, and nothing in it changes |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook_clause, legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it does not run set_link_name, and nothing in it changes |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/signing.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook; it does not run set_link_name, and nothing in it changes |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table legal_request; it does not run set_link_name, and nothing in it changes |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook; it does not run set_link_name, and nothing in it changes |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: it names the playbook table only and does not run set_link_name; touched.json says: names table OBJ_lb_playbook_clause; it does not run set_link_name, and nothing in it changes |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | set_link_name refuses anyone but the owner, a Legal Admin included, before it reads any name. | obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "Refused: Only the owner of this playbook can change who can view it or its link name. Nothing was written." | yes |
| t.02 | With no name stored, set_link_name reads every other playbook in any status that holds the shaped name and refuses with This URL is already taken. Try another slug. when one does. | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "draft, live or archived, already holds this link name" | yes |
| t.03 | It then claims the name, reads every holder again, and when another playbook claimed it earlier (modifiedTime, then the smaller key) it gives the name back and refuses with the same words. | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "the earlier claim keeps it" | yes |
| t.04 | Before this slice, set_link_name paged only live playbooks and wrote the name with no read after the write. | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Read again any other playbook that holds this link name" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the change stores the same field, `unique_name`, as before; no id is stored | 0 |
| used-by | grep app/src for `set_link_name`: PublishPlaybookDialog.tsx through playbookActions.ts; the answer shape is unchanged | 1 |
| history | set_link_name writes no history row, before and after | 0 |
| timer | nothing runs on a timer | 0 |
| shared-code | `LB \| playbook.publish` holds the same claim for a first publish; both now refuse with the same words | 1 |
| copy | a copy never takes a link name (obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.02 | used-by | obj-lb-playbook.set-link-name | screen.publish-playbook-dialog.link-name | n/a: no stored id | the dialog shows the server's refusal words; the answer shape is unchanged, so nothing breaks | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | fe:clavia/playbooks/PublishPlaybookDialog.tsx "await publish({ playbookKey: pb.id, linkName: linkWrites.withPublish })" |
| h.01 | shared-code | obj-lb-playbook.set-link-name | LB \| playbook.publish | OBJ_lb_playbook.unique_name | publish ignores an archived holder while set_link_name counts it; the two may answer one name differently | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Another playbook that is not archived, live or draft, already holds this link name?" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | of two people who pick one name at once only one gets it | before this slice set_link_name let both keep it | wrong-fact |

## 7. Already true?
Answer: no
- t.04: before this slice two drafts could both keep one name.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the book and dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name settle it; nothing stored changes shape.

---
slice: slice.lb-1236-a-save-after-a-delete-says-so
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1236-reader
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a save after a delete shows the automation's inside key, not the book's words

## 1. The ask
> A save after a delete is refused, but the banner shows "Refused: No playbook found with key playbook-47w46j. Nothing was written." and asks to edit again to retry

Atlas LB-1236, LB-1272 and LB-1270, filed from the automated QA run of 2026-11-28 (cases
qa.flow.playbooks-archive-and-delete.save-after-delete-refused,
qa.flow.playbooks-build.save-after-real-delete-refused and
qa.flow.playbooks-build.edit-a-clause-deleted-elsewhere). Reproduced on a local dev server against
QA: playbook-cqvt1t deleted in a second tab, typing its title showed the raw refusal with the key and
the retry line; a clause of playbook-ksb183 deleted in a second tab, typing into it showed
"Refused: Clause <key> is not on this playbook. Nothing was written." and the retry line. In both the
typing was kept and nothing was written.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused.says-the-inside-key | rule-differs | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | the save is refused and the typing stays, but the banner shows the automation's sentence with the inside key and asks to retry |
| rule-differs:obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete.says-the-inside-key | rule-differs | obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete | the second tab never says the playbook was deleted |
| rule-differs:obj-lb-playbook-clause.edit.t.save-failed.says-the-inside-key | rule-differs | obj-lb-playbook-clause.edit.t.save-failed | a clause deleted elsewhere shows the automation's sentence with the clause key, not the book's save-failed words |

Seeds given to find_touched.py: obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused, obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete, obj-lb-playbook-clause.edit.t.save-failed.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | seed; "say the playbook was deleted" is what the banner misses; the book text is kept, the code follows it | t.01, t.02, t.03 |
| obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | seed; its then "it says the playbook was deleted" fails, and the retry line asks for an edit that can never land; the book text is kept | t.03, t.04 |
| obj-lb-playbook-clause.edit.t.save-failed | part-2-playbooks/obj-lb-playbook-clause/edit.md | changes | seed; the banner words for a failed save, which a clause deleted elsewhere does not show; the book text is kept | t.06 |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | the action of two seeds; the real delete itself is not changed | t.01 |
| obj-lb-playbook.lb-playbook-archive-delete.k.changed-while-open | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | names the rule; the case this bug is | t.02 |
| obj-lb-playbook-clause.edit | part-2-playbooks/obj-lb-playbook-clause/edit.md | reads | the action of the screen-text seed; its save path is the one that is refused | t.02, t.07 |
| obj-lb-playbook-clause.edit.k.deleted-link | part-2-playbooks/obj-lb-playbook-clause/edit.md | reads | names the rule; a save to a clause another editor deleted fails and the banner says so | t.05, t.06 |
| obj-lb-playbook-clause.add.k.deleted-link | part-2-playbooks/obj-lb-playbook-clause/add.md | reads | names the rule; an add goes through the same save path and banner | t.01, t.03 |
| obj-lb-playbook-clause.rename-section.k.deleted-link | part-2-playbooks/obj-lb-playbook-clause/rename-section.md | reads | names the rule; a section rename goes through the same save path and banner | t.01, t.03 |
| obj-lb-playbook-clause.reorder.k.deleted-link | part-2-playbooks/obj-lb-playbook-clause/reorder.md | reads | names the rule; a reorder goes through the same save path and banner | t.01, t.03 |
| obj-lb-playbook.edit-description.k.deleted-link | part-2-playbooks/obj-lb-playbook/edit-description.md | reads | names the rule; a description save goes through the same save path and banner | t.01, t.03 |
| obj-lb-playbook-clause.f.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | the clause's link to its playbook, which the refused save never writes | t.01 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing that is deleted | n/a: the thing page is not changed; the refusal is t.01 |
| obj-lb-playbook-clause | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | the thing whose save fails | n/a: the thing page is not changed; the refusal is t.05 |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | the example's playbook is a draft; the state is not changed | n/a: no state is changed |
| q.obj-lb-playbook-save-after-a-real-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | answered; names the rule; its answer (refuse, write nothing, keep the typing, say it was deleted) is kept | n/a: answered question, not changed |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | the rule's decision; refusing the save and writing nothing is decided and already built | n/a: the decision is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it only names table OBJ_lb_playbook, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json | 4 | 4 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json | 12 | 12 | no | skipped: it only names table OBJ_lb_playbook; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json | 13 | 13 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json | 10 | 10 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/legal_repository_document_18.json | 18 | 18 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/legal_repository_import_14.json | 14 | 14 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/ENTITY_TYPE/legal_request_21.json | 21 | 21 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_79.json | 79 | 79 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json | 49 | 49 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json | 24 | 24 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_34.json | 34 | 34 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_60.json | 60 | 60 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_41.json | 41 | 41 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json | 30 | 30 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json | 27 | 27 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json | 42 | 42 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json | 14 | 14 | no | skipped: it is listed because it writes legal_intake_settings, which a seed or called automation reads (inventory version 14); it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json | 21 | 21 | yes | `LB \| playbook.archive`: the real delete that leaves an open sheet saving to a key that is gone; unchanged by this slice |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json | 24 | 24 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_23.json | 23 | 23 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | 17 | 17 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json | 14 | 14 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it only names table OBJ_lb_playbook, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it only names table OBJ_lb_contract_review_clause, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json | 46 | 46 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_19.json | 19 | 19 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_35.json | 35 | 35 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json | 45 | 45 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_22.json | 22 | 22 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_24.json | 24 | 24 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_22.json | 22 | 22 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_28.json | 28 | 28 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_21.json | 21 | 21 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json | 16 | 16 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | 17 | 17 | no | skipped: it only names table OBJ_lb_playbook; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae915db96b0a2559c467de3_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | 29 | 29 | yes | `LB \| playbook.edit`: refuses a save to a key it cannot find ("No playbook found with key") and an op on a clause the playbook no longer holds ("Clause <key> is not on this playbook"), writing nothing; unchanged by this slice |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_43.json | 43 | 43 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json | 58 | 58 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json | 72 | 72 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af83d5f20fee3154360e6a4_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af84244e9bfd92d845eafe0_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af873796201ab116dd82039_6.json | 6 | 6 | no | skipped: it is listed because it names automation 6ae182ccf0959a6e5a711f6f; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json | 3 | 3 | no | skipped: it is listed because it writes legal_intake_settings, which a seed or called automation reads (inventory version 3); it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afb30065d7fcf776683ccb1_3.json | 3 | 3 | no | skipped: it is listed because it names automation 6ae182ccf0959a6e5a711f6f; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afd5f87cdb59a6d520e61ec_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afd7d22e948d40e60b3b80c_3.json | 3 | 3 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afdb5d1fd1dfc0c94cba663_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afdb5d4fd1dfc0c94cbb273_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_9.json | 9 | 9 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_6.json | 6 | 6 | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:App.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/callables.ts | n/a | n/a | no | skipped: it is listed because it names automation 6ae182ccf0959a6e5a711f6f; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook_clause, legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/signing.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause, OBJ_lb_playbook; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:review/logic/reviewClauseRows.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_contract_review_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither shows the sheet's save banner nor words a refused playbook save |
| fe:clavia/playbooks/usePlaybookEditor.ts | n/a | n/a | yes | added by reader: the sheet's save path; its catch hands the refusal to noteSaveError, the code this slice changes |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the save banner that shows saveError and always adds the retry line, the other code this slice changes |
| fe:data/callable.ts | n/a | n/a | yes | added by reader: failureMessage, which hands back the automation's own refusal sentence |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `LB \| playbook.edit` finds no playbook with the key it is given and answers a refusal, "Refused: No playbook found with key <key>. Nothing was written.", writing no clause row and no playbook row. | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "No playbook found with key" | yes |
| t.02 | When a save is refused the sheet keeps the draft dirty, so the typing stays on screen and the next edit tries again, and it reads the playbook and its clauses again. | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | fe:clavia/playbooks/usePlaybookEditor.ts "dirtyRef.current = true" | yes |
| t.03 | The catch hands failureMessage's text to noteSaveError, and failureMessage hands back the automation's own refusal sentence. Before this fix noteSaveError stored that sentence as it came, so the banner showed "Refused: No playbook found with key playbook-47w46j. Nothing was written." and never said the playbook was deleted. | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | fe:clavia/playbooks/usePlaybookEditor.ts "noteSaveError(failureMessage(failure, 'This change could not be saved.'))" · fe:data/callable.ts "return refusal \|\| payload.message" | no |
| t.04 | Before this fix the save banner always put "Your changes are still on screen — edit again to retry." after the sentence, also for a playbook that is gone, where no later edit can ever be saved. | obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Your changes are still on screen — edit again to retry." | no |
| t.05 | `LB \| playbook.edit` refuses an op on a clause the playbook no longer holds (another tab deleted it): "Refused: Clause <key> is not on this playbook. Nothing was written." | obj-lb-playbook-clause.edit.k.deleted-link | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "is not on this playbook. Nothing was written." | yes |
| t.06 | For that refusal the same catch (t.03) showed the automation's sentence with the inside clause key and then the retry line, not the book's "This change could not be saved." before it. | obj-lb-playbook-clause.edit.t.save-failed | fe:clavia/playbooks/usePlaybookEditor.ts "noteSaveError(failureMessage(failure, 'This change could not be saved.'))" | no |
| t.07 | The same sentence is kept in saveErrorRef for the callers that await a save: the Publish dialog throws it as its error, the playbook chat turn's flush and sign out read it. | obj-lb-playbook-clause.edit | fe:clavia/playbooks/usePlaybookEditor.ts "const saveErrorRef = useRef<string \| null>(null)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the refused save writes nothing, so no stored id points anywhere new | 0 |
| used-by | grep app/src for saveError and saveErrorRef: the banner in PlaybookArtifact.tsx, saveNow (rename, Publish dialog), the chat turn's flush through livePlaybookEditor, and sign out's registerUnsavedWork; all read the one sentence noteSaveError keeps | 0 |
| history | a refused save writes no row at all, so no history; grep usePlaybookEditor.ts for an activity write: none | 0 |
| timer | grep usePlaybookEditor.ts for setTimeout: only the 700 ms save after the last keystroke; a refused save is tried again only on the next edit, never by a timer | 0 |
| shared-code | failureMessage in data/callable.ts is shared by every call; this slice does not change it, and maps the words in a playbook-only file | 0 |
| copy | grep app/src for "No playbook found" and "is not on this playbook": no screen words them itself; every other playbook write shows its own words or failureMessage's | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: a refused save writes nothing, so no link is made or left behind.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03, t.04 | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | refuse the save, keep the typing, and say the playbook was deleted | refuses and keeps the typing, but shows the automation's sentence with the inside key and asks for a retry that can never land | wrong-fact |
| d.02 | t.06 | obj-lb-playbook-clause.edit.t.save-failed | "This change could not be saved. Your changes are still on screen — edit again to retry." | "Refused: Clause <key> is not on this playbook. Nothing was written." and the retry line | wrong-fact |

d.01 and d.02 are code errors: the book is right, and its text is kept. The code follows it.

## 7. Already true?
Answer: part
- t.01, t.02 and t.05: the save is refused, nothing is written and the typing stays, as the book says.
- t.03, t.04 and t.06: the words on screen are the automation's, with its inside keys, not the book's.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The new words also reach the callers that await a save (t.07): the Publish dialog and the chat turn now say the playbook was deleted instead of the inside key. The refusal itself is decided and already built; only words change. | no | t.07 |

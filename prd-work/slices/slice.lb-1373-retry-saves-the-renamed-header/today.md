---
slice: slice.lb-1373-retry-saves-the-renamed-header
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop LB-1373
made_at: 2026-11-30T14:20:00Z
status: draft
slice_kind: bug
---

# Today: Retry after a failed name change in the header sent nothing, and the header showed a name the records did not hold

The code was read on origin/main (010d8f8d2, the branch's base). The fault was seen by the automated QA
run of 2026-11-28 against QA, and the change was decided by engineering on 2026-11-30.

## 1. The ask
> Retry must save the name. In PlaybookArtifact.tsx saveRename, Retry marks the name as changed again and calls saveNow, so a rename call is actually sent. The header shows the stored name until the save succeeds, and keeps the words "Couldn't rename this artifact. Try again.".

(Atlas LB-1373, decided by engineering on 2026-11-30 — Harshal Kotti — no PM answer needed:
pm:engineering-2026-11-30-lb-1373.md "Retry must save the name".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.rename.r.a-failed-rename-says-so.lb-1373 | rule-differs | obj-lb-playbook.rename.r.a-failed-rename-says-so | a failed rename leaves the draft holding the name that failed, so the header shows a name the records do not hold, and Retry only calls saveNow again without marking the name as changed (Atlas LB-1373) |
| rule-differs:obj-lb-playbook.rename.t.failed-header.lb-1373 | rule-differs | obj-lb-playbook.rename.t.failed-header | the header's failure line reads "Couldn't rename this artifact. Try again." and offers Retry, whose press sends nothing when the failed save left nothing dirty (Atlas LB-1373) |

Seeds given to find_touched.py: obj-lb-playbook.rename.r.a-failed-rename-says-so,
obj-lb-playbook.rename.t.failed-header.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-02.who-may-see-and-change-a-playbook | decisions/dec.2026-11-02.who-may-see-and-change-a-playbook.md | reads | the decision the rule was under; it says nothing about Retry or about which name the header shows | t.01 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of the seed rule; the name field it holds is not changed here | n/a: the thing's fields are not changed |
| obj-lb-playbook.rename | part-2-playbooks/obj-lb-playbook/rename.md | reads | action of the seed rule and of the header's failure line | t.01, t.02, t.04 |
| obj-lb-playbook.rename.k.deleted-link | part-2-playbooks/obj-lb-playbook/rename.md | not touched | names the seed rule | n/a: the case row is not changed here |
| obj-lb-playbook.rename.r.a-failed-rename-says-so | part-2-playbooks/obj-lb-playbook/rename.md | changes | seed: the rule this slice extends with what a failed rename does to the header and to Retry | t.02, t.03 |
| obj-lb-playbook.rename.r.rename-writes-the-name | part-2-playbooks/obj-lb-playbook/rename.md | reads | added by reader: the rule the retried rename follows, since the name it sends is the rename op's own business | t.04, t.05 |
| obj-lb-playbook.rename.t.failed-header | part-2-playbooks/obj-lb-playbook/rename.md | reads | seed: the header's own words, which stay as they are | t.01 |
| obj-lb-playbook.rename.x.the-network-drops | part-2-playbooks/obj-lb-playbook/rename.md | not touched | the example of the seed rule; its words are not changed here | n/a: the example is not changed here |
| q.obj-lb-playbook-server-keeps-todays-details | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | named by the seed rule; it is answered and its answer is not changed | n/a: the question is answered and stays as it is |
| dec.2026-11-30.retry-after-a-failed-rename-saves-the-name | decisions/dec.2026-11-30.retry-after-a-failed-rename-saves-the-name.md | not touched | added by reader: the decision this slice makes from the engineering answer, cited by the changed rule | n/a: the decision page is written from the answer, not changed by a code claim |
| proof.retry-after-a-failed-rename-saves-the-name | proofs.md | not touched | added by reader: the proof row the extended rule names, written from the book | n/a: the proof row is written from the book, not changed by a code claim |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | main | main | yes | added by reader: the header's name field, its failure line with Retry, and the save it calls |
| fe:clavia/playbooks/usePlaybookEditor.ts | main | main | yes | added by reader: the draft, its dirty flag and the save that sends the rename op |
| fe:clavia/playbooks/playbookEdits.ts | main | main | yes | added by reader: which op a save sends, the rename among them |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json | 4 | 4 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json | 12 | 12 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json | 13 | 13 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json | 10 | 10 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_79.json | 79 | 79 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json | 29 | 29 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json | 33 | 33 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json | 31 | 31 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | 17 | 17 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json | 14 | 14 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_52.json | 52 | 52 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_32.json | 32 | 32 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | 17 | 17 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae915db96b0a2559c467de3_8.json | 8 | 8 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json | 37 | 37 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af84244e9bfd92d845eafe0_8.json | 8 | 8 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: it only names a table the playbook's save writes through the data layer; this slice changes no automation and no stored row |
| fe:App.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/assistant/useChatDraft.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/data/playbooks.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/intake/IntakeListScreen.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/intake/RequestPage.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/intake/requestPaper.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/intake/whoHasIt.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/intake/wordTagPrompt.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/playbooks/PlaybookComments.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/playbooks/PlaybookView.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:clavia/playbooks/playbookModel.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/automationTypes.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/bindings.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/contracts.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/copilotCase.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/intakeActions.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/intakeRecords.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/playbookComments.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/playbooks.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/proposeEdit.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/reviewActions.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/signing.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:data/wordPlaybooks.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:documentHost/types.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:documentHost/web/read.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:review/logic/livePlaybooks.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |
| fe:review/logic/reviewClauses.ts | main | main | no | skipped: it only reads or names a playbook table; this slice changes the header's own save path |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The header's rename failure line reads "Couldn't rename this artifact. Try again." and carries a Retry button, so a failed name change is not silent. | obj-lb-playbook.rename.t.failed-header | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "toast(RENAME_FAILED, { action: { label: 'Retry'" | yes |
| t.02 | A failed rename leaves the draft holding the name that failed, so the header goes on showing the new name while the records still hold the old one. | obj-lb-playbook.rename.r.a-failed-rename-says-so | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "change((p) => void (p.name = v))" | no |
| t.03 | Retry calls saveRename again, which calls saveNow; nothing on that path marks the name as changed again, so the retry rides on whatever the failed save left in the save's dirty flag. | obj-lb-playbook.rename.r.a-failed-rename-says-so | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const failed = await saveNow()" | no |
| t.04 | A save returns at once when nothing is dirty, and a rename is sent only when the draft's name differs from the name the records hold. | obj-lb-playbook.rename.r.rename-writes-the-name | fe:clavia/playbooks/usePlaybookEditor.ts "if (!dirtyRef.current) return" | yes |
| t.05 | The rename op itself is the last one a save sends, and it carries the draft's name. | obj-lb-playbook.rename.r.rename-writes-the-name | fe:clavia/playbooks/playbookEdits.ts "return { op: 'rename', name: draft.name }" | yes |
| t.06 | A save that fails keeps the draft dirty, notes the failure and shows the automation's own words, so the next edit tries again. | obj-lb-playbook.rename.r.a-failed-rename-says-so | fe:clavia/playbooks/usePlaybookEditor.ts "dirtyRef.current = true" | yes |

t.02 and t.03 are code errors: the book now holds the rule, and the code follows it.

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no json_id_paths for these seeds; grep app/src for a stored name or an id kept beside the rename: the name is one column of the playbook row, read through the data layer | 0 |
| used-by | grep app/src for saveRename and RENAME_FAILED: PlaybookArtifact.tsx alone holds them; the rename dialog has its own words and its own call | 0 |
| history | obj-lb-playbook.rename writes no history row (its page's writes_history is empty); the failure writes nothing at all | 0 |
| timer | the editor's debounce is SAVE_AFTER_MS = 700 ms and the failure clears it; grep PlaybookArtifact.tsx for setTimeout: none on the rename path | 0 |
| shared-code | grep app/src for usePlaybookEditor: seven files use it (PlaybookArtifact.tsx, PlaybookDetailsPage.tsx, PlaybooksScreen.tsx, ThreadScreen.tsx, ProjectPage.tsx, ImportAgentPlaybook.tsx, PlaybookChatGate.tsx); this slice changes no file of it | 0 |
| copy | a playbook copy takes "<name> copy" through its own action; a rename of the original does not reach the copy | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change reads the draft's name and the name the records hold, writes the same one column
through the same rename op, and keeps no id of its own.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | obj-lb-playbook.rename.r.a-failed-rename-says-so | a failed rename keeps the stored name | the draft keeps the name that failed, so the header shows a name the records do not hold | wrong-fact |
| d.02 | t.03 | obj-lb-playbook.rename.r.a-failed-rename-says-so | the header's failure line offers Retry, which sends the rename once more and the name lands (dec.2026-11-30.retry-after-a-failed-rename-saves-the-name) | Retry calls saveNow again and marks nothing as changed, so nothing guarantees a rename op is sent | wrong-fact |

d.01 and d.02 are code errors: the book is right, its text is kept and extended, and the code follows
it.

## 7. Already true?
Answer: no
- t.02: the failed name stays on the header, so the header claims a name the records do not hold.
- t.03: Retry's own path marks nothing as changed, so the second try is not the button doing what it
  says.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: engineering decided the change on 2026-11-30
(dec.2026-11-30.retry-after-a-failed-rename-saves-the-name), and no one-way door is touched: the same
rename op is sent, the same one column is written, nothing is deleted and nobody's rights change.

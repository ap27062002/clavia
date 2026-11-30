---
slice: slice.lb-1300-a-playbook-put-away-is-refused
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1300
made_at: 2026-12-01T05:30:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a playbook put away between the pick and Run shows its inside key

The code was read on origin/main (export `6ae6c2536c50a7193c1c20dc_54.json`) and live on QA
(`LB | review.analyse_document` saved v56, deployed v55, the 30 Nov revert), and the fix is the QA export
`6ae6c2536c50a7193c1c20dc_58.json` (v54 plus the archived line).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.run-playbook.r.a-playbook-put-away-is-refused.lb-1300 | rule-differs | legal-document.run-playbook.r.a-playbook-put-away-is-refused | the not-live check refused an archived playbook with words that name its key |

Seeds given to find_touched.py: none beyond the gap row's book id.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused | decisions/dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused.md | reads | the engineering decision the change follows | t.01 |
| legal-document | part-4-requests/legal-document/00-about.md | reads | the thing; no field or state changes | n/a: nothing stored changes shape |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | reads | the action; who may, its other rules and its ripple are unchanged | t.03 |
| legal-document.run-playbook.r.a-playbook-put-away-is-refused | part-4-requests/legal-document/run-playbook.md | changes | the seed and the gap row; added through write-prd before this step (chg.2026-12-01.a-playbook-put-away-is-refused); its text is kept and the code follows it | t.01, t.02 |
| legal-document.run-playbook.x.the-playbook-is-put-away-before-run | part-4-requests/legal-document/run-playbook.md | reads | the example the run and the screen check follow | t.01, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_email, legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json | 56 | 56 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | 24 | 24 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | 38 | 38 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json | 34 | 34 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | 23 | 23 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | 27 | 27 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json | 79 | 79 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json | 34 | 34 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json | 73 | 73 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | 14 | 14 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_32.json | 32 | 32 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | 21 | 21 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | 33 | 33 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_email; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_email, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | 18 | 18 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_email; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | 17 | 17 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_email; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | 20 | 20 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_email; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | 31 | 31 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | 19 | 19 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | 19 | 19 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | 21 | 21 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | 23 | 23 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | 24 | 24 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | 4 | 4 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | 2 | 2 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | 2 | 2 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | 3 | 3 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:App.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment; nothing in it changes |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment; nothing in it changes |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment, legal_document, legal_request; nothing in it changes |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_comment; nothing in it changes |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:data/signing.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_request; nothing in it changes |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document, legal_request; nothing in it changes |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: it names the legal-document table or a run-playbook link only, and does not run the not-live check; touched.json says: names table legal_document; nothing in it changes |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json | 58 | 58 | yes | added by reader: `LB \| review.analyse_document`; the step "Refuse a playbook that is not live and published" (`n_nux0r`) is changed here |
| fe:data/callables.ts | n/a | n/a | yes | added by reader: the callable id of the review automation, used by the request pane and the Word add-in; unchanged |
| fe:data/callable.ts | n/a | n/a | yes | added by reader: failureMessage shows a stopped run's own words when they start with "Refused:" |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | added by reader: a run's failure takes its words from failureMessage |
| fe:review/session/run.ts | n/a | n/a | yes | added by reader: a refused run answers with a status and a body, so it is not a lost answer |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | added by reader: the failed state "Couldn't run the playbook" with the reason |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The not-live step refuses a playbook whose status is archived with the decided words, which name no key, and it throws before any write. | legal-document.run-playbook.r.a-playbook-put-away-is-refused | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "Refused: this playbook was put away, so it cannot run. Nothing was written." | yes |
| t.02 | Before this slice an archived playbook fell into the general not-live refusal, which joins in the playbook key; that branch still answers a draft or a playbook with no status. | legal-document.run-playbook.r.a-playbook-put-away-is-refused | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "not live. Nothing was written." | no |
| t.03 | The pane takes a failed run's words from failureMessage, which shows a stopped run's root cause only when it starts with Refused:, so the new words reach the failed state. | legal-document.run-playbook.r.the-pane-shows-words-states | fe:data/callable.ts "find((m) => m?.startsWith(REFUSED_PREFIX))" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the change stores nothing; the step reads only playbook_key, name, status and published_version; json paths of the thing: see below | 0 |
| used-by | grep app/src for the automation id 6ae6c2536c50a7193c1c20dc: data/callables.ts (the request pane and the Word add-in both call it); inputs and outputs are unchanged | 1 |
| history | the run writes no history row, before and after | 0 |
| timer | nothing runs on a timer | 0 |
| shared-code | failureMessage in data/callable.ts is shared by many screens; it is not changed | 0 |
| copy | a run copies nothing | 0 |

JSON paths named by touched.json:
- `lastEdited.userId` on legal-document: not read or written by the not-live check
- `signing.envelopeId` on legal-document: not read or written by the not-live check
- `versions[].artifactId` on legal-document: not read or written by the not-live check

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | legal-document.run-playbook | the Word add-in's Playbook tab | n/a: no stored id | the Word add-in calls the same automation, so it also shows the new words for a playbook put away; its answer shape is unchanged, so nothing breaks | legal-document.run-playbook.r.a-run-checks-the-document-as-word-does | fe:data/callables.ts "export const WORD_ADD_IN_REVIEW_DOCUMENT_AUTOMATION_ID: string = '6ae6c2536c50a7193c1c20dc'" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-document.run-playbook.r.a-playbook-put-away-is-refused | a playbook put away is refused with plain words and no key | before this slice the refusal named the playbook key | wrong-fact |

## 7. Already true?
Answer: no
- t.02: before this slice the refusal named the key.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the rule and dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused settle it; nothing stored changes shape.

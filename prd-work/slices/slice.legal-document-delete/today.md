---
slice: slice.legal-document-delete
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1020
made_at: 2026-11-24T06:30:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: a deleted document stays in the request's Documents tab until a reload

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| seed:f-2026-11-21-a-deleted | rule-differs | legal-document.delete.k.changed-while-open | After Legal Document \| Change answers ok, doDeleteDoc only marks the documents read stale (refresh, a React Query invalidate of the gated Legal Intake \| List Documents read); nothing takes the deleted document out of what the tab shows. The tab draws only the rows of that re-read, so a re-read that still returns the row (as QA saw in R-20) keeps it on screen, and a re-read that fails keeps the old rows, the deleted one included, under an error line (docsView: rows?.length gives kind list with a reason). |

Reported by a QA tester (Atlas LB-1020, QA role test R-20, 21 Nov 2026), so its source is a person.

Seeds given to find_touched.py: legal-document.delete.k.changed-while-open.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document | part-4-requests/legal-document/00-about.md | reads | thing of the seed; the delete removes its row | n/a: no field or state of the thing changes |
| legal-document.delete | part-4-requests/legal-document/delete.md | reads | action of the seed; its server half is right and stays | t.05 |
| legal-document.delete.k.changed-while-open | part-4-requests/legal-document/delete.md | changes | the seed: says the reload makes the document disappear; the code only re-reads | t.01, t.02, t.03, t.04, t.06 |
| legal-document.delete.r.nothing-brings-a-deleted-document-back | part-4-requests/legal-document/delete.md | reads | added by reader: the ask names it; it settles restore, not what the open tab shows, so nothing in it changes | n/a: about op restore, not the tab |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | n/a | 14 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/ENTITY_TYPE/legal_activity_16.json | n/a | 16 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/ENTITY_TYPE/legal_comment_11.json | n/a | 11 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | yes | the document object: holds the three JSON id paths named in section 5 |
| be:entities/ENTITY_TYPE/legal_email_10.json | n/a | 10 | no | skipped: listed-not-read: names table legal_document, legal_email, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/ENTITY_TYPE/legal_repository_document_18.json | n/a | 18 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/ENTITY_TYPE/legal_repository_import_14.json | n/a | 14 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/ENTITY_TYPE/legal_request_21.json | n/a | 21 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json | n/a | 49 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json | n/a | 24 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_34.json | n/a | 34 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_53.json | n/a | 53 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_41.json | n/a | 41 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json | n/a | 30 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json | n/a | 27 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | n/a | 24 | no | skipped: listed-not-read: names table legal_comment, legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json | n/a | 42 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | n/a | 38 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | yes | Legal Document \| Change v26: op delete deletes the comment threads, then the document row by id |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | n/a | 44 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | n/a | 37 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | n/a | 22 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | n/a | 23 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_22.json | n/a | 22 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | n/a | 18 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | n/a | 13 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | n/a | 17 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | n/a | 25 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | n/a | 19 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | n/a | 20 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json | n/a | 46 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | n/a | 17 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | n/a | 23 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | n/a | 2 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json | n/a | 23 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_19.json | n/a | 19 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_35.json | n/a | 35 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | n/a | 38 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | n/a | 21 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | n/a | 69 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | n/a | 62 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | n/a | 14 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_22.json | n/a | 22 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_24.json | 24 | 24 | yes | Legal Intake \| List Documents v24: reads legal_document rows of the request from the store, not the analytics store, removed not true |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_22.json | n/a | 22 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | n/a | 21 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_28.json | n/a | 28 | no | skipped: listed-not-read: names table legal_document, legal_email, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | n/a | 28 | no | skipped: listed-not-read: names table legal_document, legal_email, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | n/a | 18 | no | skipped: listed-not-read: names table legal_email; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | n/a | 17 | no | skipped: listed-not-read: names table legal_email; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | n/a | 20 | no | skipped: listed-not-read: names table legal_email; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_21.json | n/a | 21 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_23.json | n/a | 23 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | n/a | 31 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | n/a | 19 | no | skipped: listed-not-read: names table legal_comment; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json | n/a | 16 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | n/a | 19 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | n/a | 4 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | n/a | 5 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_23.json | n/a | 23 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | n/a | 19 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_16.json | n/a | 16 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | n/a | 13 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | n/a | 23 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | n/a | 49 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | n/a | 24 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | n/a | 6 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | n/a | 4 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | n/a | 2 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | n/a | 2 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | n/a | 3 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | n/a | 3 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | n/a | 2 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | n/a | 3 | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_43.json | n/a | 43 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json | n/a | 58 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json | n/a | 72 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | n/a | 39 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | n/a | 14 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | n/a | 15 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | n/a | 8 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | n/a | 1 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | n/a | 5 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | n/a | 0 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | n/a | 3 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_4.json | n/a | 4 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json | n/a | 2 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_2.json | n/a | 2 | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | n/a | 2 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | n/a | 4 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | n/a | 6 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_6.json | n/a | 6 | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:App.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | doDeleteDoc: awaits the delete, then refresh of four objects and a toast; the Documents tab draws docList(docs) from the documents read |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_comment; not on the delete-then-redraw path this gap is about |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: listed-not-read: names table legal_comment; not on the delete-then-redraw path this gap is about |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| fe:data/bindings.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_comment, legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| fe:data/contracts.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:data/intakeActions.ts | n/a | n/a | yes | changeDocument throws on a not-ok answer, so refresh runs only after an ok delete |
| fe:data/intakeRecords.ts | n/a | n/a | yes | useRequestDocuments: the gated Legal Intake \| List Documents read, removed NOT_EQUAL true |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_comment; not on the delete-then-redraw path this gap is about |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:data/signing.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_request; not on the delete-then-redraw path this gap is about |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document, legal_request; not on the delete-then-redraw path this gap is about |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: listed-not-read: names table legal_document; not on the delete-then-redraw path this gap is about |
| fe:clavia/intake/docsView.ts | n/a | n/a | yes | added by reader: what the Documents tab draws from the read, including a failed re-read with rows kept |
| fe:lib/data.ts | n/a | n/a | yes | added by reader: useRefresh is the refresh doDeleteDoc calls; it invalidates the reads of the named objects |
| fe:clavia/intake/remoteDocs.ts | n/a | n/a | yes | added by reader: refresh tells it the page read the documents; it only gathers editor reports, it drops no row |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Once Legal Document \| Change answers ok, doDeleteDoc calls refresh on the documents, activity, comment and request reads, then shows the success toast; a not-ok answer throws first, so no refresh runs. | legal-document.delete.k.changed-while-open | fe:clavia/intake/RequestPage.tsx "refresh(ENTITY.legalDocument, ENTITY.legalActivity, ENTITY.legalComment, ENTITY.legalRequest)" | yes |
| t.02 | refresh is a React Query invalidate: it marks the named objects' reads stale (a gated read matched by its automation id), so the mounted documents read is fetched again; it writes nothing into the cached rows. | legal-document.delete.k.changed-while-open | fe:lib/data.ts "queryClient.invalidateQueries({ predicate: (query) => readsObjects(query, objects) })" | yes |
| t.03 | The Documents tab draws docs, built only from the documents read's rows, and nothing drops the deleted id after an ok delete (no setQueryData or filter on the id in RequestPage.tsx; grep for setQueryData, deletedIds and pendingDelete finds none). So the deleted document stays on screen while the re-read runs, and for good whenever the re-read still returns its row. | legal-document.delete.k.changed-while-open | fe:clavia/intake/RequestPage.tsx "readDocuments(docRows ?? [], versionRows ?? [])" | no |
| t.04 | Only a re-read request that fails outright (network) keeps the rows already on screen, the deleted one included, under an error line; a refused read (success: false) clears them to the error box with Try again, and a not-found refusal shows the empty state. | legal-document.delete.k.changed-while-open | fe:clavia/intake/docsView.ts "rows?.length ? { kind: 'list', reason }" | no |
| t.05 | Legal Document \| Change v26 deletes the document row by its id, after the comment threads, on op delete. | legal-document.delete | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json "\"resourceName\": \"storage_by_unifyapps_delete_record_by_id\"" | yes |
| t.06 | The re-read, Legal Intake \| List Documents v24, reads the request's document rows from the store itself, not the analytics copy, and leaves out rows whose removed is true; so a re-read that sees the delete leaves the row out. Why R-20's re-read still returned it cannot be read from the code (see o.01). | legal-document.delete.k.changed-while-open | be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_24.json "\"shouldSearchInAnalyticsStore\": false" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the 3 json_paths of touched.json (all on legal_document); grep of the object file for them | 1 |
| used-by | grep READS_BY_OBJECT and readsFrom in fe:lib/data.ts: which reads refresh(legal_document) reaches | 0 |
| history | the delete's activity line ("deleted {title}"); refresh re-reads legal_activity too; no history row decides what the tab shows | 0 |
| timer | grep setInterval, focus and visibilitychange in RequestPage.tsx | 1 |
| shared-code | useRefresh and docsView: who else calls them | 1 |
| copy | grep for a second copy of the document rows (setQueryData, local state of docs) in RequestPage.tsx | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-document | user, signing envelope, editable doc | `lastEdited.userId`, `signing.envelopeId`, `versions[].artifactId` | nothing for this slice: the three ids sit on the deleted row and go with it; none of them redraws the tab | legal-document.delete | be:entities/ENTITY_TYPE/legal_document_14.json "\"envelopeId\": {" |
| h.02 | timer | request page | documents read | focus, visibilitychange and the one-minute poll in RequestPage.tsx | a later focus or tab return re-reads the documents, so the deleted row can go later without a reload; nothing bounds when | legal-document.delete.k.changed-while-open | fe:clavia/intake/RequestPage.tsx "window.addEventListener('focus', again)" |
| h.03 | shared-code | every write of the app | useRefresh | fe:lib/data.ts | a fix that drops the id inside useRefresh would change every write; the fix belongs in doDeleteDoc or the documents read | legal-document.delete.k.changed-while-open | fe:lib/data.ts "export function useRefresh() {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-document.delete.k.changed-while-open | n/a: the reload after the delete makes the deleted document simply disappear from the tab | the reload only re-reads; the tab shows whatever the re-read returns, so a re-read that still returns the row keeps it on screen | wrong-fact |
| d.02 | t.04 | legal-document.delete.k.changed-while-open | n/a: the reload makes it disappear | a re-read request that fails outright (network) keeps the old rows, the deleted one included, under an error line | wrong-fact |

## 7. Already true?
Answer: no
- The reload the book names is built (t.01, t.02, t.06), but the outcome it promises is not: the tab keeps the deleted document whenever the re-read still returns it or its request fails outright (t.03, t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Why R-20's re-read still returned the deleted row (read-after-delete lag in the store, or something else) cannot be read from the code; a live check of the List Documents answer after a delete settles it. | no | t.06 |
| o.02 | The outcome rule: once the delete answers ok, is the document gone from the tab at once, even if a re-read still returns it or its request fails outright (drop the id, and/or re-read until it is gone)? A screen behaviour, no stored data changes. | no | t.03, t.04 |

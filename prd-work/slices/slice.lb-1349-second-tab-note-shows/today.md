---
slice: slice.lb-1349-second-tab-note-shows
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-26/inventory.json
reader: build-loop LB-1349
made_at: 2026-11-29T18:20:00Z
status: draft
slice_kind: bug
---

# Today: a note posted in one tab never shows in another tab of the same request

The code was read on origin/main (9f4621e8a, the branch's merge base). The bug was seen by the
automated QA run of 2026-11-28 against QA, and the fix was decided by engineering on 2026-11-29.

## 1. The ask
> A note posted in one tab shows in a second open tab of the same request. T2 never showed the note in 60 s, and not after bring-to-front, focus and visibilitychange.

(Atlas LB-1349, QA run 2026-11-28-full, case qa.access.intake-work.second-tab-sees-note.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.the-page-reads-again-when-it-comes-back-into-view.lb-1349 | rule-differs | legal-request.r.the-page-reads-again-when-it-comes-back-into-view | the focus/visibilitychange re-read is mounted only while an envelope is pending, and only a skipped read is made on return |

Seeds given to find_touched.py: legal-comment.r.phase-1-comments-are-read-only, legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-19.the-page-re-reads-on-focus-and-each-minute | decisions/dec.2026-11-19.the-page-re-reads-on-focus-and-each-minute.md | reads | named by legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | t.04 |
| legal-comment | part-4-requests/legal-comment/00-about.md | not touched | thing of legal-comment.r.phase-1-comments-are-read-only | n/a: the comments thing is not changed here |
| legal-comment.r.phase-1-comments-are-read-only | part-4-requests/legal-comment/00-about.md | reads | seed | t.03 |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | n/a: the documents thing is not changed here |
| legal-document.f.editor-file | part-4-requests/legal-document/00-about.md | not touched | named by legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | n/a: the field is not changed here |
| legal-document.open-in-editor | part-4-requests/legal-document/open-in-editor.md | reads | action of legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | t.04 |
| legal-document.open-in-editor.k.changed-while-open | part-4-requests/legal-document/open-in-editor.md | not touched | names legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | n/a: the case row is not changed here |
| legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | part-4-requests/legal-document/open-in-editor.md | reads | seed | t.04 |
| legal-document.open-in-editor.x.words-from-word-show-without-a-reload | part-4-requests/legal-document/open-in-editor.md | not touched | named by legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | n/a: the example is not changed here |
| legal-request | part-4-requests/legal-request/00-about.md | reads | thing of legal-request.r.the-page-reads-again-when-it-comes-back-into-view | t.01 |
| legal-request.r.the-page-reads-again-when-it-comes-back-into-view | part-4-requests/legal-request/00-about.md | changes | seed | t.01, t.02 |
| q.legal-document-open-in-editor-re-read-while-open | part-4-requests/legal-document/open-in-editor.md | not touched | named by legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | n/a: the question is answered and its answer is not changed here |
| legal-request.x.a-note-posted-in-another-tab-shows | part-4-requests/legal-request/00-about.md | changes | added by reader: the new rule’s example, which the code must make true | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_43.json | 43 | 43 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | 24 | 24 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | 38 | 38 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | 23 | 23 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | 27 | 27 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | 14 | 14 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_31.json | 31 | 31 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | 21 | 21 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | 33 | 33 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | 18 | 18 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | 17 | 17 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | 20 | 20 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | 31 | 31 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | 19 | 19 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | 19 | 19 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | 21 | 21 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | 23 | 23 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | 24 | 24 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | 4 | 4 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | 2 | 2 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | 2 | 2 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | 3 | 3 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: it only names a table the request page reads through the data layer; this slice changes no automation |
| fe:App.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the page whose focus/visibilitychange re-read this slice changes |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: the request, documents and activity reads the page re-reads |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:data/signing.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: it only names a table the request page reads; this slice changes no read of it |
| fe:clavia/intake/commentWriting.ts | n/a | n/a | yes | added by reader: COMMENTS_POLL_MS, pollsComments and pollReads, the Comments tab's own minute read, tested by commentWriting.test.ts |
| fe:lib/data.ts | n/a | n/a | yes | added by reader: useRefresh, which marks the named objects' cached reads stale |
| fe:clavia/intake/readOnReturn.ts | n/a | n/a | yes | added by reader: the focus and visibilitychange listeners this slice puts the re-read on, tested by readOnReturn.dom.test.ts |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | With no envelope in draft or out, the page mounts no window-focus or visibilitychange re-read at all: the effect returns before adding either listener, so bringing the tab back to the front reads nothing. | legal-request.r.the-page-reads-again-when-it-comes-back-into-view | fe:clavia/intake/RequestPage.tsx "const timer = envelopePending ? setInterval(readEnvelopesAgain, 45_000) : undefined" | no |
| t.02 | The only reads that carry the request, its activity and its documents are the 45-second interval and the DocuSign change message, both tied to an envelope; a second tab that posted a note has no envelope, so neither runs and the note shows only after a reload. | legal-request.r.the-page-reads-again-when-it-comes-back-into-view | fe:clavia/intake/RequestPage.tsx "useMqttSubscribe(r?.id ? `legal_request_changed_${r.id}` : undefined" | no |
| t.03 | The Comments tab's own read is already made on focus and on coming back into view, once a second at most, and reads the comments alone (the documents too while one is open in Word), as the read-only comments rule says. | legal-comment.r.phase-1-comments-are-read-only | fe:clavia/intake/commentWriting.ts "export function pollsComments(s: { editingInWord: boolean; commentsTab: boolean; visible: boolean }): boolean" | yes |
| t.04 | A read made through the page's own refresh marks the named objects' cached reads stale, so one call is enough to bring the request row, its thread and its documents back. | legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | fe:lib/data.ts "queryClient.invalidateQueries({ predicate: (query) => readsObjects(query, objects) })" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists 3 JSON id paths on legal-document (lastEdited.userId, signing.envelopeId, versions[].artifactId); grep app/src for each: the page's reads return them, and this slice reads the documents again rather than changing what is read | 0 |
| used-by | grep app/src for readEnvelopesAgain: one definition and its four callers (the focus listener, the visibilitychange listener, the 45-second interval and the DocuSign change message), all inside RequestPage.tsx | 0 |
| history | the change writes no history: it re-reads rows and writes none; grep RequestPage.tsx for an activity write on this path: none | 0 |
| timer | the page's timers are the 45-second envelope read, the Comments tab's COMMENTS_POLL_MS minute and the DocuSign change delay; a re-read on focus does not touch any of them | 0 |
| shared-code | refresh (lib/data.ts) is shared by every write on the page; this slice only calls it, and changes no shared code | 0 |
| copy | a request is not copied; nothing carries these rows to a new holder | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change reads rows the page already reads and keeps no id of its own. The three JSON id
paths touched.json lists on legal-document (lastEdited.userId, signing.envelopeId and
versions[].artifactId) are read back as they are, and no row is written.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-request.r.the-page-reads-again-when-it-comes-back-into-view | on focus or coming back into view the page reads the request, its thread and its documents again at most once a second, envelope or not | with no envelope pending no focus or visibilitychange re-read is mounted, so a note posted in another tab shows only after a reload | wrong-fact |

d.01 is a code error: the book is right, its text is kept, and the code follows it.

## 7. Already true?
Answer: no
- t.01 and t.02: with no envelope pending the page mounts no focus or visibilitychange re-read, and the two reads that would carry the note are tied to envelopes (t.02), so the example's note never shows (the QA finding of 2026-11-28). t.03 and t.04 show the pieces the fix reuses.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: engineering decided the change on 2026-11-29 (dec.2026-11-29.the-request-page-reads-again-when-it-comes-back-into-view), and no one-way door is touched.

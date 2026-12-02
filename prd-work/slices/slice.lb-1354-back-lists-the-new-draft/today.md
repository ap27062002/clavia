---
slice: slice.lb-1354-back-lists-the-new-draft
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1354-reader
made_at: 2026-11-28T12:20:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: going back after Build manually does not list the new draft

## 1. The ask
> Going back after building a Playbook by hand does not list it

Atlas LB-1354, filed from the automated QA run of 2026-11-28, case
qa.access.playbooks-build.back-after-build, actor lawyer, severity Normal, Type Bug, Dev Category UI.
Reproduced on a local dev server against QA: /playbooks (Yours 124), New Playbook, Build manually,
it lands on /playbooks/playbook-bxy3xh; browser back to /playbooks still shows Yours 124 and no new
row after 7 seconds; a reload shows Yours 125.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: obj-lb-playbook.create.x.ana-builds-by-hand, obj-lb-playbook.create.r.build-manually-makes-a-blank-draft.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.create.x.ana-builds-by-hand | part-2-playbooks/obj-lb-playbook/create.md | changes | seed; its read back "the Playbooks list, read again, shows Untitled playbook under Yours as a Draft with 1 clause" is what the code misses; the book text is kept, the code follows it | t.02, t.03 |
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | part-2-playbooks/obj-lb-playbook/create.md | changes | seed; the rule the example proves; the book text is kept, the code follows it | t.01, t.02 |
| obj-lb-playbook.create | part-2-playbooks/obj-lb-playbook/create.md | reads | the action of both seeds | t.01 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing the draft is a row of | n/a: the thing page is not changed; the list read is t.04 |
| obj-lb-playbook.create.k.empty-input | part-2-playbooks/obj-lb-playbook/create.md | not touched | names the rule; empty input is not this bug | n/a: no empty input in this bug |
| obj-lb-playbook.create.t.way | part-2-playbooks/obj-lb-playbook/create.md | not touched | the menu row's words; this bug is after the create | n/a: the words are not changed |
| obj-lb-playbook.f.playbook-key | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the key the new draft opens on | t.01 |
| obj-lb-playbook.f.status | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the list shows the new row as a Draft | t.04 |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the state the new row is listed in | t.04 |
| q.obj-lb-playbook-server-keeps-todays-details | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | answered; names the rule; it says the server keeps today's small details, which this bug does not change | n/a: answered question, not changed |
| dec.2026-11-02.who-may-see-and-change-a-playbook | decisions/dec.2026-11-02.who-may-see-and-change-a-playbook.md | not touched | the rule's decision; who may create is not changed here | n/a: who may create is not changed |
| obj-lb-playbook.create.r.a-create-that-stops-half-way | part-2-playbooks/obj-lb-playbook/create.md | reads | added by reader: the half-way create that still made a row navigates the same way, with no refresh | t.06 |
| obj-lb-playbook.create.r.a-second-press-does-nothing | part-2-playbooks/obj-lb-playbook/create.md | reads | added by reader: the fix must not make a second draft | t.07 |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | reads | added by reader: the list's other create path, which refreshes the reads after its write | t.05 |
| screen.playbooks-list-screen.tab-yours | screens/part-2-playbooks.md | reads | added by reader: the Yours tab whose count and rows stay old | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it only names table OBJ_lb_playbook, legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_4.json | 4 | 4 | no | skipped: it only names table OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json | 12 | 12 | no | skipped: it only names table OBJ_lb_playbook; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json | 13 | 13 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json | 10 | 10 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/legal_repository_document_18.json | 18 | 18 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/legal_repository_import_14.json | 14 | 14 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/ENTITY_TYPE/legal_request_21.json | 21 | 21 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_79.json | 79 | 79 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json | 49 | 49 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json | 24 | 24 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_34.json | 34 | 34 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_60.json | 60 | 60 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_41.json | 41 | 41 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_30.json | 30 | 30 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json | 27 | 27 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json | 42 | 42 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json | 21 | 21 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json | 24 | 24 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_23.json | 23 | 23 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | 17 | 17 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json | 14 | 14 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it only names table OBJ_lb_playbook, legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it only names table OBJ_lb_playbook, legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | 25 | 25 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_46.json | 46 | 46 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_19.json | 19 | 19 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_35.json | 35 | 35 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | 29 | 29 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json | 45 | 45 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_22.json | 22 | 22 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_24.json | 24 | 24 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_22.json | 22 | 22 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_28.json | 28 | 28 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_21.json | 21 | 21 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json | 16 | 16 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | 17 | 17 | no | skipped: it only names table OBJ_lb_playbook; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | 19 | 19 | yes | the playbook create automation: makes the draft and its one clause, answers playbook_key; unchanged by this slice |
| be:entities/WORKFLOW_DEFINITION/6ae915db96b0a2559c467de3_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | 29 | 29 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_23.json | 23 | 23 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_43.json | 43 | 43 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json | 58 | 58 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json | 72 | 72 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af83fd420fee3154361e22d_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af8406120fee31543620db7_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af84244e9bfd92d845eafe0_8.json | 8 | 8 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af846b57286f67d88fa4015_0.json | 0 | 0 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | 10 | 10 | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_9.json | 9 | 9 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_6.json | 6 | 6 | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:App.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | the Playbooks list: its Yours tab, its reads (useAllPlaybooks, usePlaybookClauseCounts), and where it mounts New Playbook's menu |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause, legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/playbooks.ts | n/a | n/a | yes | useAllPlaybooks reads OBJ_lb_playbook through useData 'playbook-counts'; usePlaybookClauseCounts reads the clause counts; newPlaybookKey |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/signing.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it only names table legal_request; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: it only names table OBJ_lb_playbook_clause; it neither makes a playbook by hand nor reads the Playbooks list |
| fe:clavia/playbooks/NewPlaybookDialog.tsx | n/a | n/a | yes | added by reader: Build manually's handler, makeBlank, the code this slice changes |
| fe:data/playbookActions.ts | n/a | n/a | yes | added by reader: useCreatePlaybookDraft and confirmCreated, the create call makeBlank makes |
| fe:lib/data.ts | n/a | n/a | yes | added by reader: useRefresh, the cache refresh every other playbook write calls |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Build manually (makeBlank) asks `LB \| playbook.create` for a blank draft with a new key and, once the server confirms the key, opens /playbooks/<key> with the cursor in the title. | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await create({ playbookKey: newPlaybookKey() })" | yes |
| t.02 | makeBlank refreshes no cached read after the create: the file takes only `create` from the hook, never imports useRefresh, and a grep of the file for "refresh" finds nothing. So the cached Playbooks list read is not marked stale. | obj-lb-playbook.create.x.ana-builds-by-hand | fe:clavia/playbooks/NewPlaybookDialog.tsx "const { create } = useCreatePlaybookDraft()" | no |
| t.03 | useCreatePlaybookDraft only makes the call and checks the answer; it refreshes no read either. | obj-lb-playbook.create.x.ana-builds-by-hand | fe:data/playbookActions.ts "confirmCreated(await call({ playbook_key: input.playbookKey ?? '' }))" | no |
| t.04 | The Playbooks list reads every playbook through one cached read, `useData('playbook-counts')` on OBJ_lb_playbook, and the Yours tab keeps the rows the signed-in person owns, in the browser. Clause counts are a second read on the clauses. With no refresh, going back shows the cached rows: no new row, the old Yours count. | screen.playbooks-list-screen.tab-yours | fe:data/playbooks.ts "const first = useData<PlaybookRow[]>('playbook-counts', 'storage', {" | yes |
| t.05 | The list's Duplicate, after its write, refreshes the playbook, clause and version reads (useRefresh marks every cached read of those objects stale), so the copy shows at once. Import, archive, rename and the clone hook do the same. | obj-lb-playbook.lb-playbook-duplicate | fe:clavia/playbooks/PlaybooksListScreen.tsx "await refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)" · fe:lib/data.ts "queryClient.invalidateQueries({ predicate: (query) => readsObjects(query, objects) })" | yes |
| t.06 | A create that stops after the playbook row still opens that draft by its key, says the automation's words, and refreshes nothing either. | obj-lb-playbook.create.r.a-create-that-stops-half-way | fe:clavia/playbooks/NewPlaybookDialog.tsx "if (half) navigate(`/playbooks/${half}`)" | yes |
| t.07 | A second press while a create runs returns at once, so one press makes one draft. | obj-lb-playbook.create.r.a-second-press-does-nothing | fe:clavia/playbooks/NewPlaybookDialog.tsx "if (busy) return" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the inventory's json_id_paths name no path that points at a playbook made by hand | 0 |
| used-by | grep app/src for useCreatePlaybookDraft and NewPlaybookDialog: one caller, the Playbooks list's header | 0 |
| history | the action writes no history (writes_history is empty); grep NewPlaybookDialog.tsx for an activity write: none | 0 |
| timer | grep NewPlaybookDialog.tsx and playbookActions.ts for setTimeout or a timer that reads the list again: only focusTitle's setInterval, which looks for the title input | 0 |
| shared-code | useRefresh in lib/data.ts is shared by every write; this slice only calls it, and changes no shared code | 0 |
| copy | grep app/src for refresh(ENTITY.playbook: Duplicate, Import, archive and delete, rename, the clone hook and the editor all refresh after their write; Build manually is the one create path that does not | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the create writes a playbook row and a clause row, which nothing else keeps an id of.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02, t.03 | obj-lb-playbook.create.x.ana-builds-by-hand | read back: the Playbooks list, read again, shows "Untitled playbook" under Yours as a Draft with 1 clause | going back with no reload shows the cached list: no new row, the old Yours count, until a reload | wrong-fact |

d.01 is a code error: the book is right, and its text is kept. The code follows it.

## 7. Already true?
Answer: no
- t.02 and t.03: nothing refreshes the list read after Build manually, so the example's read back fails until a reload (t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The half-way create (t.06) also leaves the list stale, so the example obj-lb-playbook.create.x.the-clause-fails ("the draft, opened from the list") fails the same way. The planned fix refreshes after it too; no agreed proof row proves obj-lb-playbook.create.r.a-create-that-stops-half-way yet. | no | t.06 |

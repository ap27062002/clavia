---
slice: slice.lb-1302-playbook-tab-runs-from-the-row
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: coder-lb-1302
made_at: 2026-11-29T20:45:00Z
status: draft
slice_kind: bug
---

# Today: the Playbook tab starts a run from the playbook's row, with no step before it

The code was read on origin/main (78a4e5b4936), after the book change
`chg.2026-11-29.playbook-tab-runs-from-the-row`. No app change is asked: the pane already puts Run on
every playbook row and starts that playbook's run at once.

## 1. The ask
> The Playbook tab starts a run at once and skips the line before it

(Atlas LB-1302, a bug. Engineering's decision (Harshal Kotti, written on the ticket 2026-11-30):
"Keep Run on each row; remove the step-before-Run from
legal-document.run-playbook.r.the-pane-shows-words-states and update its proof. No code change.")

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.run-playbook.r.the-pane-shows-words-states.lb-1302 | rule-differs | legal-document.run-playbook.r.the-pane-shows-words-states | each playbook row carries its own Run, so a run starts from the row with no step before it (Atlas LB-1302) |

Seeds given to find_touched.py: legal-document.run-playbook.r.the-pane-shows-words-states.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.run-playbook.r.the-pane-shows-words-states | part-4-requests/legal-document/run-playbook.md | changes | seed; its sentence said the pane shows a step (the chosen playbook's clauses with the line and Run) before a run, which the code does not draw | t.01, t.02 |
| legal-document.run-playbook.x.before-the-first-run | part-4-requests/legal-document/run-playbook.md | changes | the rule's empty-input example carried the same step in its words | t.02 |
| legal-document.run-playbook | part-4-requests/legal-document/run-playbook.md | reads | the action whose states the rule describes; its own 1. What it does and 6. Other cases are unchanged | n/a: the action's prose is not changed by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | the thing of the seed rule; no field, link or state of it changes | n/a: the thing is not changed |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | the state the rule holds in; unchanged | n/a: the state is not changed |
| q.legal-document-run-playbook-same-as-word | part-4-requests/legal-document/run-playbook.md | reads | the answered question the rule still names; its answer (the Word add-in is the reference) stands | n/a: the question is answered and not reopened |
| dec.2026-11-10.the-word-add-in-is-the-reference | decisions/dec.2026-11-10.the-word-add-in-is-the-reference.md | reads | the decision the rule names; this change keeps it and adds dec.2026-11-29.playbook-tab-runs-from-the-row for the step | n/a: the decision is not changed |
| screen.request-doc-playbook.k.before-first-answer | screens/part-4-requests.md | not touched | a screen-case row that names the rule; its answer is about the first read, not the step | n/a: the row is not changed |
| screen.request-doc-playbook.k.loads-in-pieces | screens/part-4-requests.md | not touched | a screen-case row that names the rule (its reason quotes it); not the step | n/a: the row is not changed |
| legal-document.run-playbook.x.a-run-that-fails | part-4-requests/legal-document/run-playbook.md | not touched | the rule's other example, about a failed run; it does not name the step | n/a: the example is not changed |

Rows the reader added: none. The screens rows that said where Run sits
(screen.request-doc-playbook.run, screen.request-doc-playbook.choose-playbook) are changed by the
book change, and their words are in it.

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_43.json | 43 | 43 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | 24 | 24 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | 38 | 38 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | 23 | 23 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | 27 | 27 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | 14 | 14 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_31.json | 31 | 31 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | 21 | 21 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | 33 | 33 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | 18 | 18 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | 17 | 17 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | 20 | 20 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | 31 | 31 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | 19 | 19 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | 19 | 19 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | 21 | 21 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | 23 | 23 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | 24 | 24 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | 4 | 4 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | 2 | 2 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | 2 | 2 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | 3 | 3 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:App.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/bindings.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/contracts.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:data/signing.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: the slice changes no code and no stored data; this file holds a table or a control the seed rule's action reads, and none is changed here |
| fe:review/parts/PlaybookRow.tsx | n/a | n/a | yes | added by reader: the playbook's row and its own control (Run, View or Re-run); touched.json does not reach it for this rule |
| fe:review/parts/LibraryList.tsx | n/a | n/a | yes | added by reader: the list the Playbook tab opens with, each published playbook as a row |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | added by reader: the pane once a playbook is on show, and the one state that draws the line and its Run |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | added by reader: the press's path, from the row's Run to the run itself |
| fe:review/session/runGate.ts | n/a | n/a | yes | added by reader: what a press does while a run goes: start, show or refuse |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Each playbook row carries its own Run: pressing it chooses that playbook and starts its run at once, with no step between the list and the run. | legal-document.run-playbook.r.the-pane-shows-words-states | fe:review/parts/PlaybookRow.tsx "label: 'Run', aria: `Run ${name}`" | yes |
| t.02 | The pane draws the line "These are the playbook’s clauses. Run it to check your document against them." and its Run only for a playbook already on show with nothing scored and nothing running — reading a playbook, not a step a run goes through. | legal-document.run-playbook.r.the-pane-shows-words-states | fe:review/PlaybookReviewScreen.tsx "isNotRunYet && !session.runFailure" | no |
| t.03 | A press on a row whose playbook is already reviewed shows that playbook's run rather than starting one, and a press while another playbook's run goes is refused. | screen.request-doc-playbook.choose-playbook | fe:review/session/runGate.ts "if (going) return going.playbookId === playbookId ? 'show' : 'refuse'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's 3 json_id_paths, all on legal-document (lastEdited.userId, signing.envelopeId, versions[].artifactId); none names the rule or what it draws | 0 |
| used-by | grep prd/ for the rule id: the decision dec.2026-11-10.the-word-add-in-is-the-reference, two screen-case rows, the answers page and the proofs rows; read, none changed by the step | 0 |
| history | the rule's action writes no history row (legal-document.run-playbook.r.history), so no history row carries the step | 0 |
| timer | no timer starts this pane's run; a person presses Run | 0 |
| shared-code | the review pane is shared with the Word add-in and Google Docs hosts (fe:review/playbookReviewScreen), and the step is dropped in the book alone, so no host's code changes | 0 |
| copy | a run copies no document and the pane stores nothing new (legal-document.run-playbook.k.copy) | 0 |

### Found
None: the step the rule asked for lives in the book alone. The pane draws the line and its Run only
for a playbook already on show with nothing scored (`isNotRunYet`), so no stored field, no link, no
history row, no timer and no shared copy carries it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-document.run-playbook.r.the-pane-shows-words-states | before a run, the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run | Run sits on each playbook row and starts the run at once; the line and its Run are drawn only for a playbook on show with nothing scored | wrong-fact |

## 7. Already true?
Answer: no
- t.01: the code already starts a run from the playbook's row, and that half is kept.
- t.02 and d.01: the book asked for a step the pane does not draw, so the book row changes
  (chg.2026-11-29.playbook-tab-runs-from-the-row); no code is changed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | none: engineering decided the words (dec.2026-11-29.playbook-tab-runs-from-the-row, two-way), and no stored data, permission, message or delete is touched | no | t.01, t.02 |

---
slice: slice.lb-1983-panel-shows-clavias-change
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1983
made_at: 2026-12-02T19:20:00Z
status: draft
slice_kind: bug
skill_version: git:082da3a2b files:d57ff6c2
---

# Today: the template beside the chat keeps the old wording after Clavia edits it

The code was read on fix/lb-1587-templates-batch-2 (a36b87d65), before this slice's change.

## 1. The ask
> After Clavia finishes an edit in a template's chat (Edit with Chat), the template panel beside the chat keeps the old wording; it shows the change only on reload, window focus or the 20 s refresh. The backend clause fix is merged and live. (Atlas LB-1983, UI part)

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.open-template.k.changed-while-open | part-1-chat/canvas/open-template.md | reads | names the seed rule as what shows Clavia's change beside the chat; unchanged | t.03 |
| dec.2026-11-27.an-agent-change-saves-a-version | decisions/dec.2026-11-27.an-agent-change-saves-a-version.md | not touched | the decision the seed rule names; it does not change | n/a: not touched |
| legal-template | part-3-templates/legal-template/00-about.md | not touched | thing of the seed rule; nothing of it changes in the browser fix | n/a: not touched |
| legal-template-version.f.fields | part-3-templates/legal-template-version/00-about.md | not touched | named by the seed rule; the server saves the version (merged backend fix), nothing here writes it | n/a: not touched |
| legal-template-version.f.made-by | part-3-templates/legal-template-version/00-about.md | not touched | named by the seed rule; the server saves the version, nothing here writes it | n/a: not touched |
| legal-template-version.f.number | part-3-templates/legal-template-version/00-about.md | not touched | named by the seed rule; the server saves the version, nothing here writes it | n/a: not touched |
| legal-template-version.f.wording | part-3-templates/legal-template-version/00-about.md | not touched | named by the seed rule; the server saves the version, nothing here writes it | n/a: not touched |
| legal-template-version.r.each-clavia-change-saves-a-version | part-3-templates/legal-template-version/00-about.md | not touched | named by the seed rule; the backend clause fix already saves the version; the page only reads it | n/a: not touched |
| legal-template.edit-with-chat-land-the-change | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the action the rule sits on; its other rules do not change | t.01 |
| legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | part-3-templates/legal-template/edit-with-chat-land-the-change.md | changes | seed; the rule is decided and kept word for word; the code must follow it: the template beside the chat shows Clavia's change at once, back on the latest draft, with the changed place lit and in view; why: d.01 | t.01, t.02, t.03 |
| legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual | part-3-templates/legal-template/edit-with-chat-land-the-change.md | reads | the example the fix must meet: Confidentiality highlighted and in view when the reply lands | t.02 |
| legal-template.f.blocks | part-3-templates/legal-template/00-about.md | reads | the wording the page reads again and compares; unchanged | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json | 43 | 43 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json | 56 | 56 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json | 34 | 34 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json | 79 | 79 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json | 34 | 34 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json | 73 | 73 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json | 35 | 35 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:App.tsx | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/templates/chat/TemplateCards.tsx | n/a | n/a | yes | draws the template cards; opens a template beside the chat, never reads its wording again |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | reads the conversation's cards back; no wording read when a reply ends |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:data/copilotCase.ts | n/a | n/a | yes | reads the conversation (messages) when a reply ends; nothing tells the template beside the chat |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:data/signing.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it names the template or request tables, but nothing in it reads a template's wording again when a Clavia reply ends; the panel refresh is the template page's and the template chat's alone |
| fe:clavia/templates/page/editor/WordingEditor.tsx | n/a | n/a | yes | added by reader: the template page's wording reads: on open, on window focus, and every 20 s |
| fe:clavia/templates/chat/TemplateServerThread.tsx | n/a | n/a | yes | added by reader: the template chat; its reply end reads the conversation for cards only |
| fe:clavia/templates/api/editorDoc.ts | n/a | n/a | yes | added by reader: readWording keeps a paragraph still being typed or saved |
| fe:clavia/templates/page/PageShell.tsx | n/a | n/a | yes | added by reader: an older version on show is the page's own state; only a Publish closes it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The template page reads its draft's wording when it opens, and again only on window focus, on the tab coming back, and every 20 seconds while it is seen. Nothing reads it when a reply of Clavia's ends. | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | fe:clavia/templates/page/editor/WordingEditor.tsx "const REFRESH_EVERY_MS = 20_000" | no |
| t.02 | When a reply ends, the template chat reads the conversation again for its cards; it tells the template beside it nothing. Nothing lights or scrolls to the changed paragraph. | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | fe:clavia/templates/chat/TemplateServerThread.tsx "if (!chatId \|\| busy) return" | no |
| t.03 | An older version picked on the page stays on show until a Publish puts a new version in use; a Clavia change does not bring the page back to the latest draft. | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | fe:clavia/templates/page/PageShell.tsx "const inUseKey = `${t?.id}:${serverRead?.template?.publishedVersion ?? ''}`" | no |
| t.04 | A read of the wording keeps a paragraph that holds words typed or saving here, and its guard; only the other paragraphs take the doc's words. | legal-template.f.blocks | fe:clavia/templates/api/editorDoc.ts "const kept = same && unsaved(id, pageId)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names `templateIds[]` on legal-request; it lists templates a request may draft from and holds no wording; the page reads the draft's doc by `artifactId` | 0 |
| used-by | grep app/src for refreshWording, rereadWording and REFRESH_EVERY_MS: only WordingEditor and editorDoc | 0 |
| history | Clavia's change writes kind.legal-template-activity.clavia-saved-a-version on the server; the page's Activity tab reads it through the TEMPLATE_READS queries, read again on the same focus/timer | 0 |
| timer | the 20 s timer in WordingEditor (t.01) is the only timer; it stays | 0 |
| shared-code | the template chat and the page beside it share no state but the artifact store (which template is open) | 0 |
| copy | none: the wording is read from the doc each time, never copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | when Clavia has made a change, the template beside the chat shows it, highlighted and in view | the page shows it only on focus, on return or on the 20 s timer, with nothing lit | wrong-fact |
| d.02 | t.02 | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | the changed place is highlighted and scrolled into view | nothing is lit or scrolled to | wrong-fact |
| d.03 | t.03 | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | the template beside the chat comes back to its latest draft if an older version was on show | the older version stays on show | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02, t.03: nothing happens on the page beside the chat when a reply ends. t.04 holds, and the fix keeps it.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | How long the changed paragraph stays lit: the book gives no time; the prototype's flash runs 1.6 s (proto:src/template-chat.css "animation: tplFlash 1.6s"). Kept at the prototype's look, a two-way detail. | no | t.02 |

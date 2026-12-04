---
slice: slice.lb-1654-long-type-names
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1654-builder
made_at: 2026-12-02T18:33:02Z
status: draft
slice_kind: feature
book_change: chg.2026-12-02.lb-1654-long-type-names
skill_version: git:082da3a2b files:d57ff6c2
---

# Today: the contract types read their short labels in the Repository and Templates

## 1. The ask
> LB-1654: the Type filter uses short names. QA shows "DPA, MSA, Mutual NDA"; the design shows full names. Hitansh Chandra, PM team, 2 Dec 2026, to "should we update it to long for both repository and template, or let the type name be short": "long for both".

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: kind.legal-repository-type.mutual-nda, kind.legal-repository-type.one-way-nda, kind.legal-repository-type.msa, kind.legal-repository-type.dpa, kind.legal-repository-type.sow, legal-template.r.the-type-is-one-of-the-contract-types, legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types, legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail, legal-template.edit-with-chat-answer-other-asks.t.detail-set, screen.templates-list.filter-type, screen.repository-details.type-option.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | named by legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail; the change is to type labels only, which this row does not name | n/a: names no type label |
| dec.2026-11-12.type-is-one-of-seven-or-other | decisions/dec.2026-11-12.type-is-one-of-seven-or-other.md | not touched | named by legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types; the change is to type labels only, which this row does not name | n/a: names no type label |
| kind.legal-repository-type.dpa | part-6-vault/kinds-legal-repository-type.md | changes | its words name a type by its short label, which becomes the full name | t.01, t.03 |
| kind.legal-repository-type.msa | part-6-vault/kinds-legal-repository-type.md | changes | its words name a type by its short label, which becomes the full name | t.01, t.03 |
| kind.legal-repository-type.mutual-nda | part-6-vault/kinds-legal-repository-type.md | changes | its words name a type by its short label, which becomes the full name | t.01, t.03 |
| kind.legal-repository-type.one-way-nda | part-6-vault/kinds-legal-repository-type.md | changes | its words name a type by its short label, which becomes the full name | t.01, t.03 |
| kind.legal-repository-type.sow | part-6-vault/kinds-legal-repository-type.md | changes | its words name a type by its short label, which becomes the full name | t.02, t.04 |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | thing of legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-repository-document.f.type | part-6-vault/legal-repository-document/00-about.md | reads | the stored values stay as they are; only labels change | n/a: the stored value is unchanged |
| legal-repository-document.set-type | part-6-vault/legal-repository-document/set-type.md | not touched | action of legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-repository-document.set-type.k.empty-input | part-6-vault/legal-repository-document/set-type.md | not touched | names legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | part-6-vault/legal-repository-document/set-type.md | changes | its words name a type by its short label, which becomes the full name | t.09 |
| legal-repository-document.set-type.x.other-becomes-dpa | part-6-vault/legal-repository-document/set-type.md | changes | its words name a type by its short label, which becomes the full name | t.10 |
| legal-template | part-3-templates/legal-template/00-about.md | not touched | thing of legal-template.r.the-type-is-one-of-the-contract-types; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-template.edit-with-chat-answer-other-asks | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | not touched | action of legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | changes | its words name a type by its short label, which becomes the full name | t.11 |
| legal-template.edit-with-chat-answer-other-asks.t.detail-set | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | changes | its words name a type by its short label, which becomes the full name | t.11 |
| legal-template.edit-with-chat-answer-other-asks.t.translate-or-label | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | not touched | names legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-template.edit-with-chat-answer-other-asks.x.set-the-language-to-german | part-3-templates/legal-template/edit-with-chat-answer-other-asks.md | changes | its words name a type by its short label, which becomes the full name | t.11 |
| legal-template.f.jurisdiction | part-3-templates/legal-template/00-about.md | not touched | named by legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-template.f.language | part-3-templates/legal-template/00-about.md | not touched | named by legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-template.f.placeholder-style | part-3-templates/legal-template/00-about.md | not touched | named by legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail; the change is to type labels only, which this row does not name | n/a: names no type label |
| legal-template.f.type | part-3-templates/legal-template/00-about.md | reads | the stored values stay as they are; only labels change | t.13 |
| legal-template.r.the-type-is-one-of-the-contract-types | part-3-templates/legal-template/00-about.md | changes | its words name a type by its short label, which becomes the full name | t.07, t.08 |
| q.legal-repository-type-label-short-or-long | part-6-vault/kinds-legal-repository-type.md | not touched | named by legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types; the change is to type labels only, which this row does not name | n/a: names no type label |
| screen.repository-details.type-option | screens/part-6-vault.md | changes | its words name a type by its short label, which becomes the full name | t.09 |
| screen.templates-list.filter-type | screens/part-3-templates.md | changes | its words name a type by its short label, which becomes the full name | t.12 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: names table legal_repository_document, legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: names table legal_repository_document, legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json | 43 | 43 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json | 56 | 56 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json | 34 | 34 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json | 79 | 79 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json | 34 | 34 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json | 73 | 73 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json | 35 | 35 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json | 53 | 53 | yes | Legal Repository List: its own TYPES map gives each row a short `typeLabel` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: names table legal_repository_document, legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_45.json | 45 | 45 | yes | Legal Repository Update: a type change sets the short typeLabel and its said words from TYPES |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_41.json | 41 | 41 | no | skipped: names table legal_repository_document, legal_repository_import; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json | 39 | 39 | no | skipped: names table legal_repository_document, legal_repository_import; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: names table legal_repository_document, legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: names table legal_repository_document, legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: names table legal_repository_document, legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_26.json | 26 | 26 | no | skipped: names table legal_repository_document; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afb32195d7fcf7766854d96_0.json | 0 | 0 | no | skipped: names table legal_repository_import; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: names table legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: names table legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afbed43b9be8c4f63c68b2a_3.json | 3 | 3 | no | skipped: names table legal_repository_document; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afbed6ea59b9024aecbd079_3.json | 3 | 3 | no | skipped: names table legal_repository_document, legal_repository_import; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afbf8fa5c264a184168cca7_2.json | 2 | 2 | no | skipped: names table legal_repository_document; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afbf9235c264a184168d8be_0.json | 0 | 0 | no | skipped: names table legal_repository_document; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afc1d82344ac14b392ab115_1.json | 1 | 1 | no | skipped: names table legal_repository_document, legal_repository_import; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: names table legal_repository_document, legal_repository_import, legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b07e50b7ed5f37af2a640db_3.json | 3 | 3 | no | skipped: names table legal_repository_document; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: names table legal_request; it holds no contract-type label |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: names table legal_request; it holds no contract-type label |
| fe:App.tsx | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | yes | the request form's template list names a template's type with typeLabel |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | a grouping card's name falls back to the server's typeLabel; no label map of its own |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_request, legal_template; it holds no contract-type label |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:data/signing.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: names table legal_request; it holds no contract-type label |
| fe:clavia/data/templates.ts | n/a | n/a | yes | added by reader: the Templates label list CONTRACT_TYPES and typeLabel |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the Repository label map TYPE_LABEL; rows take the server label first |
| fe:clavia/templates/list/listRead.ts | n/a | n/a | yes | added by reader: a template row takes the server typeLabel first |
| fe:clavia/templates/list/listModel.ts | n/a | n/a | yes | added by reader: the Type filter names a value with typeLabel |
| fe:clavia/templates/page/details/DetailsTab.tsx | n/a | n/a | yes | added by reader: the Details Type list is CONTRACT_TYPES |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the details Type dropdown and its message use TYPE_LABEL |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the chips name a value by the server facet label first |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: a group header is the server group name |
| fe:data/repositoryPicker.ts | n/a | n/a | yes | added by reader: the chat Repository picker takes the server typeLabel |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | added by reader: Edit with Chat replies Type set to <label> |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Templates label list names the types by their short labels. | kind.legal-repository-type.msa | fe:clavia/data/templates.ts "{ value: 'msa', label: 'MSA' }," | no |
| t.02 | The Templates label list spells Statement of Work "SOW". | kind.legal-repository-type.sow | fe:clavia/data/templates.ts "{ value: 'sow', label: 'SOW' }," | no |
| t.03 | The Repository label map is a second list, with the short labels. | kind.legal-repository-type.mutual-nda | fe:data/repository.ts "mutual_nda: 'Mutual NDA'," | no |
| t.04 | The Repository label map spells Statement of Work "SoW". | kind.legal-repository-type.sow | fe:data/repository.ts "sow: 'SoW'," | no |
| t.05 | A Repository row shows the label the server sends before its own map. | kind.legal-repository-type.msa | fe:data/repository.ts "typeLabel: labelFrom(TYPE_LABEL, type, r.typeLabel)," | no |
| t.06 | The Repository List automation sends a short label from its own TYPES map. | kind.legal-repository-type.msa | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json "typeLabel: TYPES[str(d.documentType)] ?: 'Other'" | no |
| t.07 | A template row shows the server's typeLabel before the app's own list. | legal-template.r.the-type-is-one-of-the-contract-types | fe:clavia/templates/list/listRead.ts "typeName: r.typeLabel" | no |
| t.08 | The Details Type list offers the Templates label list as it is. | legal-template.r.the-type-is-one-of-the-contract-types | fe:clavia/templates/page/details/DetailsTab.tsx "type: CONTRACT_TYPES.map((c) => ({ value: c.value, label: c.label }))," | no |
| t.09 | The Repository details Type dropdown offers the Repository map's labels. | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | fe:clavia/repository/RepositoryDocumentPage.tsx "const TYPE_OPTIONS = REPOSITORY_TYPES.map((t) => ({ code: t, label: TYPE_LABEL[t] }))" | no |
| t.10 | The message after a type pick names the type by the Repository map's label. | legal-repository-document.set-type.x.other-becomes-dpa | fe:clavia/repository/RepositoryDocumentPage.tsx "return set('Type', TYPE_LABEL[edit.value as keyof typeof TYPE_LABEL] ?? edit.value)" | no |
| t.11 | Edit with Chat's reply names the type by the Templates list's label. | legal-template.edit-with-chat-answer-other-asks.t.detail-set | fe:clavia/templates/api/chat.ts "return { text: `Type set to ${typeLabel(ty)}.`, section: 'Type' }" | no |
| t.12 | The Templates Type filter names each value with typeLabel. | screen.templates-list.filter-type | fe:clavia/templates/list/listModel.ts "if (key === 'type') return typeLabel(value as ContractType)" | no |
| t.13 | Both parts store the same eight values. | legal-template.f.type | fe:clavia/data/templates.ts "export type ContractType = 'mutual_nda'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's one json path (legal-request templateIds[]) holds template ids, not type labels; grep of the app for stored labels | 1 |
| used-by | grep of app/src for typeLabel, TYPE_LABEL and CONTRACT_TYPES | 1 |
| history | grep of the Repository automations for a history line with a type label: Update writes its "said" words from TYPES | 1 |
| timer | no timer reads a type label | 0 |
| shared-code | the Repository automations each keep their own TYPES map | 1 |
| copy | the app keeps two label lists, one per part | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-request | legal-template | `templateIds[]` | nothing: it holds ids, and a type label is never stored | legal-template.f.type | fe:clavia/intake/requestFormTemplates.ts "typeName: type ? typeLabel(type as ContractType)" |
| h.02 | used-by | the request form | the Templates label list | n/a: read in the browser | the request form's template list shows the new full names too | legal-template.f.type | fe:clavia/intake/requestFormTemplates.ts "typeName: type ? typeLabel(type as ContractType)" |
| h.03 | history | Legal Repository Update | its answer's words | n/a: the answer, not stored | the server's own words keep the short label until its TYPES map changes; the app writes its own message | legal-repository-document.set-type.x.other-becomes-dpa | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_45.json "set('typeLabel', TYPES[val])" |
| h.04 | shared-code | every Legal Repository automation | the List row | n/a: each keeps a TYPES map | rows, facets and group names come with the short label | legal-repository-document.f.type | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json "typeLabel: TYPES[str(d.documentType)] ?: 'Other'" |
| h.05 | copy | the Templates label list | the Repository label map | n/a: two lists in the app | they already differ ("SOW" and "SoW") | kind.legal-repository-type.sow | fe:data/repository.ts "sow: 'SoW'," |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | kind.legal-repository-type.msa | the full names | the short labels | wrong-fact |
| d.02 | t.02 | kind.legal-repository-type.sow | Statement of Work | SOW | wrong-fact |
| d.03 | t.03 | kind.legal-repository-type.mutual-nda | one list, the full names | a second list, the short labels | wrong-fact |
| d.04 | t.04 | kind.legal-repository-type.sow | Statement of Work | SoW | wrong-fact |
| d.05 | t.05 | kind.legal-repository-type.msa | the label of kinds-legal-repository-type.md | the server's label first | wrong-fact |
| d.06 | t.06 | kind.legal-repository-type.msa | the label of kinds-legal-repository-type.md | the automation's short label | wrong-fact |
| d.07 | t.07 | legal-template.r.the-type-is-one-of-the-contract-types | the full names | the server's label first | wrong-fact |
| d.08 | t.08 | legal-template.r.the-type-is-one-of-the-contract-types | the full names | the short labels | wrong-fact |
| d.09 | t.09 | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | each type by its full name | the short labels | wrong-fact |
| d.10 | t.10 | legal-repository-document.set-type.x.other-becomes-dpa | "Type set to Data Processing Agreement by Meera Rao." | "Type set to DPA by ..." | wrong-fact |
| d.11 | t.11 | legal-template.edit-with-chat-answer-other-asks.t.detail-set | "Type set to Data Processing Agreement." | "Type set to DPA." | wrong-fact |
| d.12 | t.12 | screen.templates-list.filter-type | "Type: Master Services Agreement" | "Type: MSA" | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.12 show the short labels on every screen; only t.13 (the stored values) already holds.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The Repository automations keep their own short TYPES maps (t.06); the app now names a known value by its own list, so the screens read the full names, and the server's own words (an agent's text, an update's said line) wait on a backend change. | no | t.05, t.06 |
| o.02 | A long label in a narrow place (a filter chip "Type: Master Services Agreement +1", the Type column, a group header) must not break the row. | no | t.12 |

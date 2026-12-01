---
slice: slice.lb-1714-a-gone-template-refuses-a-change
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1714
made_at: 2026-12-01T09:40:00Z
status: draft
slice_kind: bug
---

# Today: a change refused for a template another tab deleted leaves the page as it was, with no word

The code was read on origin/main ef6807f9f, at the highest saved version of every file below.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends.lb-1714 | rule-differs | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | a write the server refuses because the template is already deleted leaves the page as it was: the deleted words and the way back to the list are never shown (Atlas LB-1714) |

Seeds given to find_touched.py: legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends.

Atlas LB-1714, from the automated QA run 2026-12-01-1051 (case qa.flow.template-page.a-detail-change-after-the-template-is-deleted): in tab 1, with no reload, Details to Type to DPA; 10 s later tab 1 still shows the whole template, Type reads 'MSA', no 'This template has been deleted.' and no message of any kind.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| conv.deleted-link.r.a-deleted-link-reads-as-deleted | conventions/deleted-link.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template | part-3-templates/legal-template/00-about.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template-field.add.k.deleted-link | part-3-templates/legal-template-field/add.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template-field.delete-placeholder.k.deleted-link | part-3-templates/legal-template-field/delete-placeholder.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template-field.delete.k.deleted-link | part-3-templates/legal-template-field/delete.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template-field.rename.k.deleted-link | part-3-templates/legal-template-field/rename.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template-version.open-publish-box.k.deleted-link | part-3-templates/legal-template-version/open-publish-box.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template-version.publish.k.deleted-link | part-3-templates/legal-template-version/publish.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.archive.k.deleted-link | part-3-templates/legal-template/archive.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.clone.k.deleted-link | part-3-templates/legal-template/clone.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.delete | part-3-templates/legal-template/delete.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.delete.k.changed-while-open | part-3-templates/legal-template/delete.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.delete.k.deleted-link | part-3-templates/legal-template/delete.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | part-3-templates/legal-template/delete.md | changes | seed; the book text is kept and the code follows it: a refused write re-reads the page, so the gone state the rule asks for shows; why: d.01, gap rule-differs:legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends.lb-1714 | t.01, t.02 |
| legal-template.delete.x.matt-types-in-a-deleted-template | part-3-templates/legal-template/delete.md | changes | seed; the book text is kept and the code follows it: a refused write re-reads the page, so the gone state the rule asks for shows; why: d.01, gap rule-differs:legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends.lb-1714 | t.03 |
| legal-template.delete.x.two-people-delete-one-template | part-3-templates/legal-template/delete.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.download.k.deleted-link | part-3-templates/legal-template/download.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.open-in-editor.k.deleted-link | part-3-templates/legal-template/open-in-editor.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.r.a-deleted-templates-link-says-so | part-3-templates/legal-template/00-about.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.restore-a-version.k.deleted-link | part-3-templates/legal-template/restore-a-version.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.restore.k.deleted-link | part-3-templates/legal-template/restore.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.set-detail.k.deleted-link | part-3-templates/legal-template/set-detail.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.set-placeholder-style.k.deleted-link | part-3-templates/legal-template/set-placeholder-style.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.share.k.deleted-link | part-3-templates/legal-template/share.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |
| legal-template.update.k.deleted-link | part-3-templates/legal-template/update.md | reads | from touched.json, a row the seed rule names or that names it; the book text is not changed | n/a: the book text is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | yes | added by reader: read for this slice |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | yes | added by reader: read for this slice |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json | 43 | 43 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json | 56 | 56 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json | 34 | 34 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json | 79 | 79 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json | 34 | 34 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json | 73 | 73 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json | 35 | 35 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:App.tsx | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/bindings.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/contracts.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:data/signing.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: it only names table legal_request or legal_template, or calls the shared template reads; it neither shows a template page nor words a refused write |
| fe:clavia/templates/api/_shared.ts | n/a | n/a | yes | added by reader: DELETED_WORDS, the book's words for a gone template, and the TemplateError codes |
| fe:clavia/templates/api/publish.ts | n/a | n/a | yes | added by reader: the write() one Manage or Change call takes the catch this slice changes, and set-detail is a Change call |
| fe:clavia/templates/api/list.ts | n/a | n/a | yes | added by reader: manage(), the one Manage call behind delete, clone, archive and restore |
| fe:clavia/templates/api/editor.ts | n/a | n/a | yes | added by reader: change(), the one Change call behind the wording, the name, fields and placeholders |
| fe:clavia/templates/api/editorDoc.ts | n/a | n/a | yes | added by reader: callDoc and the write helpers; a paragraph refusal carries no backend code |
| fe:clavia/templates/api/review.ts | n/a | n/a | yes | added by reader: shareTemplate and the comment calls; a thread that went carries no backend code |
| fe:clavia/templates/page/pageRead.ts | n/a | n/a | yes | added by reader: useTemplatePage, whose read decides the page's gone kind |
| fe:clavia/templates/page/PageShell.tsx | n/a | n/a | yes | added by reader: the page's gone state, the deleted words with Back to Templates |
| fe:clavia/templates/page/details/DetailsTab.tsx | n/a | n/a | yes | added by reader: the Details pick that sends Change set-detail |
| fe:data/templateCall.ts | n/a | n/a | yes | added by reader: templateRefused, the catch every Legal Template write takes |
| fe:data/templateCall.test.ts | n/a | n/a | yes | added by reader: the unit test of templateRefused |
| fe:clavia/templates/page/shell.dom.test.ts | n/a | n/a | yes | added by reader: the dom test of the page's gone state, extended by this slice |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every Legal Template write's catch now re-reads the page for a refusal the server sent because the template is already deleted (data/templateCall.ts templateRefused); the page's own read then answers not-found, so the page becomes the book's gone state. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:data/templateCall.ts "const GONE_BACKEND = ['not_found', 'deleted', 'not_available']" · fe:data/templateCall.ts "export function templateRefused(failure: unknown): void {" | yes |
| t.02 | Before this slice that catch re-read only on a conflict or a call that never answered; the server's gone codes fell through with no re-read, so the page kept showing the deleted template and said nothing. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/api/publish.ts "async function write<T>(binding: typeof LEGAL_TEMPLATE_MANAGE" · fe:data/templateCall.ts "const GONE_BACKEND = ['not_found', 'deleted', 'not_available']" | no |
| t.03 | Details' Type, Jurisdiction and Language save through Change set-detail, whose write path takes that catch, so a gone template's refusal reaches the page and it shows the deleted words with the way back. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/api/publish.ts "await write(LEGAL_TEMPLATE_CHANGE, { op: 'set-detail'" · fe:clavia/templates/page/details/DetailsTab.tsx "void setDetail(t.id, k, v, value).catch((e) => toast(isTemplateError(e) ? e.message" | yes |
| t.04 | The page already has the gone state the rule asks for: the book's deleted words with a Back to Templates button, shown for a read whose kind is gone. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/page/PageShell.tsx "title={DELETED_WORDS} actions={[{ label: 'Back to Templates', primary: true, onClick: close }]}" | yes |
| t.05 | A refusal this app made on its own (a value off the book's lists, a paragraph or a thread that went) carries no backend code, so it re-reads nothing and no page is read as deleted for one of those; a conflict and a call that never answered keep their own re-read. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:data/templateCall.test.ts "templateRefused: a refusal this app made, or one about a paragraph, re-reads nothing" · fe:data/templateCall.ts "const code = backendCodeOf(failure)" | yes |
| t.06 | The list's Manage actions (delete, clone, archive, restore) and the editor's Change call take the same catch, so every control that writes is covered by the one change. | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/api/list.ts "import { callTemplate, templateRefused, templateRemoved, templateWritten }" · fe:clavia/templates/api/editor.ts "import { backendCodeOf, callTemplate, templateRefused, templateWritten }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for this rule: `legal-request` `templateIds[]` points at `legal-template`, a request holding a deleted template's key; the refusal writes nothing, so this slice leaves the path as it is | 0 |
| used-by | grep app/src for templateRefused, backendCodeOf and templateRemoved: publish.ts, editor.ts and list.ts are the three write paths; every caller of them keeps its own words and no control is offered twice | 0 |
| history | a refused write writes no Activity line (the server refuses it), so no history row; grep of the changed files for logActivity: none | 0 |
| timer | grep the changed files for setTimeout: editorDoc's reread-after-save is the only one; a refusal starts no timer | 0 |
| shared-code | templateCall.ts's catch is shared by every Legal Template call; the change adds a re-read for the server's gone codes and leaves conflict and no-answer as they were (t.05) | 0 |
| copy | grep app/src for "This template has been deleted.": the page's gone state, the chat panels and the dialogs show it; no copy or clone carries a template row into this ending | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: a refused write is refused before anything is stored, so no link is made or left behind.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | refuse it, change nothing, and the page that sent it shall show "This template has been deleted." with the way back to the list | the write was refused and nothing changed, but the page kept showing the deleted template and said nothing: the refusal re-read nothing, so the page never learned the template was gone | wrong-fact |

d.01 is a code error: the book is right and its text is kept; the code follows it.

## 7. Already true?
Answer: part
- t.01, t.03, t.04, t.05 and t.06: the refusal is refused, nothing is written, and the page's gone state exists.
- t.02: the page never reached that state from a refusal, so the words the rule asks for were never shown; this slice wires the refused write to the page's read.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the rule is decided (dec.2026-10-27.pm-is-the-reference, status decided) and no stored data, message or permission changes; a re-read is a two-way door.

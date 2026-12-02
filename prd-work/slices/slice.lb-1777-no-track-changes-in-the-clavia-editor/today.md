---
slice: slice.lb-1777-no-track-changes-in-the-clavia-editor
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1777
made_at: 2026-12-02T07:20:00Z
status: draft
slice_kind: bug
---

# Today: the template page still draws a Track changes button in Clavia's editor

The code was read on origin/main 95b6e3c6f, at the highest saved version of every file below.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-template.update.r.no-track-changes-in-the-clavia-editor.lb-1777 | rule-differs | legal-template.update.r.no-track-changes-in-the-clavia-editor | the editor's toolbar draws a Track changes button, pressed while on, for who may change the draft in Clavia mode, and with it on a typed change waits as a suggestion instead of going into the draft (Atlas LB-1777) |
| rule-differs:screen.template-page.wording.lb-1777 | rule-differs | screen.template-page.wording | the wording's editor draws that toolbar above the sheet, where the screen row says Clavia's editor has no Track changes button (Atlas LB-1777) |

Seeds given to find_touched.py: legal-template.update.r.no-track-changes-in-the-clavia-editor, screen.template-page.wording.

Atlas LB-1777, from Vinay Khatri on 2026-12-02: the book is updated on main (PR #1193) and Clavia's editor has no Track changes; the control and the typing mode it starts are taken out, and the marks and Accept and Reject of a suggestion that came from Word stay as they are. The decision is dec.2026-12-02.no-track-changes-in-the-clavia-editor (Hitansh Chandra, 2026-12-02: "Follow the design", "Showing button is not the correct way, please update that in PRD, remove the button from there").

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-12-02.no-track-changes-in-the-clavia-editor | decisions/dec.2026-12-02.no-track-changes-in-the-clavia-editor.md | reads | from touched.json, the decision the seed rule was made by; its words are not changed | n/a: the book text is not changed |
| legal-template | part-3-templates/legal-template/00-about.md | reads | from touched.json, the thing of the seed rule; no row of it changes | n/a: no row of the thing changes |
| legal-template-suggestion.create | part-3-templates/legal-template-suggestion/create.md | reads | from touched.json, named by the seed rule; its own text is not changed | n/a: the book text is not changed |
| legal-template.c.may-change | part-3-templates/legal-template/00-about.md | reads | from touched.json, named by the seed rule; the condition's text is not changed | n/a: the book text is not changed |
| legal-template.c.wording-is-edited-in-word | part-3-templates/legal-template/00-about.md | reads | from touched.json, named by the seed rule; the condition's text is not changed | n/a: the book text is not changed |
| legal-template.f.blocks | part-3-templates/legal-template/00-about.md | reads | from touched.json, named by the seed rule; the stored wording is untouched | n/a: the book text is not changed |
| legal-template.s.draft | part-3-templates/legal-template/00-about.md | reads | from touched.json, named by the seed rule; no state changes | n/a: the book text is not changed |
| legal-template.s.published | part-3-templates/legal-template/00-about.md | reads | from touched.json, named by the seed rule; no state changes | n/a: the book text is not changed |
| legal-template.update | part-3-templates/legal-template/update.md | reads | from touched.json, the action the seed rule belongs to; its own front matter does not change | n/a: the action's own text is not changed |
| legal-template.update.r.no-track-changes-in-the-clavia-editor | part-3-templates/legal-template/update.md | changes | seed; the book text is kept and the code follows it: the toolbar button and the typing mode it starts are removed, so every change typed in Clavia mode goes into the draft; why: the book text is kept and the code follows it: the button and the typing mode it starts are removed, so every change typed in Clavia mode goes into the draft; why: t.01, t.02, gap rule-differs:legal-template.update.r.no-track-changes-in-the-clavia-editor.lb-1777 | t.01, t.02 |
| legal-template.update.x.matt-types-thirty-days | part-3-templates/legal-template/update.md | reads | from touched.json, the seed rule's example; its then already says the change goes into the draft | n/a: the book text is not changed |
| screen.template-page.wording | screens/part-3-templates.md | changes | seed; the screen row already says Clavia's editor has no Track changes button, and the code follows it; why: the screen row already says Clavia's editor has no Track changes button, and the code follows it; why: t.01, t.05, gap rule-differs:screen.template-page.wording.lb-1777 | t.01, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json | 43 | 43 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json | 56 | 56 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json | 34 | 34 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json | 79 | 79 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json | 34 | 34 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json | 73 | 73 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json | 35 | 35 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:App.tsx | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/assistant/useChatDraft.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/intake/IntakeListScreen.tsx | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/intake/RequestPage.tsx | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/intake/requestFormTemplates.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/intake/requestPaper.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/intake/whoHasIt.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/intake/wordTagPrompt.tsx | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/templates/chat/serverCards.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/automationTypes.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/bindings.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/contracts.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/copilotCase.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/intakeActions.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/intakeRecords.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/proposeEdit.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/reviewActions.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:data/signing.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:documentHost/types.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:documentHost/web/read.ts | None | None | no | skipped: an inventory hop from the template's table search; it neither draws the editor's toolbar nor keeps a suggestion |
| fe:clavia/templates/page/editor/editorUi.ts | main | main | yes | added by reader: the page state the button toggles |
| fe:clavia/templates/page/editor/editor.css | main | main | yes | added by reader: the editor toolbar's styling |
| fe:clavia/templates/page/editor/WordingEditor.tsx | main | main | yes | added by reader: the editor: the toolbar button, the typing branch it turns on, and the drawing of Word's tracked changes |
| fe:clavia/templates/page/review/SuggestionMarks.tsx | main | main | yes | added by reader: the waiting suggestion's marks with Accept and Reject |
| fe:clavia/templates/api/word.ts | main | main | yes | added by reader: a tracked change from Word kept as a waiting suggestion |
| fe:clavia/templates/api/trackedDoc.ts | main | main | yes | added by reader: the tracked-change markdown of the draft's doc |
| fe:clavia/templates/api/editorDoc.ts | main | main | yes | added by reader: the doc writes that carry a tracked change |
| fe:clavia/templates/api/editor.ts | main | main | yes | added by reader: suggestBlock, splitTracked and joinTracked, reached only with Track changes on |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Clavia's editor draws no Track changes button or toolbar above the wording: the toolbar, its icon and the button are gone, and the file's own header says Clavia's editor has no Track changes. | legal-template.update.r.no-track-changes-in-the-clavia-editor | fe:clavia/templates/page/editor/WordingEditor.tsx "Clavia's editor has no Track changes (legal-template.update.r.no-track-changes-in-the-clavia-editor)" | yes |
| t.02 | Every change typed in the wording goes straight into the draft: a paragraph's save writes the words with updateBlock, and a new placeholder with addField; no branch keeps a typed change apart as a waiting suggestion. | legal-template.update.r.no-track-changes-in-the-clavia-editor | fe:clavia/templates/page/editor/WordingEditor.tsx "else await updateBlock(t.id, index, text)" · fe:clavia/templates/page/editor/WordingEditor.tsx "if (placed?.made) await addField(t.id, { key: placed.key, name: placed.name }, { index, text })" | yes |
| t.03 | A tracked change that came from Word's own tracked changes is kept as a waiting suggestion under the author Word names, whatever the company's edit mode. | legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion | fe:clavia/templates/api/word.ts "const tracked: TemplateSuggestion[] = (fromWord.tracked ?? [])" | yes |
| t.04 | The waiting suggestion's marks, with Accept and Reject, are drawn by SuggestionMarks and settle through acceptSuggestion and rejectSuggestion, or the server's settleSuggestion; nothing of that is touched. | legal-template-suggestion.accept.r.how-a-suggestion-is-accepted | fe:clavia/templates/page/review/SuggestionMarks.tsx "settleSuggestion, suggestionsInDoc } from" · fe:clavia/templates/page/review/SuggestionMarks.tsx "settle: (to, every) => (every ? settleAllFrom(" | yes |
| t.05 | The wording still draws a tracked change the way Word shows one, its inserted words marked in the sheet's colours; the marks' drawing stays where it was. | legal-template-suggestion.r.shown-as-word-shows-tracked-changes | fe:clavia/templates/page/editor/editor.css ".mx-doc .mx-tc-ins { color: #1F6B45; text-decoration: underline; text-decoration-color: #1F6B45; }" | yes |
| t.06 | The helpers the removed typing branch used are left in place: api/editor.ts's suggestBlock, splitTracked and joinTracked and api/editorDoc.ts's writeTrackedSplit are reached from nowhere in the app now, and the book asks for no change to them. | legal-template.update.r.no-track-changes-in-the-clavia-editor | fe:clavia/templates/api/editor.ts "export async function suggestBlock(id: string, index: number, text: string, me: Typist" · fe:clavia/templates/api/editorDoc.ts "export function writeTrackedSplit(id: string, pageId: string, offset: number, me: Typist" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for the seed rows: `legal-request` `templateIds[]` points at `legal-template`; the change writes no stored field, so the path is left as it is | 0 |
| used-by | grep app/src for EditorTools, mx-doc-tools, setTracking and suggestion-create: the button is drawn once, in WordingEditor's own render, and no other file reads the tracking state | 0 |
| history | grep the changed files for logActivity: the editor writes no Activity line of its own; a suggestion from Word writes one through createSuggestion, unchanged | 0 |
| timer | grep the changed files for setTimeout: the editor's own is the 700 ms save (SAVE_AFTER_MS); no timer touches the tracking state | 0 |
| shared-code | editorUi's flushAll and savers are shared with the Fields tab, PlaceholderBox and publish.ts; the change leaves both exports in place | 0 |
| copy | grep app/src for "Track changes": the intake live editor's own control is a different screen (VITE_DOCUMENT_EDITING) and copies nothing from this editor | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the change removes a control and a typing branch, and writes nothing new.

## 6. Book and code disagree

None: every claim agrees with the book. The book row and the screen row already say what the code now does, and their text is kept.

## 7. Already true?
Answer: part
- t.03, t.04 and t.05: a suggestion that came from Word, its marks and Accept and Reject were already right and are untouched.
- t.01 and t.02: the button, the toolbar and the typing branch it started are what this slice removes; t.06's helpers are left as they are.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the rule is decided (dec.2026-12-02.no-track-changes-in-the-clavia-editor) and nothing stored, sent or permitted changes; removing a control and the branch only it reaches is a two-way door.

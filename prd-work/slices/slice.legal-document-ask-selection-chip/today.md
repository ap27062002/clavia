---
slice: slice.legal-document-ask-selection-chip
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb541-chip
made_at: 2026-11-11T01:50:00Z
status: draft
slice_kind: bug
---

# Today: the selected-text chip stays in Ask Clavia after the reader deselects

The code was read on `main` (origin/main e04b909e, 2026-11-11). Apoorva Ankit reported it on LB-541
(comment e_6af375a22a78505607d4fa1f): after she deselected, the chip stayed in the composer.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.ask-in-pane.r.the-selection-rides-as-a-chip.stays-after-deselect | rule-differs | legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | the chip stayed after a click outside the page that was not the composer (the grey margin, the pane), because any selection outside the page was read as the composer's (LB-541) |

Seeds given to find_touched.py: the gap row's legal-document.ask-in-pane.r.the-selection-rides-as-a-chip.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | part-4-requests/legal-document/ask-in-pane.md | changes | added by reader: the seed and the gap row; the rule is new in this slice | t.01, t.02, t.03 |
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | changes a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | points at legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | changes a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of a seed; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane | part-4-requests/legal-document/ask-in-pane.md | not touched | seed action; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.copy | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.deleted-link | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.empty-input | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.input-while-busy | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.outside | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.same-time | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.server-check | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.time | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.k.who-may | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.r.edits-come-as-clause-cards | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.r.the-tab-for-non-legal | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.r.where-the-chat-is-kept | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.r.who-may-ask | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.ask-in-pane.t.tab-off-today | part-4-requests/legal-document/ask-in-pane.md | not touched | row of legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | changes a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | history rule of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | keep rule of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | changes a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | ripple on a link to legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | points at legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | points at legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | points at legal-document; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |
| screen.request-doc-ask.send | screens/part-4-requests.md | not touched | control calls legal-document.ask-in-pane; the chip is drawn in the browser and changes nothing stored on the document | n/a: the fix is in the page's selection reading only |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:documentHost/web/webHost.ts | n/a | n/a | yes | added by reader: reads the page's selection for the chip (onSelection) and for Clavia's selection tool (askDocAccess) |
| fe:ask/AskScreen.tsx | n/a | n/a | yes | added by reader: turns the host's selection into the composer's chip (useWordSelection) |
| fe:ask/copilotSettings.ts | n/a | n/a | yes | added by reader: the chip's shape (wordSelectionReference); an empty selection clears it |
| fe:word/office.ts | n/a | n/a | yes | added by reader: Word's own selection watcher, which the web host does not use |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_comment, legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json | 16 | 16 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_email; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names table legal_email; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names table legal_email; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names table legal_comment; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json | 4 | 4 | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:App.tsx | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:clavia/assistant/useChatDraft.ts | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:clavia/chat/ProposedEditPanel.tsx | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:clavia/data/intake.ts | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:clavia/intake/IntakeListScreen.tsx | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:clavia/intake/LiveDocEditor.tsx | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:clavia/intake/RequestPage.tsx | None | None | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:clavia/intake/RequesterPortal.tsx | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:clavia/intake/requestPaper.ts | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:clavia/intake/reviewRound.ts | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:clavia/intake/whoHasIt.ts | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:clavia/review/noteAudience.ts | None | None | no | skipped: names table legal_comment; the chip is drawn in the browser and reads no stored field |
| fe:clavia/screens/ReviewScreen.tsx | None | None | no | skipped: names table legal_comment; the chip is drawn in the browser and reads no stored field |
| fe:data/__fixtures__/propose-edit-message.json | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:data/automationTypes.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/bindings.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/contracts.ts | None | None | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/copilotCase.ts | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/intakeActions.ts | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/intakeRecords.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/liveDoc.ts | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:data/liveSync.ts | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |
| fe:data/playbookComments.ts | None | None | no | skipped: names table legal_comment; the chip is drawn in the browser and reads no stored field |
| fe:data/proposeEdit.ts | None | None | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/reviewActions.ts | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:data/signing.ts | None | None | no | skipped: names table legal_request; the chip is drawn in the browser and reads no stored field |
| fe:documentHost/types.ts | None | None | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:documentHost/web/read.ts | None | None | no | skipped: names table legal_document, legal_request; the chip is drawn in the browser and reads no stored field |
| fe:documentHost/web/written.ts | None | None | no | skipped: names table legal_document; the chip is drawn in the browser and reads no stored field |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Words selected inside the page show as the composer's chip. | legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | fe:ask/AskScreen.tsx "useEffect(() => onSelection(setText), [onSelection])" | yes |
| t.02 | A caret inside the page clears the chip. | legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | fe:documentHost/web/webHost.ts "isCollapsed ? '' : range.toString().trim()" | yes |
| t.03 | Any selection outside the page keeps the chip, the composer's and every other place's alike, so a click on the margin or the pane leaves it. | legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | fe:documentHost/web/webHost.ts "outside the document (the chat's composer): the reader's selection there stands" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the chip is not stored by the app; it rides on the message the platform keeps. legal-document lastEdited.userId and legal-document signing.envelopeId are the document's JSON paths; the chip reads neither | 0 |
| used-by | grep for onSelection, askDocAccess and applyToSelection in app/src: AskScreen, DocAsk, and useWordActions' putWordingOnSelection, which nothing calls | 1 |
| history | the chip writes no history row | 0 |
| timer | none | 0 |
| shared-code | AskScreen is shared by the Word add-in and the request page; Word's selection comes from fe:word/office.ts, not the web host | 0 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the page's selection | Clavia's get_doc_selection tool | askDocAccess | the tool read the same kept selection, so Clavia could be handed words no longer selected; it follows the chip's rule | legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | fe:documentHost/web/webHost.ts "The last selection made in the document" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | the chip goes once nothing in the document is selected | the chip stays after a click outside the page that is not the composer | wrong-fact |

## 7. Already true?
Answer: part
- The chip shows and a caret in the page clears it (t.01, t.02); a click elsewhere outside the page left it (t.03), which is the gap row.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

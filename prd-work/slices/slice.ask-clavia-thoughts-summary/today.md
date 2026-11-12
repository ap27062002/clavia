---
slice: slice.ask-clavia-thoughts-summary
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-ask-clavia-thoughts-summary
made_at: 2026-11-12T09:50:29Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.ask-thoughts-summary
skill_version: git:none files:e3b0c442
---

# Today: Clavia's steps in the Ask Clavia tab fold under one line that says how long it thought and what it did

Read on branch chore/sdk-0.10.3 (PR #515), which moves @unifyapps/app-builder-sdk from 0.9.0 to 0.10.3. The Ask Clavia
tab (the Word pane and a request document's side pane, both src/ask/AskScreen.tsx) mounts the SDK copilot with inline
thoughts. On 0.9.0 that copilot heads Clavia's steps with a plain "Thoughts". From 0.10.x it draws the platform copilot's
run summary: "Thinking… 5s" while Clavia works, then "Thought for 59s, ran a tool" (unify-apps/www#34762). Checked on
QA (12 Nov) on /word/dev and on RQ-1555's Ask Clavia tab: the line shows, folded, with the steps under it.

## 1. The ask
> where showing thought for N secs is old addin our not showing like this why check end to end i want it same

(Sujal Aggarwal, 12 Nov 2026, with the UnifyApps Word add-in's "Thought for 45s, read a skill, ran 3 tools" beside ours.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in.header-says-thoughts | rule-differs | legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | the copilot of SDK 0.9.0 heads the steps with a plain "Thoughts", with no time and no count |

Seeds given to find_touched.py: legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through legal-document (changes a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | reached through legal-document (points at legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | reached through legal-document (changes a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (thing of a seed); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (seed action); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.copy | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.deleted-link | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.empty-input | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.input-while-busy | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.outside | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.same-time | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.server-check | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.time | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.k.who-may | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.r.clavia-answers-from-the-document | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.r.edits-come-as-clause-cards | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.r.the-selection-rides-as-a-chip | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.r.the-tab-for-non-legal | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | part-4-requests/legal-document/ask-in-pane.md | changes | the gap row's rule: the copilot must draw this line; target text kept | t.01, t.02 |
| legal-document.ask-in-pane.r.where-the-chat-is-kept | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.r.who-may-ask | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.ask-in-pane.t.tab-off-today | part-4-requests/legal-document/ask-in-pane.md | not touched | reached through legal-document (row of legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (changes a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (history rule of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (keep rule of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | reached through legal-document (changes a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | reached through legal-document (points at legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | reached through legal-document (points at legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | reached through legal-document (points at legal-document); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |
| screen.request-doc-ask.send | screens/part-4-requests.md | not touched | reached through legal-document (control calls legal-document.ask-in-pane); the change is the copilot's steps header, which reads and writes no record | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:ask/copilotSettings.ts | n/a | n/a | yes | the Ask tab's copilot settings: inline thoughts with their details, the only setting the steps header reads |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_comment, legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_email); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_email, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_email); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_email); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_email); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_comment); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:App.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change sends, stores and reads no record |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change sends, stores and reads no record |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| fe:data/bindings.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| fe:data/contracts.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change sends, stores and reads no record |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change sends, stores and reads no record |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:data/signing.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change sends, stores and reads no record |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change sends, stores and reads no record |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change sends, stores and reads no record |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Ask Clavia tab mounts the SDK copilot with inline thoughts; on SDK 0.10.3 that draws one line over Clavia's steps, "Thinking… 5s" while it works and "Thought for 59s, ran a tool" once it answers. | legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | fe:ask/copilotSettings.ts "thoughtsVariant: 'inline'," | yes |
| t.02 | The steps sit folded under that line and open when the person opens it. | legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | fe:ask/copilotSettings.ts "enableThoughtDetails: true," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's two JSON paths (`lastEdited.userId` on legal-document, `signing.envelopeId` on legal-document): neither is read or written by the steps header | 0 |
| used-by | grep for thoughtsVariant and enableThoughtDetails in app/src: only ask/copilotSettings.ts | 0 |
| history | the header writes no history row | 0 |
| timer | the live count is the SDK copilot's own clock; no timer of ours | 0 |
| shared-code | copilotSettings.ts is read by ask/AskScreen.tsx only, which both the Word pane and DocAsk mount | 0 |
| copy | grep for "Thoughts" in app/src: no copy of the header text of our own | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the SDK is 0.9.0, whose copilot draws a plain "Thoughts" header; t.01 and t.02 hold only with PR #515's 0.10.3.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

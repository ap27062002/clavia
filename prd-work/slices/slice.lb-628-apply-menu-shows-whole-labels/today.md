---
slice: slice.lb-628-apply-menu-shows-whole-labels
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-628
made_at: 2026-11-13T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.apply-menu-shows-whole-labels
skill_version: git:8615f07d files:c1d6c1a4
---

# Today: the Apply menu shows each choice whole

Read on branch fix/lb-628-apply-menu-width. Every card dropdown in the Word pane and a request document's side pane is
styled by `.word-cp-menu` in word.css: a fixed 160px, with each label cut by an ellipsis. "Apply as tracked change" is
longer than that, so it read "Apply as tracked cha…". The two Apply menus, the playbook suggestion card's (ApplyMenu) and
Ask Clavia's clause card's (ApplyPill), now carry a second class that sizes them to their longest choice.

## 1. The ask
> Make the apply box a little bigger so that text does not cutoff

(Atlas LB-628, raised by Nishtha Sharma, QA, 13 Nov 2026: "Apply as tracked change is not fully shown".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole.cut-at-160px | rule-differs | legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole | the Apply menu is a fixed 160px and cuts "Apply as tracked change" short |

Seeds given to find_touched.py: legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through legal-document (changes a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | reached through legal-document (points at legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | reached through legal-document (changes a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (thing of a seed); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (seed action); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.call-fails | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.changed-while-open | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.copy | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.deleted-link | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.empty-input | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.input-while-busy | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.outside | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.outside-value | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.part-done | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.same-time | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.server-check | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.time | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.who-may | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.a-document-added-before-editing | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.a-read-only-document-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.apply-works-on-the-version-on-show | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.history | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.only-legal-applies | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole | part-4-requests/legal-document/apply-suggestion.md | changes | the gap row's rule: the Apply menu shows each choice whole; target text kept | t.01, t.02, t.03, t.04 |
| legal-document.apply-suggestion.r.the-comment-is-a-thread | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion.t.apply-menu | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.apply-suggestion~legal-document.l.artifact | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (changes a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (history rule of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (keep rule of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | reached through legal-document (changes a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | reached through legal-document (points at legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | reached through legal-document (points at legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | reached through legal-document (points at legal-document); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| screen.request-doc-ask.card-apply | screens/part-4-requests.md | not touched | reached through legal-document (control calls legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |
| screen.request-doc-playbook.apply | screens/part-4-requests.md | not touched | reached through legal-document (control calls legal-document.apply-suggestion); the change is how wide the Apply menu is, on screen only | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/word.css | n/a | n/a | yes | .word-cp-menu is a fixed 160px and its labels cut with an ellipsis; the new .word-cp-menu.word-cp-apply-menu rule sizes the Apply menu to its longest choice |
| fe:review/parts/CardControls.tsx | n/a | n/a | yes | ApplyMenu (the playbook suggestion card) now carries word-cp-apply-menu; PositionPicker keeps word-cp-menu word-review-portal |
| fe:ask/clauseCard/ClauseCard.tsx | n/a | n/a | yes | ApplyPill (Ask Clavia's clause card) now carries word-cp-apply-menu; the strength menu keeps word-cp-menu alone |
| fe:review/parts/PositionFilter.tsx | n/a | n/a | yes | the position filter keeps word-cp-menu word-rv-filter-menu, sized in review.css, unchanged |
| fe:review/review.css | n/a | n/a | yes | .word-cp-menu.word-rv-filter-menu sizes the filter menu only; not changed |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_email, legal_request); the change stores and reads no record |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_comment, legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_document, legal_email, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_email); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:App.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| fe:data/bindings.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| fe:data/contracts.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment, legal_document, legal_request); the change stores and reads no record |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_comment); the change stores and reads no record |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:data/signing.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_request); the change stores and reads no record |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document, legal_request); the change stores and reads no record |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: reached by a table name (names table legal_document); the change stores and reads no record |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The playbook suggestion card's Apply menu carries the Apply-menu class on top of the shared menu class. | legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole | fe:review/parts/CardControls.tsx "className=\"word-cp-menu word-cp-apply-menu\" sideOffset={6}" | yes |
| t.02 | Ask Clavia's clause card's Apply menu carries the same class. | legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole | fe:ask/clauseCard/ClauseCard.tsx "className=\"word-cp-menu word-cp-apply-menu\" sideOffset={6}" | yes |
| t.03 | The Apply menu is as wide as its longest choice, so no choice is cut, and never wider than the pane less 16px. | legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole | fe:word/word.css "width: max-content;" · fe:word/word.css "max-width: calc(100vw - 16px);" | yes |
| t.04 | The Apply menu is never narrower than the 160px the card's other menus keep. | legal-document.apply-suggestion.r.the-apply-menu-shows-each-choice-whole | fe:word/word.css "min-width: 160px;" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's two JSON paths (`lastEdited.userId` on legal-document, `signing.envelopeId` on legal-document): a menu's width reads neither | 0 |
| used-by | grep for word-cp-menu in app/src: ApplyMenu and PositionPicker (CardControls), ApplyPill and the strength menu (ClauseCard), PositionFilter; only the two Apply menus gain the class | 0 |
| history | a menu's width writes no history row | 0 |
| timer | none | 0 |
| shared-code | CardControls serves the Word pane and a request document's Playbook tab; ClauseCard serves Ask Clavia in both; all change the same way, as LB-628 asks | 0 |
| copy | the position pickers and PositionFilter use word-cp-menu without the new class and keep 160px | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the Apply menu is the fixed 160px menu and cuts "Apply as tracked change"; t.01 to t.04 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

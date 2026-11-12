---
slice: slice.lb-608-card-opens-on-starting-position
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-608
made_at: 2026-11-12T16:49:58Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.card-opens-on-starting-position
skill_version: git:24bf3033 files:c680f140
---

# Today: a playbook suggestion card opens on the playbook's Starting Position

Read on branch fix/lb-608-start-position. A run's clause starts on the analysis's first wording, which for a yellow or red
clause is often a Fallback 1 or 2, so Apply with nothing picked put in a fallback. Both places that show these cards, the
Word pane's Playbook tab and a request document's Playbook tab, read the clauses through useReviewSession, which passes
every clause and every edit through withPlaybookOptions.

## 1. The ask
> check 608 and make option A works

(Sujal Aggarwal, 12 Nov 2026. Option A on Atlas LB-608: "Open every card on Starting Position. The suggested wording stays in the list.")

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position.opens-on-the-suggestion | rule-differs | legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | the card opens on the analysis's first wording, a fallback at times |

Seeds given to find_touched.py: legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through legal-document (changes a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | reached through legal-document (points at legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | reached through legal-document (changes a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (thing of a seed); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (seed action); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.call-fails | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.changed-while-open | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.copy | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.deleted-link | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.empty-input | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.input-while-busy | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.outside | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.outside-value | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.part-done | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.same-time | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.server-check | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.time | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.k.who-may | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | part-4-requests/legal-document/apply-suggestion.md | changes | the gap row's rule: the card must open on Starting Position; target text kept | t.01, t.02, t.03 |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.a-document-added-before-editing | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.a-read-only-document-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.apply-works-on-the-version-on-show | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.history | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.only-legal-applies | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.r.the-comment-is-a-thread | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion.t.apply-menu | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.apply-suggestion~legal-document.l.artifact | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through legal-document (row of legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (changes a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (history rule of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (keep rule of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | reached through legal-document (row of legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | reached through legal-document (changes a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | reached through legal-document (ripple on a link to legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | reached through legal-document (points at legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | reached through legal-document (points at legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | reached through legal-document (points at legal-document); the change is which wording a card shows first, on screen only | n/a: not touched |
| screen.request-doc-ask.card-apply | screens/part-4-requests.md | not touched | reached through legal-document (control calls legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |
| screen.request-doc-playbook.apply | screens/part-4-requests.md | not touched | reached through legal-document (control calls legal-document.apply-suggestion); the change is which wording a card shows first, on screen only | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:review/logic/playbookOptions.ts | n/a | n/a | yes | withPlaybookOptions now opens a yellow or red clause on its Starting Position, unless the person picked |
| fe:review/logic/reviewClauses.ts | n/a | n/a | yes | chooseOption marks a pick as the person's own (optionPicked) |
| fe:review/logic/reviewClauseRows.ts | n/a | n/a | yes | a run's clause starts on the analysis's first wording, as before |
| fe:review/session/useReviewSession.ts | n/a | n/a | yes | the pane's clauses and every edit go through withPlaybookOptions |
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
| t.01 | A yellow or red clause the person has not picked on opens on the option at the Starting Position, when one is on offer. | legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | fe:review/logic/playbookOptions.ts "const start = clause.options.find((option) => option.position === 'preferred')" | yes |
| t.02 | A position the person picks is marked as theirs and is kept from then on. | legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | fe:review/logic/reviewClauses.ts "{ ...clause, optionId, optionPicked: true }" | yes |
| t.03 | With no Starting Position on offer, the clause keeps the wording the analysis suggested. | legal-document.apply-suggestion.r.a-card-opens-on-the-starting-position | fe:review/logic/playbookOptions.ts "return start && start.id !== clause.optionId ? { ...clause, optionId: start.id } : clause" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's two JSON paths (`lastEdited.userId` on legal-document, `signing.envelopeId` on legal-document): the card's first pick reads neither | 0 |
| used-by | grep for withPlaybookOptions, chooseOption and optionId in app/src: useReviewSession, SuggestionCard and CardControls only | 0 |
| history | the first pick writes no history row; an Apply writes its own, unchanged | 0 |
| timer | none | 0 |
| shared-code | useReviewSession serves both the Word pane (WordPane.tsx) and a request document's Playbook tab (DocPlaybook.tsx); both change the same way, as LB-608 asks | 0 |
| copy | Ask Clavia's clause cards (ask/clauseCard) pick Strong, Moderate or Light themselves and are not these cards | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the card opens on the analysis's first wording; t.01 to t.03 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

---
slice: slice.legal-document-apply-replaces-the-clause-words
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb586
made_at: 2026-11-11T14:00:00Z
status: draft
slice_kind: bug
---

# Today: Apply replaces the clause's words, and adds no copy of the next sentence

`LB | review.analyse_document` was read on orbit UAT at v13 (deployed) and fixed at v15 (deployed 11 Nov). Naman Kumar's
diagnosis on LB-586 was confirmed in v13's code; the export in this PR is v15.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.apply-writes-into-the-live-document.duplicated-sentence | rule-differs | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | the review kept one quoted sentence as the clause's original while its suggestion rewrote the whole paragraph, so Apply inserted a second copy of the next sentence (LB-586) |

Seeds given to find_touched.py: the gap row's legal-document.apply-suggestion.r.apply-writes-into-the-live-document.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | part-4-requests/legal-document/apply-suggestion.md | changes | added by reader: the gap row's rule; its text is kept and the code must follow it | t.01, t.02, t.03, t.04 |
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | changes a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | points at legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | changes a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | thing of a seed; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | seed action; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.call-fails | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.changed-while-open | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.copy | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.deleted-link | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.empty-input | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.input-while-busy | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.outside | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.outside-value | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.part-done | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.same-time | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.server-check | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.time | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.k.who-may | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.a-document-added-before-editing | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.a-read-only-document-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.apply-works-on-the-version-on-show | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.history | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.only-legal-applies | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.r.the-comment-is-a-thread | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion.t.apply-menu | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.apply-suggestion~legal-document.l.artifact | part-4-requests/legal-document/apply-suggestion.md | not touched | row of legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | changes a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | history rule of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | keep rule of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | row of legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | changes a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | ripple on a link to legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | points at legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | points at legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | points at legal-document; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| screen.request-doc-ask.card-apply | screens/part-4-requests.md | not touched | control calls legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |
| screen.request-doc-playbook.apply | screens/part-4-requests.md | not touched | control calls legal-document.apply-suggestion; the fix is in the review's wording, not in any stored shape | n/a: the fix changes which words a clause row keeps |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json | 15 | 15 | yes | added by reader: LB \| review.analyse_document, which builds every clause row and its suggestion |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_6.json | 6 | 6 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/ENTITY_TYPE/legal_document_6.json | 6 | 6 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_8.json | 8 | 8 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_20.json | 20 | 20 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_12.json | 12 | 12 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_comment, legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_30.json | 30 | 30 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_12.json | 12 | 12 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_3.json | 3 | 3 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_5.json | 5 | 5 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_17.json | 17 | 17 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_5.json | 5 | 5 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_3.json | 3 | 3 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_6.json | 6 | 6 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_27.json | 27 | 27 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_31.json | 31 | 31 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_email; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names table legal_email; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names table legal_email; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_8.json | 8 | 8 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names table legal_comment; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names table legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: names table legal_document; the fix reads no stored field |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: names table legal_document; the fix reads no stored field |
| fe:App.tsx | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:clavia/assistant/useChatDraft.ts | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:clavia/chat/ProposedEditPanel.tsx | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:clavia/data/intake.ts | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:clavia/intake/IntakeListScreen.tsx | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:clavia/intake/LiveDocEditor.tsx | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:clavia/intake/RequestPage.tsx | None | None | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| fe:clavia/intake/RequesterPortal.tsx | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:clavia/intake/requestPaper.ts | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:clavia/intake/reviewRound.ts | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:clavia/intake/whoHasIt.ts | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:clavia/review/noteAudience.ts | None | None | no | skipped: names table legal_comment; the fix reads no stored field |
| fe:clavia/screens/ReviewScreen.tsx | None | None | no | skipped: names table legal_comment; the fix reads no stored field |
| fe:data/__fixtures__/propose-edit-message.json | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:data/automationTypes.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| fe:data/bindings.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| fe:data/contracts.ts | None | None | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| fe:data/copilotCase.ts | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:data/intakeActions.ts | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:data/intakeRecords.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; the fix reads no stored field |
| fe:data/liveDoc.ts | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:data/liveSync.ts | None | None | no | skipped: names table legal_document; the fix reads no stored field |
| fe:data/playbookComments.ts | None | None | no | skipped: names table legal_comment; the fix reads no stored field |
| fe:data/proposeEdit.ts | None | None | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| fe:data/reviewActions.ts | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:data/signing.ts | None | None | no | skipped: names table legal_request; the fix reads no stored field |
| fe:documentHost/types.ts | None | None | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| fe:documentHost/web/read.ts | None | None | no | skipped: names table legal_document, legal_request; the fix reads no stored field |
| fe:documentHost/web/written.ts | None | None | no | skipped: names table legal_document; the fix reads no stored field |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The review prompt lets a clause's own wording be one sentence or one paragraph, while its suggestion rewrites the whole passage. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "one sentence or one paragraph" | no |
| t.02 | Each clause row keeps that wording as its original, which Apply looks for in the document. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "text: ct, original: ct" | yes |
| t.03 | Since v15 a clause's wording covers the whole paragraph when its suggestion carries over a sentence of that paragraph the quote left out. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "def fitWording = { String quoted, String proposed ->" | yes |
| t.04 | Since v15 the review and drafting prompts forbid adding or repeating a contract sentence outside the quoted wording. | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "Never add or repeat a sentence of the contract that is outside clauseText" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the clause rows keep the same fields; only `original` and the redline may cover a whole paragraph. legal-document lastEdited.userId and legal-document signing.envelopeId are the document's JSON paths; the fix reads none | 0 |
| used-by | impact on the automation: three AI agents may call it as a tool (unknown: their tools are not readable here); the Word add-in and the request pane read its rows | 0 |
| history | the fix writes no history row | 0 |
| timer | none | 0 |
| shared-code | the 8 copies of the row step (2 per playbook batch) were changed alike; the Not in playbook batch is other code and was left as it was | 0 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | Apply puts the picked wording in place of the clause's words | a suggestion that rewrote the whole paragraph was paired with one quoted sentence, so Apply left the paragraph's next sentence in place and added the suggestion's copy | wrong-fact |

## 7. Already true?
Answer: part
- The book is right; v13 did otherwise (t.01), and v15 follows the rule (t.02, t.03, t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

---
slice: slice.apply-suggestion-late-comment
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-apply-suggestion-late-comment
made_at: 2026-11-12T15:41:11Z
status: draft
slice_kind: bug
skill_version: git:24bf3033 files:c680f140
---

# Today: a comment added to a card already applied lands on the clause

Read on branch fix/lb-607-comment-on-applied (PR #530). On main, Add comment on an applied card ran the apply again, which finds the clause by its old wording: after a rewrite it answered low-match, after an untracked apply no-change, and no comment was written. Reproduced on the fake Word (app/src/word/dev), and checked on /word/dev against QA on 12 Nov: Equitable Relief and Injunction applied tracked and Governing Law applied untracked, each then took its comment.

## 1. The ask
> When writing comment after applying a change, the comment does not get published. User should be able to comment even after applying the change.

(Nishtha Sharma, Atlas LB-607, 2026-11-12.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.the-comment-is-a-thread.late-comment-not-added | rule-differs | legal-document.apply-suggestion.r.the-comment-is-a-thread | on main a comment on an applied card was looked up by the old wording and, after a rewrite, never written |

Seeds given to find_touched.py: legal-document.apply-suggestion.r.the-comment-is-a-thread (and the gap row's own book id, the same rule).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through changes a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | reached through points at legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | reached through changes a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | reached through thing of a seed; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through seed action; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.call-fails | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.changed-while-open | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.copy | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.deleted-link | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.empty-input | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.input-while-busy | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.outside | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.outside-value | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.part-done | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.same-time | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.server-check | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.time | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.k.who-may | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.a-document-added-before-editing | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.a-read-only-document-is-refused | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.an-ask-card-applies-the-same-way | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.apply-works-on-the-version-on-show | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.history | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.only-legal-applies | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion.r.the-comment-is-a-thread | part-4-requests/legal-document/apply-suggestion.md | changes | the gap row's rule: a comment on an applied card must land on the new words; target text kept | t.01, t.02, t.03, t.04, t.05, t.06 |
| legal-document.apply-suggestion.t.apply-menu | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.apply-suggestion~legal-document.l.artifact | part-4-requests/legal-document/apply-suggestion.md | not touched | reached through row of legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | reached through changes a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | reached through history rule of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | reached through keep rule of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | reached through row of legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | reached through changes a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | reached through ripple on a link to legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | reached through points at legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | reached through points at legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | reached through points at legal-document; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| screen.request-doc-ask.card-apply | screens/part-4-requests.md | not touched | reached through control calls legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |
| screen.request-doc-playbook.apply | screens/part-4-requests.md | not touched | reached through control calls legal-document.apply-suggestion; a late comment is a Word comment on the applied clause, it writes no record and changes no link | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: names table legal_document, legal_email, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_comment, legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_email; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names table legal_email; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names table legal_email; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names table legal_comment; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:App.tsx | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names table legal_comment; a late comment is browser-only and reads or writes no stored record |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names table legal_comment; a late comment is browser-only and reads or writes no stored record |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names table legal_comment; a late comment is browser-only and reads or writes no stored record |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:data/signing.ts | n/a | n/a | no | skipped: names table legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; a late comment is browser-only and reads or writes no stored record |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: names table legal_document; a late comment is browser-only and reads or writes no stored record |
| fe:review/PlaybookReviewScreen.tsx | n/a | n/a | yes | added by reader: Add comment on an applied card calls commentSuggestion with isApplied true |
| fe:review/session/useWordActions.ts | n/a | n/a | yes | added by reader: commentSuggestion sends the comment as an apply in tracked+comment mode |
| fe:word/engine/apply/applyClause.ts | n/a | n/a | yes | added by reader: finds an applied clause by the applied wording first, then the usual way |
| fe:word/engine/apply/run/acceptPhase.ts | n/a | n/a | yes | added by reader: commentOnClause: only the comment, no edit, no accept |
| fe:word/engine/apply/run/runApply.ts | n/a | n/a | yes | added by reader: sends a comment-only run to commentOnClause once the clause is found |
| fe:documentHost/web/engine.ts | n/a | n/a | yes | added by reader: the web host already comments on an applied clause with no new edit |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Add comment on a card already applied calls the Word actions with the clause marked as applied. | legal-document.apply-suggestion.r.the-comment-is-a-thread | fe:review/PlaybookReviewScreen.tsx "word.commentSuggestion(id, text, true)" | yes |
| t.02 | The Word actions send that comment through the document host as an apply in tracked+comment mode. | legal-document.apply-suggestion.r.the-comment-is-a-thread | fe:review/session/useWordActions.ts "mode: 'tracked+comment'," | yes |
| t.03 | When a comment is asked for on a clause whose last apply went in, the Word engine looks for the clause by the wording the apply put in. | legal-document.apply-suggestion.r.the-comment-is-a-thread | fe:word/engine/apply/applyClause.ts "{ ...inputs, originalText: inputs.updatedText }," | yes |
| t.04 | On that clause the engine adds only the comment: no edit and no accept. | legal-document.apply-suggestion.r.the-comment-is-a-thread | fe:word/engine/apply/run/acceptPhase.ts "export async function commentOnClause(run: RunContext, located: LocatedClause)" | yes |
| t.05 | A clause not found by the applied wording goes the usual way of an apply, as before. | legal-document.apply-suggestion.r.the-comment-is-a-thread | fe:word/engine/apply/applyClause.ts "return finish(await attempt(inputs, flags));" | yes |
| t.06 | The web host already puts a comment on an applied clause on the words it wrote, with no new edit. | legal-document.apply-suggestion.r.the-comment-is-a-thread | fe:documentHost/web/engine.ts "a comment on a clause already applied writes no words" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's two JSON paths (`lastEdited.userId` on legal-document, `signing.envelopeId` on legal-document): a late comment reads neither | 0 |
| used-by | grep for commentSuggestion, applyClause and host.apply in app/src: the review card, the Word actions, the Word chat's clause card (ask/clauseCard/ClauseCard.tsx) and the web engine | 0 |
| history | a late comment writes no Activity row; the apply that came before wrote its own | 0 |
| timer | none: one Word run per click | 0 |
| shared-code | applyClause is shared with the Word chat's clause card; a card whose new wording is not in the document falls back to the usual apply, as before | 0 |
| copy | the web host's own engine (documentHost/web/engine.ts) already did this; nothing else copies it | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the comment on an applied card was looked up by the old wording and was refused after a rewrite; t.01 to t.05 hold only with PR #530 (t.06, the web host, held already).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

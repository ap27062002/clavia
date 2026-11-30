---
slice: slice.lb-1289-requester-and-stakeholder-cannot-download
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1289-reader
made_at: 2026-11-30T14:15:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: who may Download a document, and the page the requester is shown instead

The code was read on origin/main (010d8f8d2).

## 1. The ask
> LB-1289: remove actor.requester from who_may on legal-document.download, citing dec.2026-11-23.a-shared-document-posts-no-update. LB-1290: take actor.stakeholder (and actor.requester) out of who_may too. Then the requester view correctly has no Download. Book fix only; no app change.

Atlas LB-1289 and LB-1290 came from the QA run of 2026-11-28 (cases
qa.access.intake-documents.who-may-requester-download-has-no-control-r and
...-who-may-stakeholder-download-has-no-control-r). The book named the requester and the stakeholder in
Download's who_may and the page those two are shown offers no Download. Nishtha Sharma settled it on
2026-11-23 in dec.2026-11-23.a-shared-document-posts-no-update: "the requester view lists the document
and the requester cannot open it". The code already does it, so the slice holds the book fix alone.

Seeds given to find_touched.py: legal-document.download.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | added by reader: changes a link to legal-document | n/a: the row is not changed |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | added by reader: points at legal-document | n/a: the row is not changed |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | added by reader: changes a link to legal-document | n/a: the row is not changed |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-document | part-4-requests/legal-document/00-about.md | reads | the thing the action is on; its page is not changed | n/a: the row is not changed |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | added by reader: changes a link to legal-document | n/a: the row is not changed |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-document.download | part-4-requests/legal-document/download.md | changes | seed; its who_may names the requester and the stakeholder, whom no page offers the control to | t.01, t.02, t.03 |
| legal-document.download.k.call-fails | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.changed-while-open | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.copy | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.empty | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.input-while-busy | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.not-found | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.outside | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.same-time | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.time | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.k.who-may | part-4-requests/legal-document/download.md | reads | the case row points at the who-may rule, and is not itself changed | n/a: the row is not changed |
| legal-document.download.r.a-refusal-is-shown-as-it-comes | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.r.a-signed-copy-or-pdf-is-saved-as-stored | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.r.a-word-copy-made-for-the-person-who-pressed | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.r.an-edited-older-version-leaves-as-it-stands | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.r.one-copy-at-a-time | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.r.only-the-threads-of-that-version | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.r.the-copy-holds-only-threads-the-person-may-read | part-4-requests/legal-document/download.md | reads | the rule whose who-may case this widens; its own words are not changed | n/a: the row is not changed |
| legal-document.download.t.making | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download.t.nothing | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.download~legal-document.l.request | part-4-requests/legal-document/download.md | not touched | added by reader: row of legal-document.download | n/a: the row is not changed |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | added by reader: history rule of legal-document | n/a: the row is not changed |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | added by reader: keep rule of legal-document | n/a: the row is not changed |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | added by reader: row of legal-document | n/a: the row is not changed |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | added by reader: changes a link to legal-document | n/a: the row is not changed |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | added by reader: ripple on a link to legal-document | n/a: the row is not changed |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | added by reader: points at legal-document | n/a: the row is not changed |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | added by reader: points at legal-document | n/a: the row is not changed |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | added by reader: points at legal-document | n/a: the row is not changed |
| screen.request-document-artifact.download | screens/part-4-requests.md | changes | added by reader: the panel's Download, same action and the same four actors in who-sees | t.03 |
| screen.request-document-artifact.latest-edits-line | screens/part-4-requests.md | not touched | added by reader: control calls legal-document.download | n/a: the row is not changed |
| screen.request-page.download | screens/part-4-requests.md | changes | added by reader: its who-sees cell repeats the same four actors | t.03 |
| screen.request-page.version-docx-behind | screens/part-4-requests.md | changes | added by reader: drawn from the same Download the legal view makes, and its who-sees cell repeats the four actors | t.03 |
| dec.2026-11-23.a-shared-document-posts-no-update | decisions/dec.2026-11-23.a-shared-document-posts-no-update.md | reads | added by reader: the decision that says the requester view lists the document and the requester cannot open it | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_14.json | 14 | 14 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_activity_16.json | 16 | 16 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_comment_11.json | 11 | 11 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_document_14.json | 14 | 14 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_email_10.json | 10 | 10 | no | skipped: names table legal_document, legal_email, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_notification_state_2.json | 2 | 2 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_repository_document_26.json | 26 | 26 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_repository_import_22.json | 22 | 22 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/ENTITY_TYPE/legal_request_29.json | 29 | 29 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | 40 | 40 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | 26 | 26 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | 51 | 51 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json | 44 | 44 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | 24 | 24 | no | skipped: names table legal_comment, legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | 38 | 38 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | 44 | 44 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | 37 | 37 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | 22 | 22 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | 23 | 23 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | 27 | 27 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | 18 | 18 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json | 13 | 13 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | 17 | 17 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | 25 | 25 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | 19 | 19 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | 20 | 20 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | 72 | 72 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | 17 | 17 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | 23 | 23 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | 2 | 2 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | 32 | 32 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | 42 | 42 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | 38 | 38 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | 21 | 21 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | 69 | 69 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | 62 | 62 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | 14 | 14 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_32.json | 32 | 32 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | 34 | 34 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | 32 | 32 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | 21 | 21 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | 33 | 33 | no | skipped: names table legal_document, legal_email; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | 28 | 28 | no | skipped: names table legal_document, legal_email, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | 18 | 18 | no | skipped: names table legal_email; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | 17 | 17 | no | skipped: names table legal_email; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | 20 | 20 | no | skipped: names table legal_email; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | 30 | 30 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | 32 | 32 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | 31 | 31 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | 19 | 19 | no | skipped: names table legal_comment; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | 24 | 24 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | 19 | 19 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | 4 | 4 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | 5 | 5 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | 28 | 28 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | 19 | 19 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | 21 | 21 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | 13 | 13 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | 23 | 23 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | 49 | 49 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | 24 | 24 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | 1 | 1 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | 1 | 1 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | 4 | 4 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | 2 | 2 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | 2 | 2 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | 3 | 3 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | 0 | 0 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | 1 | 1 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | 1 | 1 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | 1 | 1 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | 3 | 3 | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | 62 | 62 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | 79 | 79 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | 89 | 89 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | 1 | 1 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | 0 | 0 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | 14 | 14 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af8a5b8f26c5b449bbf1d1b_15.json | 15 | 15 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | 0 | 0 | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | 1 | 1 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6afe128573a5015a610ed65c_3.json | 3 | 3 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | 62 | 62 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | 18 | 18 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | 13 | 13 | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | 2 | 2 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | 4 | 4 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b041a7b9d836a3dd1c9252b_6.json | 6 | 6 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b05b915d79b1164b4aa5b3d_21.json | 21 | 21 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | 5 | 5 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | 7 | 7 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | 6 | 6 | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:App.tsx | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/assistant/useChatDraft.ts | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/chat/ProposedEditPanel.tsx | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/data/intake.ts | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/intake/IntakeListScreen.tsx | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/intake/LiveDocEditor.tsx | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/intake/RequestPage.tsx | None | None | yes | requestView picks the view; a Non-Legal person is sent to the requester view, and the legal view's Download is never drawn for them |
| fe:clavia/intake/RequesterPortal.tsx | None | None | yes | the requester view: it lists every document with its version and date, and draws no Download |
| fe:clavia/intake/requestPaper.ts | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/intake/reviewRound.ts | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/intake/whoHasIt.ts | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/intake/wordSessions.ts | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/intake/wordTagPrompt.tsx | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/review/noteAudience.ts | None | None | no | skipped: names table legal_comment; it holds no code that decides who may Download or what the requester view draws |
| fe:clavia/screens/ReviewScreen.tsx | None | None | no | skipped: names table legal_comment; it holds no code that decides who may Download or what the requester view draws |
| fe:data/__fixtures__/propose-edit-message.json | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:data/automationTypes.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/bindings.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/contracts.ts | None | None | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/copilotCase.ts | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/intakeActions.ts | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/intakeRecords.ts | None | None | no | skipped: names table legal_comment, legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/liveDoc.ts | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:data/liveSync.ts | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |
| fe:data/playbookComments.ts | None | None | no | skipped: names table legal_comment; it holds no code that decides who may Download or what the requester view draws |
| fe:data/proposeEdit.ts | None | None | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/reviewActions.ts | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:data/signing.ts | None | None | no | skipped: names table legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:documentHost/types.ts | None | None | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:documentHost/web/read.ts | None | None | no | skipped: names table legal_document, legal_request; it holds no code that decides who may Download or what the requester view draws |
| fe:documentHost/web/written.ts | None | None | no | skipped: names table legal_document; it holds no code that decides who may Download or what the requester view draws |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The request page reads which side the signed-in person is on, and a Non-Legal person is sent to the requester view of the same request. | legal-document.download | fe:clavia/intake/RequestPage.tsx "const toRequesterView = view === 'requester' && !!requestKey" | no |
| t.02 | The requester view lists each document of the request with its newest version and date, and draws no Download control anywhere: the word Download does not appear once in its code. | legal-document.download | fe:clavia/intake/RequesterPortal.tsx "const versions = (versionRows ?? []).filter((v) => v.document === d.id)" | no |
| t.03 | Download is drawn on the legal view only, in the document pane's toolbar, and it makes the Word copy of the version on show. | screen.request-page.download | fe:clavia/intake/RequestPage.tsx "onClick={() => download(doc, ver)}" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the inventory's json_id_paths for legal-document name lastEdited.userId, signing.envelopeId and versions[].artifactId; who may Download is kept in none of them | 0 |
| used-by | grep app/src for download( and for the Word Comments write op: the request page and the document artifact panel draw it, and both sit on the legal view | 0 |
| history | a download writes no field and no history row (legal-document.download's front matter: writes_history []) | 0 |
| timer | no timer reads who may download; the sweep of the made files deletes by their marker, not by a person | 0 |
| shared-code | grep app/src for RequesterPortal: it is routed once, at /intake/:requestId/requester, and nothing else draws it | 0 |
| copy | grep app/src for the requester view's document line: "Nothing shared yet." sits only in RequesterPortal.tsx | 0 |

### Found
None: who may Download is read from the session's side in the browser and from the server's gate, and nothing stores it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-document.download | who_may names actor.lawyer, actor.legal-admin, actor.requester and actor.stakeholder | a Non-Legal person is sent to the requester view, which lists the document and draws no Download | wrong-fact |
| d.02 | t.03 | screen.request-page.download | who sees it: the same four actors | the control is drawn on the legal view only | wrong-fact |

## 7. Already true?
Answer: yes
- t.01 and t.02: the requester view already lists the document and offers no download, which is what the
  corrected book says. t.03: Download is drawn on the legal view. Nothing is built: the book drops the two
  actors, and the two QA cases stop expecting a control the book never gave them.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The rule legal-document.download.r.the-copy-holds-only-threads-the-person-may-read still says what a copy holds for a reader who is not legal; with the two actors out of who_may no such reader reaches the control. Its words are left as they are, because the ask changes who may press and not what a copy holds | no | t.01 |

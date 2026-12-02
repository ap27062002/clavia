---
slice: slice.lb-1157-gated-submit-and-route-fixes
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-build-lb-1157
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-30.lb-1157-gated-submit-and-route-fixes
---

# Today: the gated submit and Route Request before the 30 November fixes

Read on origin/main 243a842a5: the exports of Legal Intake | Create Request (gated)
(backend/entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json) and Legal Intake | Route Request
(6ae3110f56c6807dc1e6dbdf_23.json), and the Atlas tickets with Harshal Kotti's cause comments of
2026-11-28. Engineering then changed both on QA on 2026-11-30 (gated v74, deploy 45; Route v31, deploy 19).
This branch replaces the two exports with the QA ones, so the quotes below are from the new files and
name the lines that replaced the old code.

## 1. The ask
Ten Atlas tickets, all Dev Blocked until engineering decided them on 2026-11-30 (Harshal Kotti, each
ticket's comment "Engineering decision (Harshal Kotti, 30 Nov 2026)"): LB-1157, LB-1158, LB-1325 (no
Clavia line), LB-1154, LB-1155, LB-1248 (legal raiser gets no owner), LB-1140, LB-1141 (browser files in
another name), LB-1308 (count reads 0), LB-1229 (no due date with the rules off).

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-intake-settings.legal-intake-create-request.r.writes-two-lines.lb-1157 | rule-differs | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | the gated run deleted Clavia's opening line |
| rule-differs:legal-intake-settings.legal-intake-create-request.r.writes-two-lines.lb-1158 | rule-differs | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | the same |
| rule-differs:legal-intake-settings.legal-intake-create-request.r.writes-two-lines.lb-1325 | rule-differs | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | Route Request's line was recorded as the asker |
| access:legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once.lb-1154 | access | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | legal read from the old Legal team id |
| access:legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once.lb-1155 | access | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | the same, for a legal admin |
| access:legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once.lb-1248 | access | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | the same; the toast said Unassigned |
| access:legal-intake-settings.legal-intake-create-request.t.submitted-toast.lb-1248 | access | legal-intake-settings.legal-intake-create-request.t.submitted-toast | the same |
| access:legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person.lb-1140 | access | legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | the browser's submitter name and email were passed on |
| access:legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person.lb-1141 | access | legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | the same, for a requester |
| rule-differs:legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds.lb-1308 | rule-differs | legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | the count stayed 0 after the papers were added |
| rule-differs:legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days.lb-1229 | rule-differs | legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | no due date with no rule and no asked date |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| dec.2026-11-30.a-browser-files-as-the-signed-in-person | decisions/dec.2026-11-30.a-browser-files-as-the-signed-in-person.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | n/a: read for context; this slice does not change it |
| dec.2026-11-30.clavia-opens-every-thread | decisions/dec.2026-11-30.clavia-opens-every-thread.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days | decisions/dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days.md | reads | named by legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | n/a: read for context; this slice does not change it |
| dec.2026-11-30.the-count-is-the-documents-the-request-holds | decisions/dec.2026-11-30.the-count-is-the-documents-the-request-holds.md | reads | named by legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | n/a: read for context; this slice does not change it |
| legal-activity.f.at | part-4-requests/legal-activity/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| legal-activity.f.ev | part-4-requests/legal-activity/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| legal-activity.f.rule | part-4-requests/legal-activity/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| legal-activity.f.what | part-4-requests/legal-activity/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| legal-activity.f.who | part-4-requests/legal-activity/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| legal-intake-settings | part-9-settings/legal-intake-settings/00-about.md | reads | thing of legal-intake-settings.legal-intake-create-request.r.writes-two-lines; thing of legal-intake-settings.legal-intake-create-request.r.a-request-legal-rais | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | action of legal-intake-settings.legal-intake-create-request.r.writes-two-lines; action of legal-intake-settings.legal-intake-create-request.r.a-request-legal-ra | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | seed | t.04 |
| legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | seed | t.03 |
| legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | seed | t.06 |
| legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | seed | t.05 |
| legal-intake-settings.legal-intake-create-request.r.writes-two-lines | part-9-settings/legal-intake-settings/legal-intake-create-request.md | changes | seed | t.01, t.02 |
| legal-intake-settings.legal-intake-create-request.t.submitted-toast | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | seed | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.x.a-browser-names-somebody-else | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.x.a-lawyer-raises-her-own-request | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.x.a-legal-admin-files-for-a-business-person | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.x.one-paper-counts-one | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.x.rules-off-is-due-in-three-working-days | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.x.the-thread-opens-with-two-lines | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | names legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| legal-request.f.assignee | part-4-requests/legal-request/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| legal-request.f.assignee-name | part-4-requests/legal-request/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| legal-request.f.document-count | part-4-requests/legal-request/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | n/a: read for context; this slice does not change it |
| legal-request.f.due | part-4-requests/legal-request/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | n/a: read for context; this slice does not change it |
| legal-request.f.due-source | part-4-requests/legal-request/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | n/a: read for context; this slice does not change it |
| legal-request.f.submitter | part-4-requests/legal-request/00-about.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once; named by legal-intake-settings.legal-intake-create-reques | n/a: read for context; this slice does not change it |
| proof.legal-intake-a-browser-naming-somebody-else-files-as-the-signed-in-person | proofs.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | n/a: read for context; this slice does not change it |
| proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it | proofs.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it | proofs.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| proof.legal-intake-a-non-legal-admin-raises-a-request-and-it-is-routed | proofs.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| proof.legal-intake-no-rule-fits-so-everything-else-leaves-it-new-and-unassigned | proofs.md | reads | named by legal-intake-settings.legal-intake-create-request.r.writes-two-lines | n/a: read for context; this slice does not change it |
| proof.legal-intake-the-count-is-the-papers-the-request-holds | proofs.md | reads | named by legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | n/a: read for context; this slice does not change it |
| proof.legal-intake-with-no-rule-that-fits-a-request-is-due-in-three-working-days | proofs.md | reads | named by legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | n/a: read for context; this slice does not change it |
| q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| q.legal-intake-settings-create-request-legal-raises-its-own | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | named by legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | n/a: read for context; this slice does not change it |
| legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing | part-9-settings/legal-intake-settings/legal-intake-create-request.md | reads | added by reader: the build now writes a Clavia line this PM rule does not allow | t.07 |


## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_intake_settings_31.json | n/a | 31 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | yes | Create Request: writes the request and both opening lines; unchanged |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json | n/a | 40 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_26.json | n/a | 26 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_51.json | n/a | 51 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 51); names table legal_) |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | n/a | 128 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | n/a | 60 | no | skipped: not changed by this slice (writes legal_request, which a seed or called automation reads (inventory version 60); names table legal_intake_settings;) |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | n/a | 50 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 50); names table legal_) |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_43.json | n/a | 43 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 43); names table legal_) |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json | n/a | 24 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 24); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | n/a | 49 | no | skipped: not changed by this slice (starts legal-intake-settings.legal-intake-create-request; names table legal_intake_settings; names automation 6adca356a9) |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json | n/a | 38 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 38); names table legal) |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_26.json | n/a | 26 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 26); na) |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_44.json | n/a | 44 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json | n/a | 37 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 37); na) |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json | n/a | 22 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 22)) |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_14.json | n/a | 14 | no | skipped: not changed by this slice (writes legal_intake_settings, which a seed or called automation reads (inventory version 14); names table legal_intake_s) |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json | n/a | 23 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json | n/a | 27 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 27); names table legal) |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json | n/a | 18 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 18)) |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json | n/a | 21 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_24.json | n/a | 24 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_23.json | n/a | 23 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_17.json | n/a | 17 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json | n/a | 17 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 17); names table legal_) |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json | n/a | 25 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 25); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json | n/a | 19 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 19); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json | n/a | 20 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 20); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json | n/a | 25 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae1ad46c683b83e43c3378f_6.json | n/a | 6 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json | n/a | 74 | no | skipped: not changed by this slice (starts legal-intake-settings.legal-intake-create-request; called by Legal Intake / Create Request (inventory version 72)) |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json | 74 | 74 | yes | the gated submit: gate, create, route, papers, count; changed on QA to v74 |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_17.json | n/a | 17 | no | skipped: not changed by this slice (writes legal_request, which a seed or called automation reads (inventory version 17); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_23.json | n/a | 31 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 23)) |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json | 31 | 31 | yes | Route Request: owner, due date, handling, the assign line; changed on QA to v31 |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 0); nam) |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json | n/a | 2 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 2)) |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_32.json | n/a | 32 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 32); na) |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | n/a | 29 | no | skipped: not changed by this slice (called by Legal Intake / Create Request (inventory version 29); names table legal_intake_settings; names automation 6ae4) |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_42.json | n/a | 42 | no | skipped: not changed by this slice (writes legal_request, which a seed or called automation reads (inventory version 42); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_38.json | n/a | 38 | no | skipped: not changed by this slice (names table legal_intake_settings; names automation 6af6f0e9f3a78544d06d173a) |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_21.json | n/a | 21 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json | n/a | 69 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 69); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_62.json | n/a | 62 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 62); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_14.json | n/a | 14 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_8.json | n/a | 8 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_29.json | n/a | 29 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_52.json | n/a | 52 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_31.json | n/a | 31 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_34.json | n/a | 34 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json | n/a | 32 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_21.json | n/a | 21 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_33.json | n/a | 33 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 33); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_28.json | n/a | 28 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 28); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_18.json | n/a | 18 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 18); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_17.json | n/a | 17 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_20.json | n/a | 20 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_30.json | n/a | 30 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_32.json | n/a | 32 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_31.json | n/a | 31 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 31)) |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json | n/a | 19 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_24.json | n/a | 24 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_17.json | n/a | 17 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json | n/a | 19 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae915db96b0a2559c467de3_8.json | n/a | 8 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json | n/a | 29 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json | n/a | 19 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 19); names table legal) |
| be:entities/WORKFLOW_DEFINITION/6aeb715fa3092015b2aa493a_4.json | n/a | 4 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 4); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_5.json | n/a | 5 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json | n/a | 28 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_19.json | n/a | 19 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 19); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json | n/a | 21 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_13.json | n/a | 13 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json | n/a | 23 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 23); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_49.json | n/a | 49 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 49); na) |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_24.json | n/a | 24 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 24); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4cafff8b9735b89995537_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 0)) |
| be:entities/WORKFLOW_DEFINITION/6af4cb72b9a14c13dd4fe8cd_1.json | n/a | 1 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4cb7bb9a14c13dd4fea65_1.json | n/a | 1 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 1); nam) |
| be:entities/WORKFLOW_DEFINITION/6af4cb80b9a14c13dd4ff2f8_6.json | n/a | 6 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 6); nam) |
| be:entities/WORKFLOW_DEFINITION/6af4cb85b9a14c13dd4ff411_1.json | n/a | 1 | no | skipped: not changed by this slice (starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, ) |
| be:entities/WORKFLOW_DEFINITION/6af4cb8c791dfa57d5bee974_4.json | n/a | 4 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4cb94b9a14c13dd4ff9e5_2.json | n/a | 2 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4cbaab9a14c13dd5003fc_2.json | n/a | 2 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 2); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4cbb1b9a14c13dd500680_3.json | n/a | 3 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 3); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4cc4eb9a14c13dd504e60_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 0)) |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | n/a | 3 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 3); nam) |
| be:entities/WORKFLOW_DEFINITION/6af4cc9f791dfa57d5bf9bf7_1.json | n/a | 1 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 1); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4ccacb9a14c13dd509086_2.json | n/a | 2 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 2); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4ccbd791dfa57d5bfae9a_1.json | n/a | 1 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 1)) |
| be:entities/WORKFLOW_DEFINITION/6af4ccc2b9a14c13dd509f6c_1.json | n/a | 1 | no | skipped: not changed by this slice (writes legal_document, which a seed or called automation reads (inventory version 1); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af4ccd3b9a14c13dd50b281_3.json | n/a | 3 | no | skipped: not changed by this slice (writes legal_activity, legal_document, which a seed or called automation reads (inventory version 3); names table legal_) |
| be:entities/WORKFLOW_DEFINITION/6af6980a256c981bec39a757_1.json | n/a | 1 | no | skipped: not changed by this slice (writes legal_activity, legal_document, legal_request, which a seed or called automation reads (inventory version 1); nam) |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json | n/a | 53 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_62.json | n/a | 62 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_45.json | n/a | 45 | no | skipped: not changed by this slice (writes legal_repository_document, which a seed or called automation reads (inventory version 45); names table legal_inta) |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_41.json | n/a | 41 | no | skipped: not changed by this slice (writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 41) |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json | n/a | 39 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_79.json | n/a | 79 | no | skipped: not changed by this slice (called by Legal Intake / Create Request (inventory version 79); names table legal_intake_settings; names automation 6adc) |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json | n/a | 89 | no | skipped: not changed by this slice (writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 89) |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | n/a | 39 | no | skipped: not changed by this slice (writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 39) |
| be:entities/WORKFLOW_DEFINITION/6af86e7c7740815173e5e2c7_0.json | n/a | 0 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af86e8c7740815173e5e6da_0.json | n/a | 0 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af86eea7740815173e602c0_1.json | n/a | 1 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 1); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af873796201ab116dd82039_6.json | n/a | 6 | no | skipped: not changed by this slice (names automation 6ae307518ca2527ac1dab5bb, 6af6f0e9f3a78544d06d173a) |
| be:entities/WORKFLOW_DEFINITION/6af87f46f26c5b449bb1e845_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af8805cf26c5b449bb23f13_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 0)) |
| be:entities/WORKFLOW_DEFINITION/6af8a59ef26c5b449bbf156e_14.json | n/a | 14 | no | skipped: not changed by this slice (writes legal_request, which a seed or called automation reads (inventory version 14); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af8d0daefdf627c6509a730_5.json | n/a | 5 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af991e04f492f67cf96b53c_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_26.json | n/a | 26 | no | skipped: not changed by this slice (writes legal_repository_document, which a seed or called automation reads (inventory version 26); names table legal_inta) |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_6.json | n/a | 6 | no | skipped: not changed by this slice (writes legal_intake_settings, which a seed or called automation reads (inventory version 6); names table legal_intake_se) |
| be:entities/WORKFLOW_DEFINITION/6afae96a805f3f5004372076_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afb01241a8e6965e9e8573d_6.json | n/a | 6 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afb2fd3055fd40d8fa453e8_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 0); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afb30065d7fcf776683ccb1_3.json | n/a | 3 | no | skipped: not changed by this slice (names automation 6ae307518ca2527ac1dab5bb, 6ae4fdc7b8d22b2196987ba9, 6af6f0e9f3a78544d06d173a) |
| be:entities/WORKFLOW_DEFINITION/6afb32195d7fcf7766854d96_0.json | n/a | 0 | no | skipped: not changed by this slice (names table legal_intake_settings; names automation 6adca356a9322f77ca4a336b, 6af6f0e9f3a78544d06d173a) |
| be:entities/WORKFLOW_DEFINITION/6afb41035d7fcf7766b33e57_1.json | n/a | 1 | no | skipped: not changed by this slice (starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, ) |
| be:entities/WORKFLOW_DEFINITION/6afb410b5d7fcf7766b33ff9_0.json | n/a | 0 | no | skipped: not changed by this slice (starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, ) |
| be:entities/WORKFLOW_DEFINITION/6afb41105d7fcf7766b34258_1.json | n/a | 1 | no | skipped: not changed by this slice (starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, ) |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | n/a | 8 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afb4571b752bd0ad1d4a927_1.json | n/a | 1 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | n/a | 1 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afbed43b9be8c4f63c68b2a_3.json | n/a | 3 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afbed6ea59b9024aecbd079_3.json | n/a | 3 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6afbf8fa5c264a184168cca7_2.json | n/a | 2 | no | skipped: not changed by this slice (writes legal_repository_document, which a seed or called automation reads (inventory version 2); names table legal_intak) |
| be:entities/WORKFLOW_DEFINITION/6afbf9235c264a184168d8be_0.json | n/a | 0 | no | skipped: not changed by this slice (writes legal_repository_document, which a seed or called automation reads (inventory version 0); names table legal_intak) |
| be:entities/WORKFLOW_DEFINITION/6afc1d82344ac14b392ab115_1.json | n/a | 1 | no | skipped: not changed by this slice (writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 1)) |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | n/a | 5 | no | skipped: not changed by this slice (writes legal_repository_document, legal_repository_import, which a seed or called automation reads (inventory version 5)) |
| be:entities/WORKFLOW_DEFINITION/6afc40367be01c18daea091a_0.json | n/a | 0 | no | skipped: not changed by this slice (starts legal-intake-settings.legal-intake-create-request; writes legal_activity, legal_document, legal_intake_settings, ) |
| be:entities/WORKFLOW_DEFINITION/6afd501e239ff519d561b4da_10.json | n/a | 10 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6aff2881265d1d43be5f8aa9_39.json | n/a | 39 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b011e0f9c6ddc2267b73934_17.json | n/a | 17 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b016e524116f0432c093de3_62.json | n/a | 62 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 62); names table legal_) |
| be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_18.json | n/a | 18 | no | skipped: not changed by this slice (writes legal_activity, which a seed or called automation reads (inventory version 18); names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b01764e4116f0432c0948c6_13.json | n/a | 13 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 13)) |
| be:entities/WORKFLOW_DEFINITION/6b0177b24116f0432c094bd6_2.json | n/a | 2 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 2); names table legal_i) |
| be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json | n/a | 4 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | n/a | 36 | no | skipped: not changed by this slice (writes legal_activity, legal_request, which a seed or called automation reads (inventory version 36); names table legal_) |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | n/a | 0 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | n/a | 23 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b07e50b7ed5f37af2a640db_3.json | n/a | 3 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b0a536f49a6b26c0a2fbf61_5.json | n/a | 5 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b0a537049a6b26c0a2fbf6c_4.json | n/a | 4 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b0a5370e196b549ae885421_7.json | n/a | 7 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b0a53bf49a6b26c0a2fca55_6.json | n/a | 6 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| be:entities/WORKFLOW_DEFINITION/6b0a7dd86a216065b648b7ab_4.json | n/a | 4 | no | skipped: not changed by this slice (names table legal_intake_settings) |
| fe:clavia/intake/common.tsx | n/a | n/a | no | skipped: not changed by this slice (names table legal_intake_settings) |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: not changed by this slice (names automation 6adca356a9322f77ca4a336b) |
| fe:data/bindings.ts | n/a | n/a | no | skipped: not changed by this slice (names table legal_intake_settings) |
| fe:data/callables.ts | n/a | n/a | no | skipped: not changed by this slice (names automation 6ae307518ca2527ac1dab5bb, 6af6f0e9f3a78544d06d173a) |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: not changed by this slice (names automation 6ae307518ca2527ac1dab5bb) |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: not changed by this slice (names table legal_intake_settings) |
| fe:data/repositoryImport.ts | n/a | n/a | no | skipped: not changed by this slice (names automation 6af6f0e9f3a78544d06d173a) |
| fe:data/saveSettings.ts | n/a | n/a | no | skipped: not changed by this slice (names table legal_intake_settings) |
| fe:data/signedInUser.ts | n/a | n/a | no | skipped: not changed by this slice (names table legal_intake_settings) |


## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The gated run keeps Clavia's opening line and gives it Route Request's outcome (it deleted it before v74). | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1157: keep Clavia's opening line and give it the routing outcome" | yes |
| t.02 | Route Request records its line as Clavia with the asker in onBehalfOf, on every call. | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "Map who = [name: 'Clavia', agent: true, onBehalfOf: me]" | yes |
| t.03 | Legal is read from the caller's app roles against legalAccess.legalSideRoleIds. | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "List legalSide = idsIn(asMap(value('legal_access')).legalSideRoleIds)" | yes |
| t.04 | The submitter name is the caller's words only on a channel call. | legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "fwd_submitter_name: (channelCall ? text(value('submitter_name')) : name).toString()," | yes |
| t.05 | After the papers step the run writes the documents the request holds as its count. | legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1308: write the count on the request row" | yes |
| t.06 | No rule and no asked date: due on the third working day, source default. | legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "long floorMs = (!matched && neededBy <= 0) ? dueAfter(now, 3, st) : 0L" | yes |
| t.07 | A request legal raises keeps a Clavia line naming the raiser. | legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "gave this to " | no |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| json | the settings row's legalAccess holds the side role ids the gate now reads | 1 |
| used-by | grep 6ae307518ca2527ac1dab5bb and 6ae3110f56c6807dc1e6dbdf in app/src and backend/entities | 1 |
| history | the Clavia line (ev clavia) and Route Request's hidden assign line | 1 |
| timer | none: no scheduled job reads these rows | 0 |
| shared-code | Route Request is also called by Re-route and by a channel's create | 1 |
| copy | none: a request is never copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal_intake_settings | app roles | `legalAccess.legalSideRoleIds` | an empty setting or a failed roles read makes nobody legal, so a lawyer's request is routed | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "List legalSide = idsIn(asMap(value('legal_access')).legalSideRoleIds)" |
| h.02 | used-by | the request form, the chat submit | the gated submit | app/src/data/intakeActions.ts | every new request goes through the changed run | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1157: keep Clavia's opening line and give it the routing outcome" |
| h.03 | history | legal_activity | Clavia | `who` | the assign line now names Clavia, with the asker in onBehalfOf; a reader keyed on who.userId finds none | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "Map who = [name: 'Clavia', agent: true, onBehalfOf: me]" |
| h.04 | shared-code | Re-route, channel create | Route Request | Route Request | Re-route also gets the default due date and the Clavia-recorded line | legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "dueSource = 'default'" |

JSON paths the touched list names:
- `channels.slack.legalChannelId` on legal-intake-settings: untouched by this slice
- `channels.slack.appId` on legal-intake-settings: untouched by this slice
- `legalAccess.adminRoleIds[]` on legal-intake-settings: untouched by this slice
- `legalAccess.applicationId` on legal-intake-settings: untouched by this slice
- `legalAccess.legalRoleIds[]` on legal-intake-settings: untouched by this slice
- `legalAccess.legalTeamId` on legal-intake-settings: untouched by this slice
- `legalAccess.teamAdminRoleId` on legal-intake-settings: untouched by this slice
- `outlook.connectionId` on legal-intake-settings: untouched by this slice
- `playbookSharing.workspaceUserGroupId` on legal-intake-settings: untouched by this slice
- `sharepoint.connectionId` on legal-intake-settings: untouched by this slice
- `signing.docusign.connectionId` on legal-intake-settings: untouched by this slice


## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.07 | legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing | no routing line on a request legal raises | the gated run keeps a Clavia line naming the raiser | wrong-fact |


## 7. Already true?
Answer: yes, on QA since 2026-11-30 for t.01 to t.06; this slice writes the book and the exports.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Does a request legal raises keep Clavia's line naming the raiser? Asked of the PM as q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line. | yes | t.07 |

# Evidence: LB-329 and LB-336 delete screens (PR #311)

Run 2026-11-04 by a QA agent that did not write the code, in a real browser at http://localhost:5200 (branch fix/lb-329-336-delete-ui, proxied to the UAT test tenant), 1440x900.
Users: vinayqa ("LB QA owner", legal admin), vinayrequest ("LB QA Requester"). Test request RQ-1944 "QA LB-336 1119" was made for this run and deleted in S8.
Screenshots are on the Atlas tickets, not in git.

**After the rebase on main (2026-11-04):** #292 merged first and now owns the document delete (Legal only, asks first, the signing warning, no Undo), with its own lead "Every version of it goes from {key}. The rest of the request stays." Rows S2, S3 and S5 below ran on this PR's earlier wording ("…, with its comments. … This cannot be undone."), which the rebase dropped in favour of #292's. The request-delete code (S4, S6, S7, S8) is unchanged by the rebase: `requestDelete.ts` and `IntakeListScreen.tsx` are byte-identical, and RequestPage.tsx differs only by other merged PRs.

| row | address | expected | seen | result |
|---|---|---|---|---|
| S1 | /intake → New Request; /intake/RQ-1944?tab=docs | request with 2 documents | "QA-LB-336" and "QA-LB-336-second" listed | PASS |
| S2 | /intake/RQ-1944?tab=docs, ⋯ on QA-LB-336-second | Delete offered; asks first; Cancel changes nothing | "Delete QA-LB-336-second?" · "Every version of it goes from RQ-1944, with its comments. The rest of the request stays. This cannot be undone." Cancel: both documents still listed | PASS |
| S3 | same, confirm | toast with no Undo; doc gone after reload | "QA-LB-336-second deleted" (only "Close toast"); after reload only "QA-LB-336" | PASS |
| S4 | /intake/RQ-1944 ⋯ | Delete Request for a legal admin; permanent wording | "Delete Request" · "This takes the request away permanently, with its whole thread — including the messages and replies LB QA owner can read — and every document on it with all its versions. It cannot be undone. 1 document will go." | PASS |
| S5 | /intake/RQ-1939, doc "Mutual NDA" (out for signature), cancelled | warning first | "It is out for signature. Every version of it goes from RQ-1939, with its comments. The rest of the request stays. This cannot be undone." | PASS |
| S6 | /intake row menu RQ-1944 | Delete for a legal admin; names requester | "This takes the request away permanently, with its whole thread — including the messages and replies LB QA owner can read — and every document on it with all its versions. It cannot be undone." | PASS |
| S7 | as vinayrequest: /intake, /intake/RQ-9903 | no Delete anywhere | row menu: "Open"; request ⋯: "Open Requester View", "Share", "Copy Link"; document ⋯: "Download", "Upload a New Version", "Rename", "Rename a Version" | PASS |
| S8 | as vinayqa: /intake/RQ-1944 ⋯ Delete Request → Delete | to /intake; toast with no Undo; gone for good | "RQ-1944 is deleted." (only "Close toast"); not in list after reload; /intake/RQ-1944: "Request not found / There is no request called “RQ-1944”." | PASS |

Console: no errors on the request page, list or dialogs during S2–S8.
Unit and static: `bun run test` 135 files / 1445 tests pass; `bunx tsc -b` clean; `bunx oxlint src` same 12 errors as the merge base; `check.py prd` 0 blocking.
Fresh code review: approve, no blocking findings.

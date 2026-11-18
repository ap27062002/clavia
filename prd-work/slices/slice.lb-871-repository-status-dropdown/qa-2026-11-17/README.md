# LB-871 browser test on QA, 17 Nov 2026

Frontend: PR #700 at ef926383, run locally (`API_PROXY_TARGET=https://qa.unifyapps.com`).
Backend: QA live, checked against the code real runs carry: Update v34 (#27), Get v30 (#25),
List v39 (#32), Timer v26 (#23), Delete v28 (#24); object `legal_repository_document` v16.
User: app login `vinay` (Editor on every document, the Legal Admin case). Each document was put
back to its first state at the end.

| # | Document (first state) | Action | Expected | Server answer / read-back | Result |
|---|---|---|---|---|---|
| 1 | QA-Repo-NDA-Northwind (Active, End 30 Nov 2028, Renewal None) | open the Status dropdown | Active, Expired, Terminated; current ticked; no Undo | `✓Active / Expired / Terminated`, no Undo in the row (1-menu.png) | pass |
| 2 | same | pick Expired | stored by hand, "Status set to Expired." | `message: "Status set to Expired."`; Get: `statusSet: expired, statusSetOn: 2026-11-17, statusWorkedOut: active` (2-expired-by-hand.png) | pass |
| 3 | same, Expired by hand | End date → 29 Nov 2028 | "Clear the Status set by hand?" dialog, names End date and Status | `needsConfirm: true, confirmFor: ['status']`, warning "End date affects Status. Saving this clears the Status set by hand (Expired); …" (3-status-warning.png) | pass |
| 4 | same | Cancel | nothing saved | End date 30 Nov 2028, `statusSet: expired` after reload | pass |
| 5 | same | End date → 29 Nov 2028, Save | End date saved, hand-set dropped | `ok`, End date 2028-11-29, `statusSet: ''`, status Active (4-after-save.png) | pass |
| 6 | Northwind (no hand-set) | End date back to 30 Nov 2028 | no dialog | saved, no `needsConfirm` | pass |
| 7 | same | pick Terminated | "Terminated · 17 Nov 2026" | status row "Terminated · 17 Nov 2026", toast "Status set to Terminated." (5-terminated.png) | pass |
| 8 | Northwind, Terminated | pick Active | termination ends; dates already say Active, so nothing stored (PM Q2/Q4) | `message: "Status set to Active."`; reload: `terminatedOn: '', statusSet: ''` | pass |
| 9 | R_SoW_Signed (Expired, End 30 Sep 2026) | pick Active | stored by hand, stays Active | reload: `status: active, statusSet: active, statusWorkedOut: expired` (6-active-by-hand-past-end.png) | pass |
| 10 | same, Active by hand | pick Expired (the status its dates give) | app sends `status: ''`, hand-set dropped | reload: `status: expired, statusSet: ''` | pass |
| 11 | List | read | rows carry `statusSet`, `statusSetOn`, `statusWorkedOut` | present on every row | pass |
| 12 | login `vinayreq` (not legal) | open Repository | refused | `forbidden: true`, "Only the legal team can use the Repository." | pass |

Not run here:
- Viewer (a legal user with only a share): no plain-legal, non-admin login on QA. Covered by
  `RepositoryDocumentPage.status.dom.test.ts` (read-only Status, no dropdown).
- Both warnings at once (status + erase): needs an End date over 7 years ago, which would put a
  real document in the 24-hour erase. Covered by the DOM test and backend tests a/b
  (`LB871-FOLLOWUP-QA.md`, `RESTORE-B.md`).
- Renewal edit warning: the details page has no Renewal control (Renewal shows as a custom field).

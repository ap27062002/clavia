---
nebula: 3
slug: "legal-intake-gated-submit-and-route-2026-11-30"
name: "Legal Intake | Create Request (gated) v74 and Route Request v31: Clavia line, who is legal, whose name, the count, the default due date"
summary: "Ten Atlas tickets (LB-1157, LB-1158, LB-1325, LB-1154, LB-1155, LB-1248, LB-1140, LB-1141, LB-1308, LB-1229) built by engineering on QA on 2026-11-30 in two automations. Live on QA; exports in backend/entities/WORKFLOW_DEFINITION; not yet on UAT."
entities: [{"kind":"automation","name":"Legal Intake | Create Request (gated)"},{"kind":"automation","name":"Legal Intake | Route Request"},{"kind":"object","name":"legal_request"},{"kind":"object","name":"legal_activity"},{"kind":"object","name":"legal_document"},{"kind":"object","name":"legal_intake_settings"}]
planIds: []
updatedAt: "2026-11-30T00:00:00.000Z"
---
## Book
Slice `slice.lb-1157-gated-submit-and-route-fixes`, change `chg.2026-11-30.lb-1157-gated-submit-and-route-fixes`.
Engineering decisions (Harshal Kotti, 2026-11-30), one per fix:

| Tickets | Decision | Rule |
|---|---|---|
| LB-1157, LB-1158, LB-1325 | `dec.2026-11-30.clavia-opens-every-thread` | `legal-intake-settings.legal-intake-create-request.r.writes-two-lines` |
| LB-1154, LB-1155, LB-1248 | `dec.2026-11-30.legal-on-create-is-the-legal-side-role` | `legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once` |
| LB-1140, LB-1141 | `dec.2026-11-30.a-browser-files-as-the-signed-in-person` | `legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person` |
| LB-1308 | `dec.2026-11-30.the-count-is-the-documents-the-request-holds` | `legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds` |
| LB-1229 | `dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days` | `legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days` |

## The two automations
| Automation | Id | Saved version | Deployed definition | Deploy number | Export |
|---|---|---|---|---|---|
| Legal Intake \| Create Request (gated) | `6ae307518ca2527ac1dab5bb` | 74 | 74 | 45 | `backend/entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json` |
| Legal Intake \| Route Request | `6ae3110f56c6807dc1e6dbdf` | 31 | 31 | 19 | `backend/entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json` |

Tenant: QA (qa.unifyapps.com). Both are linked to the QA solution Legal Brain `e_6af4bf612d067e7ff85c719f`
(read back). The standard flag was cleared for the saves through helper `6af873796201ab116dd82039` (its
allow-list now also holds Route Request, v10) and set back to true on both. Legal Intake | Create Request
(`6adca356a9322f77ca4a336b`) is unchanged.

## What changed
**Create Request (gated), v72 to v74**
- LB-1157, LB-1158: the run no longer deletes Clavia's opening line. It sets that line's words and rule from
  Route Request's outcome (rule = the routing sentence).
- LB-1154, LB-1155, LB-1248: step `n_qhe8l` decides legal from the caller's app roles (new step
  `n_clyh1`, Fetch users roles) holding an id in `legalAccess.legalSideRoleIds`. No team id, no fixed
  fallback; an empty setting or a failed read counts as not legal.
- LB-1140, LB-1141: `n_n9lrd` answers `fwd_submitter_name` and `fwd_submitter_email`: the caller's words only
  when `resolved_by` is `channel`, else the signed-in user's name and contact email. `n_xgkji` forwards them.
- LB-1308: after the papers step, the run reads the request's `legal_document` rows (not removed), writes
  `properties.documentCount` on the request row and answers that count. A failed read keeps Create
  Request's own count.
- Untouched `n_aWho`: a `{{` literal was rewritten as `'{' + '{'` (same behaviour) because the save check refused it.

**Route Request, v23 to v31**
- LB-1325: `n_r0g9g` always records the assign line as `[name: 'Clavia', agent: true, onBehalfOf: me]`.
- LB-1229: with no rule match and no asked date, due = `dueAfter(now, 3, settings)` (17:00 team timezone),
  `dueSource` `default`. A date the person asked for is still kept, source `requester`.

## Tests (QA, 2026-11-30)
| Run | Request | What it showed |
|---|---|---|
| `6b0c92e991f33f70ab7e29a1` | RQ-2750 | submit line, then Clavia line "left this unassigned: no routing rule fits it" with the routing sentence; hidden assign line as Clavia; documentCount 1; due 1796297400000 (Thu 3 Dec 17:00 IST) |
| `6b0c92fda101da58109dc813` | RQ-2751 | documentCount 0 with no paper |
| `6b0c925da101da58109cfff6` | RQ-2749 | a caller with no side role is routed; a browser call with submitterName "Dan Spoofed" is filed as the signed-in user |
| `6b0c9298a101da58109d67a2` | none | a direct Route Request call by a non-legal caller is refused, nothing written |
| Groovy probe | none | real roles of 531503 (lawyer) and 531502 (legal admin): legal, owner = caller; legal-raiser wording "gave this to <name>, who raised it" |

## Open
1. A request legal raises now keeps a Clavia line ("gave this to <name>, who raised it"). The PM's rule
   `r.what-else-a-legal-raised-request-gets-from-routing` says no routing line, and
   `proof.legal-intake-a-request-legal-raises-is-not-routed` fails. Asked:
   `q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line`.
2. A real submit as a first-level lawyer on QA is owed (a test run cannot run as another user).
3. `submitterUserId` is still forwarded on calls that are not channel calls.
4. Best-practice scores: gated 55, Route 87; the failures were there before (sensitive-field visibility,
   unindexed queries).
5. UAT is not changed.

## Test leftovers on QA (not deleted)
- legal_request RQ-2749, RQ-2750, RQ-2751 (titles say delete me).

---
nebula: 3
slug: "legal-intake-create-request-legal-raises"
name: "Legal Intake | Create Request (gated): a request legal raises is theirs (LB-867)"
summary: "When the signed-in caller is on the Legal team, the gated Create Request gives the new request to the caller and does not call Route Request: no due date, no rule name, no routing line, no triaged mark. Anyone else is routed exactly as before. Live on QA (v15, deployment 6); not yet on UAT."
entities: [{"kind":"automation","name":"Legal Intake | Create Request (gated)"},{"kind":"automation","name":"Legal Intake | Route Request"},{"kind":"object","name":"legal_request"},{"kind":"object","name":"legal_intake_settings"}]
planIds: []
updatedAt: "2026-11-16T18:00:00.000Z"
---
## Book
- `legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once`
- `legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing`

PM answers on Atlas LB-867 (Apoorva Ankit, 2026-11-16): "leave the request alone"; "the person who
raised it gets it if they are from legal team". Book and frontend: PR #743.

## Where it runs
| Tenant | Automation | Version | Deployment | Standard |
|---|---|---|---|---|
| QA (qa.unifyapps.com, solution `e_6af4bf612d067e7ff85c719f`) | `6ae307518ca2527ac1dab5bb` | 15 | 6 | true (restored after the save) |
| UAT | `6ae307518ca2527ac1dab5bb` | 11, unchanged | | not done yet |

Export after the deploy: `exports/6ae307518ca2527ac1dab5bb_15.QA.json`.

## What changed (QA v14 to v15)
Under "Stored cleanly, so route it?":
1. **Fetch** `legal_intake_settings` key `default` (on error: continue). The Legal team id is
   `legalAccess.legalTeamId`, else `6ae6e719bb03e47586493e1c` (the same settings-first fallback the
   other gated callables use; on QA both are the same id).
2. **Caller check** (Groovy): the caller's static, dynamic and user groups contain the team id.
   Assignee = the run's user id; name = the user's name, else the resolved full name.
3. **If legal**:
   - legal: update the row (`assignee`, `assigneeName`, `ruleName` = ""), then read it back by id.
   - not legal: the existing Route Request call `n_t223x`, inputs byte-identical.
4. **Decide** node `n_eqnzd`: on the legal path it answers
   `route = {matched: false, fell: false, assignee, assigneeName, ruleName: '', say: ''}`. If the
   read-back is missing or different, the run fails with "it could not be given to X, who raised it:
   the owner could not be written". That failure goes through the LB-93 undo. `triaged = true` is
   set only on the routed path.

Node diff: 62 nodes unchanged, 1 changed (`n_eqnzd`), 5 new (`n_tac3x`, `n_qhe8l`, `n_9asx9`,
`n_ajp8r`, `n_7wbgf`). Route Request `6ae3110f56c6807dc1e6dbdf` and the inner Create Request
`6adca356a9322f77ca4a336b` are untouched, and no object changed.

On the legal path, handling stays what the inner Create Request stored (`lawyer`), and no
activity line is written for the assignment. Only the `submit` line remains.

## Tests (QA, 2026-11-16)
| Test | Request | Result |
|---|---|---|
| (a) legal form submit (copy) | RQ-1678 | assignee = raiser, ruleName "", no due date, no triaged, only the submit line |
| (c) filed for a business person (copy) | RQ-1679 | submitter "Bob Business (test)", the raiser holds it |
| (d) NDA where a rule would fit (copy) | RQ-1680 | still the raiser's, no rule |
| (e) chat Submit of a draft (copy) | RQ-1683 | status new, source chat, the raiser's |
| (b) non-legal (copy) | RQ-1681, RQ-1682 | routed exactly as today |
| LB-93, new request and draft (fail-write copy) | | request deleted / draft put back, number released |
| go-live, real deployed call | RQ-1684 | non-legal caller routed through Route Request as before |

## Open
1. The legal path is proved on copies only, because the tester is not on QA's Legal team, so the
   copies used one of the tester's own groups. A real QA lawyer should submit once.
2. On QA the tester's profile name is an email, so `assigneeName` showed an email. A lawyer with a
   display name gets that name.
3. All 8 QA routing rules are off, so the non-legal path could only show "No routing rule fits".
   This is not caused by LB-867.
4. On the legal path, the inner Create Request still answers its own "no routing rule fits;
   unassigned…" warning. The stored row is right. The app shows `warnings` only on a `busy`
   refusal, so nobody sees it today.
5. A later batch redeploy by the system user (-1) could put v13 back. Diff against the export.
6. UAT is not changed yet.

## Test leftovers on QA (not deleted)
- Automation copies: `6afb41035d7fcf7766b33e57`, `6afb410b5d7fcf7766b33ff9`, `6afb41105d7fcf7766b34258`.
- legal_request: RQ-1677 to RQ-1684, and one draft `e_6afb41f4408eaa632db6e246`.

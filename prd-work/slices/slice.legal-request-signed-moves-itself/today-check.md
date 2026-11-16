---
slice: slice.legal-request-signed-moves-itself
kind: today-check
checker: today-checker-lb838-fresh
made_at: 2026-11-15T08:30:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today check: a fully signed request moves itself to Signed, and the Signed filter finds it from every view

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06, t.07 (7 of 9 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | Signing v18 is the highest in the worktree's backend/ (v19 to v21 sit only in the main checkout, and they hold the same line too); n_plan line 255 picks only signature, waiting or negotiation; the `k == 'done'` branch at 258 can never fire; the only `properties.status` SET is line 257; DocuSign actions v7 writes no status |
| t.02 | yes | yes | yes | n_plan line 264 is code, not a description; it runs when completedNow (set at line 195 once an envelope is complete) and signed == n |
| t.03 | yes | yes | yes | IntakeListScreen line 153 defaults the view to 'open'; requestWhere pushes status IN OPEN_STATUSES (new, drafting, negotiation, waiting, signature) for open, so done is not in it |
| t.04 | yes | yes | yes | intakeRecords requestWhere: the open leaf goes in for open, unassigned and mine, and the picked statuses go in as a second status IN leaf; nothing removes the first; legalStatusesFor is `[ui]` |
| t.05 | yes | yes | yes | useRequestCount builds its where with the same requestWhere (line 2444); Count beside each view and each option uses toFilters(view, picked), so Signed in Open counts 0 |
| t.06 | yes | yes | yes | IntakeListScreen line 555: shown when isOpen(r) && canWorkRequest(signedIn, r.assignee_user_id); onSelect calls move(r, 'done') from useStatusMove |
| t.07 | yes | yes | yes | RequestPage line 3180 is the only use of readyToComplete; the button shows only when mayWork (canWorkRequest), and others see "Its assignee marks it completed" with no button; the banner is drawn on the Summary tab only (line 3194) |

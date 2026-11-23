---
slice: slice.legal-request-assign-picker
kind: today-check
checker: today-checker-lb-995
made_at: 2026-11-21T14:00:00Z
status: done
---

# Today check: the assignee picker offers only the Legal side, and a lawyer's Deal Team Remove on the assignee is greyed

Sample from `check.py --sample`: t.01, t.06, t.07, t.09, t.12 (5 of 13 claims).

Read at fbd6ca7c, the commit today.md names (`git show fbd6ca7c:<file>`). HEAD moved to 46e304ff (the LB-995 fix) during
this pass; every quote below is in fbd6ca7c, in 46e304ff and in the file on disk.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | common.tsx AssigneeMenu at fbd6ca7c: `picker = people.users.map(...)` with no filter; assigneeRows.ts only sorts and marks (me first, rule suggestion), ruleSuggestion filters nothing; useAssign sends `user?.id`, no side test. Nit: `people.users` is the USER lookup capped at `PEOPLE_LIMIT = 200` (intakeRecords.ts), so "every user" means the first 200; the no-side-filter point stands |
| t.06 | yes | yes | yes | round 2: source now be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json (QA, liveVersion 33, the deployed definition before the fix); no higher copy of Update Field is under backend/ (v32 and _12 are lower). The quote is the comment over the real `case 'assignee'` branch: `if (!uid && str(p.name))` unsets `assignee` and sets `assigneeName` only. v33's one `legalSide` read is the caller's side for who_may, never the assignee's. Round 1 had found no: the claim cited _12 while v32 was on disk |
| t.07 | yes | yes | yes | `if (!uid) { unset('assignee'); unset('assigneeName'); act('unassigned this', 'assign'); break }` in both _12 and v32; `assign(r, null)` sends `value: ''`, `name: undefined` (dropped by JSON), so it reaches that branch. Callers: AssigneeMenu's Remove assignee (common.tsx) and RequestPage teamRemove for the `'assignee'` row; round 2: the `if (!uid)` unassign line is the same in v33 |
| t.09 | yes | yes | yes | RequestPage.tsx at fbd6ca7c: `if (row.remove === 'assignee') return { ...base, run: () => void assign(r, null) }`, no `disabled`; no `canAssign` anywhere in the file; the row's ⋯ button is disabled only while a write is pending; the Deal Team tab has no viewer gate in TABS |
| t.12 | yes | yes | yes | teamNames puts the assignee row first and filters `r.deal_team` with `p.name !== assignee`; the only `changeTeam('remove', ...)` is teamRemove's non-assignee branch, and the only other changeDealTeam calls are adds. Fold is by name, as the claim says |

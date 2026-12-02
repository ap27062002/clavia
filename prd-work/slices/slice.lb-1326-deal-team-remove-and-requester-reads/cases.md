---
id: cases.lb-1326-deal-team-remove-and-requester-reads
kind: cases
slice: slice.lb-1326-deal-team-remove-and-requester-reads
change: chg.2026-11-30.lb-1326-deal-team-remove-and-requester-reads
status: done
---

# Cases: slice.lb-1326-deal-team-remove-and-requester-reads

| id | case | answer | where |
|---|---|---|---|
| c.who-may-remove | a caller who is neither assignee nor legal requester removes | refused, nothing written, no line | dec.2026-11-30.only-the-assignee-or-a-legal-requester-removes; QA run 6b0c915291f33f70ab7dcdf3 |
| c.requester-not-legal | the requester, not on the legal side, removes | refused | QA run 6b0c918691f33f70ab7dd6af |
| c.assignee-removes | the assignee removes a member | done, one team line | QA run 6b0c919891f33f70ab7dd928 |
| c.assignee-removed | the assignee is the one removed | key and stored name cleared in the same write | dec.2026-11-30.removing-the-assignee-clears-the-stored-name; run 6b0c919891f33f70ab7dd928 |
| c.not-on-team | removing somebody not on the team | refused, as before | rule removing-the-assignee-unassigns |
| c.member-reads | a deal-team member opens the requester view | gets rows marked for the requester, no internal note | dec.2026-11-30.a-deal-team-member-reads-the-requesters-rows; run 6b0c91bc91f33f70ab7dddb1 |
| c.stranger-reads | a person not on the request reads | Request not found, no rows | run 6b0c91cb91f33f70ab7de178 |
| c.part-way | people part way through | none: no wait or queue changes | n/a |
| c.history | history | one team line on a done removal, none on a refusal | kind.legal-activity-ev.team |
| c.left-open | add half; removing the requester | not built; gap row ...add-and-requester-guard | f.change-deal-team-has-no-caller-test |

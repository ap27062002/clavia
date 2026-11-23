---
slice: slice.legal-request-delete
kind: today-check
checker: lb-1022-today-checker
made_at: 2026-11-24T00:00:00Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: who may delete a legal request

Sample from `check.py --sample`: t.01, t.05, t.06, t.07, t.08 (5 of 9 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | v24 .ts is the highest in docs/access-rollout/after; the gate denies only when not assignee AND not (Legal side AND Admin level), and the deny branch returns before any delete; the assignee passes it whatever roles. The later live-envelope and contract refusals still apply, and an empty legalAccess refuses first (that is t.04) |
| t.05 | yes | yes | yes | the "readTheRequestThat" get_record_by_id on legal_request (id t.id) runs before the groovy gate and is passed as `request`; `pr.assignee` is read from its properties; the read has onError CONTINUE, and a missing id denies with "could not be read" |
| t.06 | yes | yes | yes | RequestPage.tsx line 1073 mayDelete = isLegalAdmin(signedIn) or (assignee_user_id set and equal to followerId(people.me)); it is the only gate of the Delete Request menu entry at line 4485; the entry is also disabled while a signature request is out |
| t.07 | yes | yes | yes | IntakeListScreen.tsx line 280 mayDelete(row) = isLegalAdmin(signedIn) or (meId set and row.assignee_user_id === meId); it is the only gate of the Delete row item at line 579 |
| t.08 | yes | yes | yes | be:entities/WORKFLOW_DEFINITION holds only 6ae43df8..._23.json (no v24); its gate refuses unless Legal side and Admin level, with the quoted words and no assignee test; the rule's source in prd delete.md cites 6ae43df8..._2.json; v24 exists only under docs/access-rollout/after, as the claim says |

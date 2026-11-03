---
slice: slice.obj-lb-playbook-create
kind: today-check
checker: today-checker-pb-batch
made_at: 2026-11-03T10:00:00Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: only the Legal team may create a playbook, checked on the server

Sample from `check.py --sample`: t.04, t.06, t.08, t.09, t.10 (5 of 10 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | NewPlaybookDialog.tsx:51 `if (busy) return` in makeBlank; busy is React state set at :52 and reset in `finally`; no server-side guard anywhere in the create path |
| t.06 | yes | yes | yes | PlaybooksListScreen.tsx:345 mounts the dialog; ListPage.tsx:240 draws the New Playbook button with no condition, emptyAction (:320) gates on status only; Shell NAV lists Playbooks for all; no isLegalUser/isLegalAdmin/role read in the screen; worktree HEAD 13ef6dda = origin/main |
| t.08 | yes | yes | yes | duplicate v1 (only version on disk) holds the quote in its owner test; grepped all 8 playbook automations (archive, publish, restore_version, duplicate, on_clause_change, match_contract, import_from_eb, playbook comments): no role/team read, only `includeRoleMappings: false` search flags; only review.start/complete read roles, and they are review automations |
| t.09 | yes | yes | yes | playbookAccess.ts:29 isOwner reads `clean(row.ownerUserId)`; canSee/canEdit build on isOwner; ownerUserId is the platform stamp (header comment :3, bindings toPayload strips it on write), so the creator owns the row |
| t.10 | yes | yes | yes | review.start v6 (highest) code node: LEGAL = Legal role + two Admin roles (members.ts names 66f6.. and 69d6.. Admin), refuses otherwise; Update Field v11 (highest): legalAdmin = inLegalTeam && roles.contains(TEAM_ADMIN); members.ts isLegalUser by role ids, isLegalAdmin by LEGAL_TEAM_ID and TEAM_ADMIN_ROLE_ID |

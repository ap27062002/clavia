---
id: hard-parts.slice.obj-lb-playbook-admin-sees
kind: hard-parts
slice: slice.obj-lb-playbook-admin-sees
change: chg.2026-11-15.lb-766-admin-sees-all
status: draft
---

# Hard parts: slice.obj-lb-playbook-admin-sees

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of obj-lb-playbook (c.may-see, c.may-edit, r.an-admin-reads-drafts-too, r.the-screens-hide-and-the-server-returns-everything) | read directly, no separate file | 0 |
| code | the 5 `canSee` call sites, the title menu, the row menu, `isLegalAdmin`/`mayDeletePlaybook` | finders/code.md | 4 |
| reference | n/a: Legal Brain copies no other product for this rule | not run: n/a | 0 |
| findings | prd-work/findings.md | grepped for "playbook" and "admin"; nothing open against this rule | 0 |
| scale | prd-work/slices/*/limits.md style reads | not applicable: no new list, no new limit | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.guard-vs-menu | the title menu's item list and the click handlers' own guards can drift: adding `archive`/`restore` to `titleMenuItems`'s `!mine` branch alone would show the item but the handler would silently no-op | code.2 | `PlaybookArtifact.tsx` "if (!mine \|\| archived \|\| archiveLanding) return" (before the fix) | cases.md 2. Actions the change touches; proof: an Admin's Archive click actually archives (not just shows the menu item) | kept |
| hp.sharing-kill-switch | `canSee`'s Admin case is unconditional, but `PlaybooksListScreen` only calls `canSee` at all while the app's `sharing` setting is on; while it is off (never true in this deploy today) an Admin would fall back to `isOwner` like everyone else | code.1, cases.md o.01 | app:data/sharingConfig.ts "export const SHARING: SharingConfig = { enableArtifactSharing: true" | cases.md 7. Other rows (kept as-is: the setting's own kill-switch, not this rule's business) | kept |
| hp.automation-owner-gate | the backend archive/unarchive automation on QA may still refuse a non-owner caller even though the app now offers Archive/Restore to an Admin (a known, separately tracked gap, LB-642 PR #576's done row) | code.3, LB-642 done gap | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Not the playbook's owner, and not a legal admin asking for a delete?" | cases.md 7. Other rows; noted in the PR, not fixed here (separate backend ticket) | kept |
| hp.row-menu-no-archive | the Playbooks list's row menu never offered Archive/Restore to anyone, owner included, so there was a temptation to "complete" the admin feature by adding it there too | code.4 | app:clavia/playbooks/playbookListRules.ts `RowMenuItem` union has no `archive`/`restore` | out of slice: no slice needed — not a gap the ticket or the book names; left alone | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| same-time case (two people act on one playbook at once) | does not apply: no new write path; Archive/Restore/Delete's own concurrency handling (`archiveLanding`, the automation's own re-check) is unchanged, only who may click them |
| a step that fails half way | does not apply: no new multi-step flow; a failed Archive/Restore call already toasts the automation's own words (`NOT_CHANGED` fallback), unchanged |
| the linked thing is gone | does not apply: `canSee` reads no link; it reads the row's own fields and the signed-in person's own roles/teams |
| a timer | does not apply: no timer reads `canSee` or the title menu |
| scale (a very long list) | does not apply: `isLegalAdmin` is an O(1) role/team lookup, no new query, no new list |

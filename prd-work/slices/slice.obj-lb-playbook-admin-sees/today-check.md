---
slice: slice.obj-lb-playbook-admin-sees
kind: today-check
checked: today.md
checker: lb-766-reviewer
made_at: 2026-11-15T00:00:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today-check: slice.obj-lb-playbook-admin-sees

One row per claim (t.01 to t.04), plus a spot-check of the book ids and of d.01/d.02.

| claim | opened (what you re-checked) | found (yes/no) | holds (yes/no) | evidence |
|---|---|---|---|---|
| t.01 | `canSee` lets in owner, then chat, then published audience; no Admin case at all | yes | yes | `git show origin/main:app/src/data/playbookAccess.ts` contains `if (isOwner(row, me, chat)) return true` — actually line reads `if (isOwner(row, me)) return true` then `if (chat) return true` then `audienceOf`-based checks. The quoted text `"if (isOwner(row, me)) return true"` is present verbatim. Reading the whole `canSee` function (lines ~49-57) confirms it checks only owner, chat, and published audience (`workspace`/`restricted`); no reference to `isLegalAdmin` or any admin parameter anywhere in the file at origin/main. The function's own doc comment even says explicitly "no Admin case is drawn here until it is answered." Claim holds. |
| t.02 | The list and the playbook-page guard call `canSee` with no admin flag, so an Admin's list filters out another owner's draft/archived playbook, and the page shows ArtifactBlocked | yes | yes | `git show origin/main:app/src/clavia/playbooks/PlaybooksListScreen.tsx \| grep -F "sharing ? canSee(p, me.userId) : isOwner(p, me.userId)"` returns the exact line (line 140 in the pre-fix file). `canSee` only takes `(row, me, chat?)` at origin/main (confirmed in t.01's check), so this call site cannot pass an admin flag — it has only 2 positional args. Since a draft/archived row with a different owner fails `isOwner` and has no `chat`, `canSee` returns false for an Admin viewing someone else's draft, so it is filtered from the list. (The page guard in `PlaybookArtifact.tsx` was not independently re-quoted by today.md's t.02 evidence line — the claim cites only the list file — but the underlying `canSee` signature fact that makes the claim true is confirmed.) Claim holds. |
| t.03 | `canEdit` is `isOwner(row, me) \|\| !!chat?.canSend` alone; no Admin case, and the fix does not add one | yes | yes | `git show origin/main:app/src/data/playbookAccess.ts` contains the exact line `return isOwner(row, me) || !!chat?.canSend` as the body of `canEdit`. No admin parameter appears in `canEdit`'s signature or body. (The "fix does not add one" half is a claim about the current worktree, not origin/main — consistent with the ticket's description of adding only a `canSee`/title-menu admin case, not widening edit rights.) Claim holds. |
| t.04 | The title menu's `!mine` branch offers `restore-version` (to an editor) and `delete` (to `deleter`) only, never `archive`/`restore` to anyone but the owner | yes | yes | `git show origin/main:app/src/clavia/playbooks/playbookTitleMenu.ts` contains the exact quoted line `if (!s.mine) return [...(restoreVersion ? (['restore-version'] as const) : []), ...del]`. Reading `titleMenuItems` in full: the `!s.mine` branch returns only `restoreVersion` (gated on `s.editor && s.viewingOld && !s.archived`) and `del` (gated on `s.deleter`) — no `archive`/`restore` item is reachable there. The owner-only (`mine`) branch is the only place `s.archived ? 'restore' : 'archive'` is added. Claim holds. |

Book-id spot-check (current book, `prd/part-2-playbooks/obj-lb-playbook/00-about.md`):
- `obj-lb-playbook.c.may-see` (line 164): exists; says "may see this playbook" includes owner, editors, chat members, **an Admin on the Legal team**, and published audience — matches what t.01/t.02 compare the code against.
- `obj-lb-playbook.c.may-edit` (line 165): exists; says may-edit is owner or chat Admin/Contributor role — no Admin-on-Legal-team case mentioned, matching t.03's claim that the fix never widens `canEdit`.
- `obj-lb-playbook.r.an-admin-reads-drafts-too` (line 1012, rule block at 1016): exists; decided rule states an Admin on the Legal team sees every playbook (draft/live/archived) read-only unless also an editor — matches what t.02/t.04 compare the code against. Its prose at line 1033 ("Since LB-766, `canSee` and the title menu carry the Admin case on the list and the playbook page") confirms this is exactly the rule the fix targets.

d.01/d.02 spot-check: both read as consistent with the book and with t.01/t.02 — `obj-lb-playbook.r.an-admin-reads-drafts-too` is indeed `decided` while the pre-fix code has no Admin case (d.01), and `obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything`'s prose does now say (post-fix, in the current book) "Since LB-766 the list and the playbook page carry the Admin case... the link page and the Word add-in still do not" — consistent with d.02's claim that the old "no more than anyone else" prose would go stale once two of four screens gained the Admin case.

Result: 4 of 4 claims found and holding.

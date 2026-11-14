---
id: finder.code
kind: finder
slice: slice.obj-lb-playbook-admin-sees
angle: code
---

# Code finder: slice.obj-lb-playbook-admin-sees

Read directly (no separate finder agent spun up for this small, single-condition slice; the
reasoning below is what a code finder would have written).

| id | row | evidence |
|---|---|---|
| code.1 | every caller of `canSee` must be checked, not just the two the ticket names | grep across `app/src` found 5 call sites: `PlaybooksListScreen.tsx`, `PlaybookChatGate.tsx`, `PlaybookArtifact.tsx` (`PlaybookArtifactLive`), `livePlaybooks.ts` (Word pane, out of scope: already filters to `status === 'live'`), and `linkPageState` in `playbookAccess.ts` (the public link page, out of scope: `row.status !== 'live'` already returns `broken` before `canSee` runs) |
| code.2 | `restore` and `onArchive` in `PlaybookArtifact.tsx` guard with `if (!mine ...)`, not just the title menu's item list | without changing these guards too, the title menu would offer Archive/Restore to an Admin but the click would silently do nothing (`oneAtATime`'s task body returns early) |
| code.3 | the title menu's `!mine` branch already carries a `deleter` flag (owner-or-admin, excluded on the published link page by the caller) | reusing it for Archive/Restore, instead of adding a new `admin` field, keeps Delete and Archive/Restore locked to exactly the same test, and automatically keeps them off the link page |
| code.4 | `rowMenuItems` (the Playbooks list's row menu) has no Archive/Restore item at all, for anyone | confirmed by reading `playbookListRules.ts`'s `RowMenuItem` union; Archive/Restore only ever lived in the title menu on the playbook's own page, so no row-menu change was needed |

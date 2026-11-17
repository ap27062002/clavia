---
slice: slice.obj-lb-playbook-list-row-menu-owner-archive
kind: code-finder
status: draft
---

# Code finder: the list row menu's Archive/Restore reaches the owner's own row too

| file | change |
|---|---|
| app/src/clavia/playbooks/playbookListRules.ts | `rowMenuItems`: rename `adminArchiver` to `archiver` and drop its `!mine &&` guard, so it reads `archiver = mayDeletePlaybook(s.row, s.me)` — the same test Delete already uses on this menu (owner or Legal Admin); update the doc comment above it |
| app/src/clavia/playbooks/playbookListRules.test.ts | update the owner-row expectations (`ALL`, the archived-owner-row case, the "no Legal role" case, the item-order/index test) to include Archive/Restore on the owner's own row; add cases for a non-admin, non-owner chat Contributor still getting none |
| app/src/clavia/playbooks/PlaybooksListScreen.tsx | fix the stale comment above `archiveOrRestoreRow` ("for a Legal Admin on a row they do not own" → "for the owner's own row and for a Legal Admin on any row"); no behaviour change here — `archiveOrRestoreRow` and the `archive`/`restore` action wiring already run on any row |

No backend change. No new caller: `rowMenuItems` has one caller (`PlaybooksListScreen.tsx`), already
passing a `chat` right computed independently of this test.

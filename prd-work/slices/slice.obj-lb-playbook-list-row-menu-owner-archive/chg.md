---
id: chg.2026-11-17.obj-lb-playbook-list-row-menu-owner-archive
kind: change
title: The list row menu's Archive/Restore reaches the owner's own row too
slice: slice.obj-lb-playbook-list-row-menu-owner-archive
status: open
---

# The list row menu's Archive/Restore reaches the owner's own row too

## 1. Why
LB-912 (PR #768) added Archive (or Restore on an archived row) to the Playbooks list row menu for
a Legal Admin on a row they do not own, the same test as Delete
(obj-lb-playbook.r.an-admin-reads-drafts-too). Sujal Aggarwal, reviewing that PR, found the owner's
OWN row still carries no Archive (or Restore) from the list, though the playbook's own title menu
already offers it there (screen.playbook-artifact.archive, screen.playbook-artifact.restore-to-drafts),
and the rule's own words already say every item is shown "to whoever the same action lets in where
the playbook itself offers it". Nothing widens: the same `mayDeletePlaybook` test already used for
Delete on this menu (owner or Legal Admin) now gates Archive/Restore too, in place of the narrower
"not the owner" check the first fix left in `rowMenuItems`.

The fix touches `app/src` only: `fe:clavia/playbooks/playbookListRules.ts` (`rowMenuItems`'s
`adminArchiver` becomes `archiver`, dropping the `!mine` exclusion) and its test; a stale comment in
`fe:clavia/playbooks/PlaybooksListScreen.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | changed | part-2-playbooks/obj-lb-playbook/00-about.md | Archive (or Restore) now reaches the owner's own row, not only a Legal Admin's; why: found:playbooks-list-row-menu-owner-archive-restore |
| screen.playbooks-list-screen.archive | changed | screens/part-2-playbooks.md | shown on the owner's own row, and on any row for a Legal Admin |
| screen.playbooks-list-screen.restore | changed | screens/part-2-playbooks.md | shown on the owner's own row, and on any row for a Legal Admin |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.obj-lb-playbook-list-row-menu-owner-archive
why: the owner's own row carried no Archive/Restore from the list, though the title menu offers it there and the decided rule already says every item follows the same test the playbook itself uses
decisions: []
added: []
changed: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download, screen.playbooks-list-screen.archive, screen.playbooks-list-screen.restore]
removed: []
```

No field or thing is added, changed or removed; nothing stored is touched. Showing an existing menu
item to a different set of people can matter a great deal in general, but this one extends an
already-decided test (`mayDeletePlaybook`: owner or Legal Admin) that this same menu already uses
for Delete — it shows Archive/Restore to nobody beyond what the title menu and the page already
let in.

---
id: chg.2026-11-11.obj-lb-playbook-duplicate-no-title-menu-clone
kind: change
title: The playbook view's title menu offers no Clone
slice: slice.obj-lb-playbook-duplicate-no-title-menu-clone
status: open
skill_version: git:none files:e3b0c442
---

# The playbook view's title menu offers no Clone

## 1. Why
LB-600: the PM team asked to take Clone out of the playbook view's title menu ("Remove clone option
from here."). The book had it there as decided, so the book changes first, then the code. The fix
touches app/src only: `fe:clavia/playbooks/playbookTitleMenu.ts` and
`fe:clavia/artifact/viewers/PlaybookArtifact.tsx`. No backend change. A copy is still made with the
list's Duplicate and the chat gate's Clone.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone | added | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | decided by the PM answer q.playbook-title-menu-clone |
| obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | status removed: it went with the title menu's Clone |
| screen.playbook-artifact.clone | removed | screens/part-2-playbooks.md | the title menu control is gone |
| screen.playbook-details-page.clone | removed | screens/part-2-playbooks.md | the link page's control is gone |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.obj-lb-playbook-duplicate-no-title-menu-clone
why: the PM took Clone out of the playbook view's title menu
decisions: []
added: [obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone]
changed: [obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone]
removed: [screen.playbook-artifact.clone, screen.playbook-details-page.clone]
```

The rows are written in full on their pages in this PR.

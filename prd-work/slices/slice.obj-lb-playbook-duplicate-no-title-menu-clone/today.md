---
slice: slice.obj-lb-playbook-duplicate-no-title-menu-clone
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb600
made_at: 2026-11-11T13:00:00Z
status: draft
slice_kind: feature
skill_version: git:none files:e3b0c442
---

# Today: the playbook view's title menu offers Clone

The code was read on origin/main afa311d0. `app/src/clavia/playbooks/playbookTitleMenu.ts` returned
`'clone'` wherever `mayClonePlaybook` allowed it: among the owner's items, and as the only item for
anyone else on the Legal team reading a published playbook. `PlaybookArtifact.tsx` drew it as
"Clone", then "Cloning…", on the canvas and on the link page (both draw this one menu). Before a
clone of the newest version, the owner's unsaved typing was saved first. The claims below quote the
PR's code, which no longer returns `'clone'`.

## 1. The ask
> Remove clone option from here.

(Atlas LB-600, a child of LB-200 "Playbooks QA". The screenshot is the title menu: Rename, Versions,
Clone, Archive, Delete.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-artifact.clone.no-clone-in-title-menu | rule-differs | screen.playbook-artifact.name | the title menu offered Clone to the owner and to Legal readers of a published playbook |

Seeds given to find_touched.py: obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate.r.the-title-menu-has-no-clone | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changes | seed: the new decided rule | t.01 |
| obj-lb-playbook.lb-playbook-duplicate.r.the-owner-saves-before-a-clone | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changes | removed: it was the title menu's Clone | t.02 |
| screen.playbook-artifact.name | screens/part-2-playbooks.md | changes | the gap row: the title menu hangs on the name, and loses Clone | t.01 |
| screen.playbooks-list-screen.duplicate | screens/part-2-playbooks.md | reads | still copies a playbook | t.03 |
| screen.playbook-chat-gate.clone | screens/part-2-playbooks.md | reads | still copies a playbook | t.03 |

## 3. Claims
| id | claim | source |
|---|---|---|
| t.01 | anyone but the owner gets at most Restore version; nobody gets Clone | fe:clavia/playbooks/playbookTitleMenu.ts "if (!s.mine) return restoreVersion ? ['restore-version'] : []" |
| t.02 | the title menu has no Clone item, so no save-before-clone | fe:clavia/playbooks/playbookTitleMenu.ts "No Clone: the PM took it out of the playbook view" |
| t.03 | the list's Duplicate and the chat gate's Clone still make a copy | fe:clavia/playbooks/PlaybookChatGate.tsx "{cloning ? 'Cloning…' : 'Clone'}" |

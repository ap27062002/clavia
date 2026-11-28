---
id: cases.playbook-versions-for-every-editor
kind: cases
slice: slice.playbook-versions-for-every-editor
change: chg.2026-11-28.playbook-versions-for-every-editor
status: draft
---

# Cases: slice.playbook-versions-for-every-editor

## 1. What changes
The playbook title menu offers Versions to every editor, not only the owner and a Legal Admin. Nothing is stored or sent by the menu itself; Restore version calls the same automation as before.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| canvas.set-version | canvas | domain | Versions opens it for every editor | yes |
| obj-lb-playbook.lb-playbook-restore-version | obj-lb-playbook | domain | its menu item is now reachable for a chat editor | yes |

## 3. Ripple rows
None: the change writes nothing, so no link has a ripple to answer.

## 4. Part-way rows
None: no run, queue or membership is touched; a menu already open keeps its items until it is opened again.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: the screen change writes no history row.

## 7. Other rows
| id | case | answer | source |
|---|---|---|---|
| other.1 | the owner opens the title menu | Rename, Versions, as before | fe:clavia/playbooks/playbookTitleMenu.ts "titleMenuItems" |
| other.2 | a chat editor opens it on the newest | Rename, Versions | fe:clavia/playbooks/playbookTitleMenu.ts "titleMenuItems" |
| other.3 | a chat editor opens it on an older version | Versions, Restore version | fe:clavia/playbooks/playbookTitleMenu.ts "titleMenuItems" |
| other.4 | a reader opens it | nothing, as before | fe:clavia/playbooks/playbookTitleMenu.ts "titleMenuItems" |

## 8. Questions
None: the book already decides who may do this (obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore).

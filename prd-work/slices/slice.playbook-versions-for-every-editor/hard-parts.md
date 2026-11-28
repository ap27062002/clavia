---
id: hard-parts.slice.playbook-versions-for-every-editor
kind: hard-parts
slice: slice.playbook-versions-for-every-editor
change: chg.2026-11-28.playbook-versions-for-every-editor
status: done
---

# Hard parts: slice.playbook-versions-for-every-editor

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched controls, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (none; the PM team is the reference) | finders/reference.md | 0 |
| findings | the findings folder | finders/findings.md | 0 |
| scale | read limits in the touched code | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.playbook-versions-for-every-editor-1 | On the full page the header switcher is drawn only for someone who is not an editor. | An editor's only way to an older version is the title menu. | code.1 | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const switcher = versions.length >= 2" | closed: Versions now shows for every editor, so the way is there; the switcher is unchanged | closed |
| hp.playbook-versions-for-every-editor-2 | A Legal Admin is already an editor and already had Versions. | Widening to editor must not change the admin's menu. | code.2 | fe:clavia/playbooks/playbookTitleMenu.ts "(s.editor || s.ownerOrAdmin) && s.hasVersions" | closed: the admin's items are the same (test kept) | closed |
| hp.playbook-versions-for-every-editor-3 | Someone who may only read must not get Restore version. | Restore writes the draft. | code.3 | fe:clavia/playbooks/playbookTitleMenu.ts "const restoreVersion = s.editor && s.viewingOld && !s.archived" | closed: Restore still needs editor; a reader's menu stays empty (test) | closed |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no stored field is touched |
| Scale and read limits | does not apply: the versions list is already read for the page |
| Abuse | does not apply: nothing new is written |
| Who may do it | closed: Versions and Restore version now follow the decided rules screen.playbook-artifact.versions and obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore; no new permission |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | does not apply: no link is touched |
| History that must survive a delete | does not apply: no history row is touched |
| People part way through | does not apply: no run, queue or membership is touched |
| Different behaviour per kind | does not apply: no kind list is read |
| Two things at the same time | does not apply: the restore's own rule (r.two-restores-at-once) is unchanged |
| A trigger or timer that runs twice | does not apply: no trigger or timer is touched |
| Old data and the move to the new rule | does not apply: no stored data moves |

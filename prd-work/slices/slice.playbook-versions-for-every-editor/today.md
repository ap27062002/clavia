---
slice: slice.playbook-versions-for-every-editor
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1375
made_at: 2026-11-28T15:00:00Z
status: draft
slice_kind: bug
---

# Today: a chat editor who is not the owner cannot reach Restore version on the full page

The code was read on origin/main (7cf65fc85).

## 1. The ask
> A chat editor cannot reach Restore version on screen.

(Atlas LB-1375, from the automated QA run of 2026-11-28, case qa.access.playbooks-publish.editor-may-restore.)

| gap id | kind | book id | code does |
|---|---|---|---|
| access:screen.playbook-artifact.versions.chat-editor-has-no-versions | access | screen.playbook-artifact.versions | Versions is offered to the owner and a Legal Admin only |

Seeds: obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft (the ticket's book id), obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore, screen.playbook-artifact.versions, screen.playbook-artifact.restore-version.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | seed: "an owner or an editor restores an older version into the draft" | t.01 |
| obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | the ticket's book id: the restore and its message | t.02 |
| screen.playbook-artifact.versions | screens/part-2-playbooks.md | reads | Versions in the title menu; anyone who may see opens older versions | t.01 |
| screen.playbook-artifact.restore-version | screens/part-2-playbooks.md | reads | Restore version, for every editor | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/playbookTitleMenu.ts | main | main | yes | titleMenuItems: Versions on ownerOrAdmin, Restore version on editor and viewingOld |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | main | main | yes | owner is canEdit (owner, chat editor or Legal Admin); the header switcher shows on the full page only when not owner |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Versions is offered only to the owner or a Legal Admin, so a chat editor on the full page has no way to an older version. | screen.playbook-artifact.versions | fe:clavia/playbooks/playbookTitleMenu.ts "...(s.ownerOrAdmin && s.hasVersions ? (['versions'] as const) : [])," | no |
| t.02 | The restore itself works for a chat editor: a direct call by qa-lawyer-2 wrote v1 into the draft. | obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | fe:clavia/playbooks/playbookTitleMenu.ts "const restoreVersion = s.editor && s.viewingOld && !s.archived" | yes |

## 5. Bug class
Code error: the book is right. Versions in the title menu is now offered to every editor (the owner, a chat editor, a Legal Admin), so a chat editor can open an older version and is then offered Restore version, which already followed editor. Nothing else changes: someone who may only read still switches with the header switcher.

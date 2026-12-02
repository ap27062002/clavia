---
finder: code
slice: slice.playbook-versions-for-every-editor
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | On the full page the header switcher is drawn only for someone who is not an editor. | An editor's only way to an older version is the title menu. | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const switcher = versions.length >= 2" | closed: Versions now shows for every editor, so the way is there; the switcher is unchanged |
| code.2 | A Legal Admin is already an editor and already had Versions. | Widening to editor must not change the admin's menu. | fe:clavia/playbooks/playbookTitleMenu.ts "(s.editor || s.ownerOrAdmin) && s.hasVersions" | closed: the admin's items are the same (test kept) |
| code.3 | Someone who may only read must not get Restore version. | Restore writes the draft. | fe:clavia/playbooks/playbookTitleMenu.ts "const restoreVersion = s.editor && s.viewingOld && !s.archived" | closed: Restore still needs editor; a reader's menu stays empty (test) |

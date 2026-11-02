---
id: dec.2026-11-02.playbook-new-controls-place
kind: decision
title: Change owner and Restore version sit in the playbook's title menu
status: agreed
---

# Change owner and Restore version sit in the playbook's title menu

## 1. Question
The PM asked for a Change owner control and a Restore control on 2026-11-02. She said what each one does, not where it sits on the screen.

## 2. Choice

```decision
id: dec.2026-11-02.playbook-new-controls-place
question: Where do the new Change owner and Restore version controls sit?
options: [both in the playbook's title menu; Change owner in the title menu, and Restore on an older version opened from Versions]
chosen: both in the playbook's title menu
reason: it was the recommended option, and the PM handed the small two-way questions of part-2-playbooks to the recommended option, pm:answers.md "yes, use the recommended option for each of the small two-way questions". Rename, Versions, Clone and Delete already sit in the title menu, so a person looks there first.
door: two-way
decided_by: Saumya Pandey (delegated in chat 2026-11-02); step: recommended
date: 2026-11-02
answers: [q.obj-lb-playbook-new-controls-place]
changes: [obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu, obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu, obj-lb-playbook.change-owner.t.menu-item, obj-lb-playbook.lb-playbook-restore-version.t.menu-item]
may_change_if: people do not find Restore while they look at an older version
```

## 3. Why
What each control does is not in this decision. Change owner follows [dec.2026-11-02.who-may-see-and-change-a-playbook](dec.2026-11-02.who-may-see-and-change-a-playbook.md). Restore follows [dec.2026-11-02.playbook-versions-and-history](dec.2026-11-02.playbook-versions-and-history.md). Neither control is built yet.

---
id: chg.2026-11-28.playbook-versions-for-every-editor
kind: change
title: Every editor reaches Versions in a playbook's title menu
slice: slice.playbook-versions-for-every-editor
status: open
---

# Every editor reaches Versions in a playbook's title menu

## 1. Why
LB-1375 (QA run 2026-11-28): a chat editor could restore through a direct call, but the title menu gave them only Rename, so Restore version was never on screen. The book gives Restore to the owner and every editor. The fix is in app/src only: titleMenuItems offers Versions to every editor.
No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | n/a | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | kept as written; the code now follows it; why: access:screen.playbook-artifact.versions.chat-editor-has-no-versions, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.playbook-versions-for-every-editor
why: the title menu offered Versions to the owner and a Legal Admin only, so a chat editor could not reach Restore version; it now offers Versions to every editor, and the book is kept
decisions: []
added: []
changed: []
removed: []
```

---
id: chg.2026-11-11.obj-lb-playbook-comments-version-on-view
kind: change
title: A playbook's comments panel holds only the version on view
slice: slice.obj-lb-playbook-comments-version-on-view
status: open
---

# A playbook's comments panel holds only the version on view

## 1. Why
LB-602: Nishtha Sharma asked that a playbook's comments panel show only the version whose view is open. Apoorva Ankit chose A on the ticket: the panel and the Comment button's count hold only the version on view. The fix touches app/src only: `fe:clavia/playbooks/PlaybookComments.tsx` and `fe:clavia/artifact/viewers/PlaybookArtifact.tsx`. No backend change; threads keep their version.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the panel and the count hold the version on view only; why: rule-differs:obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view.other-versions-shown, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.obj-lb-playbook-comments-version-on-view
why: the comments panel listed and counted every version's threads
decisions: [dec.2026-11-11.playbook-comments-show-the-version-on-view]
added: []
changed: [obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view · The comments panel holds only the threads of the version on view
**While** a playbook is open on one of its versions, **the system shall** show in its comments panel only the threads left on that version, with no other version's threads shown or listed under another heading, and the Comment button's count **shall** count only that version's unresolved threads; a thread that names no version belongs to the newest version.

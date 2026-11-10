---
id: chg.2026-11-03.playbook-comments-pane-not-ok-answer
kind: change
title: The Playbook comments panel says a read failed, and takes no status-less answer as success
slice: slice.playbook-comments-pane-not-ok-answer
status: open
skill_version: git:none files:e3b0c442
---

# The Playbook comments panel says a read failed, and takes no status-less answer as success

## 1. Why
LB-341: the panel keeps old threads with live buttons after a failed read, and takes an answer with no
status as success. The book had no row for the panel, so it was fixed first
(chg.2026-11-03.playbook-comments-say-a-read-failed, bugs.md, book class).

The fix touches app/src only: `fe:data/playbookComments.ts` (the list read drops old data on an
error or a status-less answer; every write checks `success: true`). `fe:data/callable.ts` is not
changed (h.03). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-comments-panel-says-a-read-failed | changed | part-2-playbooks/obj-lb-playbook/00-about.md | target text kept; the code must follow it; why: rule-differs:screen.playbook-comments-pane.comment.not-ok-answer, d.01 |
| screen.playbook-comments-pane | changed | screens/part-2-playbooks.md | target text kept; the code must follow it; why: rule-differs:screen.playbook-comments-pane.comment.not-ok-answer, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-comments-pane-not-ok-answer
why: the comments panel kept old threads after a failed read and took a status-less answer as success
decisions: [dec.2026-11-03.playbook-comments-say-a-read-failed]
added: []
changed: [obj-lb-playbook.r.the-comments-panel-says-a-read-failed, screen.playbook-comments-pane]
removed: []
```

The rows keep the text chg.2026-11-03.playbook-comments-say-a-read-failed gave them.

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.the-comments-panel-says-a-read-failed · The comments panel says a read failed, and shows no old thread as current
**The system shall** show, in a playbook's comments panel, only the threads of the newest read of Legal Playbook | Comments that answered `success: true`; when a read fails, is refused, or answers with no `success: true`, show "The comments could not be loaded:" with the reason, and no thread from an earlier read, so no old thread's Reply, Resolve, Edit or Delete can be pressed; and take a write (comment, reply, edit, delete, resolve) whose answer has no `success: true` as a failure: a toast says so, the box keeps its words and Delete does not say Thread deleted.

### screens/part-2-playbooks.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.playbook-comments-pane | Playbook comments panel | a side panel beside a playbook in the canvas, opened from the Comment button in its header | fe:clavia/playbooks/PlaybookComments.tsx "export function PlaybookCommentsPane({" |

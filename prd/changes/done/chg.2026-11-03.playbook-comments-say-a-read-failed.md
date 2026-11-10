---
id: chg.2026-11-03.playbook-comments-say-a-read-failed
kind: change
title: The Playbook comments panel says a read failed, and takes no status-less answer as success (LB-341)
status: done
---

# The Playbook comments panel says a read failed, and takes no status-less answer as success (LB-341)

## 1. Why
LB-341 (slice.playbook-comments-pane-not-ok-answer, bug.playbook-comments-pane-not-in-book): the book
had no row for the Playbook comments panel at all. chg.2026-11-02.playbook-comments added no rows
("part-2-playbooks has no pages yet"), and the part was written later without them. So the gap scan's
row rule-differs:screen.playbook-comments-pane.comment.not-ok-answer had nothing in the book to stand
on. Saumya Pandey asked for the fix in LB-341
(`prd-work/pm/request-2026-11-03-lb-341-playbook-comments-failed-read.md`):
dec.2026-11-03.playbook-comments-say-a-read-failed.

This change adds only what LB-341 needs: the panel's screen row, its states, its feature row and the
one rule. The action pages of Legal Playbook | Comments (add, reply, edit, edit a reply, delete,
delete a reply, resolve) are still not written: prd-work/findings.md,
f.playbook-comments-have-no-action-pages.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-comments-panel-says-a-read-failed | added | part-2-playbooks/obj-lb-playbook/00-about.md | the panel shows threads only from a read that answered success true; a failed, refused or status-less read shows the error line and no old thread; a status-less write is a failure |
| screen.playbook-comments-pane | added | screens/part-2-playbooks.md | the panel's screen row, its Normal, Empty, Error and deleted-item states, and its screen cases |
| feat.playbooks-build.scope.comments | added | part-2-playbooks/feature-playbooks-build.md | comments on a playbook are in, as ChargePoint UAT's are |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-comments-say-a-read-failed
why: the comments panel kept old threads with live buttons after a failed read, and took an answer with no status as success; the book had no row for the panel
bug: bug.playbook-comments-pane-not-in-book
decisions: [dec.2026-11-03.playbook-comments-say-a-read-failed]
added: [obj-lb-playbook.r.the-comments-panel-says-a-read-failed, screen.playbook-comments-pane, feat.playbooks-build.scope.comments]
changed: []
removed: []
```

The rows are on their pages.

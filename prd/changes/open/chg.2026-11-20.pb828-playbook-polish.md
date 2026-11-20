---
id: chg.2026-11-20.pb828-playbook-polish
kind: change
title: The book catches up with PR #828 (playbook opening frame, status marks, comment tabs, Publish dialog, share rows)
status: open
---

# The book catches up with PR #828

## 1. Why
PR #828 fixed four UI reports from Saumya's Slack thread (20 Nov) and, in a second round on the
same thread, four more polish items. The book was silent on the looks it changed (a loading
skeleton, status marks, tooltips): nothing it does was decided by a PM, so every changed row
below stays `today` or `ours`, never `decided`. (Send to Clavia, LB-267, the other bug from that
same round, moved to its own change note, chg.2026-11-20.send-to-clavia-open-chat.md, and its own
PR, so it can ship on its own slice.)

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.a-link-opens-one-playbook | changed | part-2-playbooks/obj-lb-playbook/00-about.md | "Opening the playbook…" now names the frame (bar, clause index, sheet) it shows in grey, with no fade-in |
| obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | same: the sheet's own wait shows the frame, shimmering, not a bare line |
| screen.canvas.k.before-first-answer | changed | screens/part-1-chat.md | the docked canvas's playbook wait also shows the frame |
| screen.playbooks-list-screen.status-filter | changed | screens/part-2-playbooks.md | the filter's menu rows now carry the table's own status marks |
| screen.thread-screen.comment | changed | screens/part-1-chat.md | the Comment control's icon is now the bubble-with-lines mark the playbook's and the request's Comment buttons draw, not the prototype's bubble-with-plus |
| Playbook comments panel, Normal | changed | screens/part-2-playbooks.md | the Open/Resolved tabs are now tipped "<Status> threads" on hover |
| screen.url-field | changed | screens/part-2-playbooks.md | the field now shows the whole link, host first, not a bare path |
| screen.url-field.copied-copy-link | changed | screens/part-2-playbooks.md | the control is now an icon, tipped Copy link then Copied, not a labelled button |
| screen.publish-playbook-dialog.publish-changes-publish | changed | screens/part-2-playbooks.md | the held-back tooltip is left out when it would repeat the URL status line |

No row changed for the banner wording ("playbook" not "artifact"): `obj-lb-playbook-version.lb-playbook-publish.t.banner` and `.t.nothing-new` already say "playbook". No row changed for the chat header's divider beside a docked canvas, or for a Share dialog's person row dropping a repeated email: neither had a book row to begin with, so there is nothing to update (pure looks with no existing claim).

## 3. New and changed rows in full

```change
id: chg.2026-11-20.pb828-playbook-polish
why: PR #828 fixed Saumya's Slack reports (20 Nov) on the playbook opening skeleton, the status filter's icons, the chat divider beside a docked canvas, the jump-to-latest dots, and, in its second round, four more polish items (Send to Clavia, the other bug from that round, moved to its own change note and PR)
decisions: []
added: []
changed: [obj-lb-playbook.r.a-link-opens-one-playbook, obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses, screen.canvas.k.before-first-answer, screen.playbooks-list-screen.status-filter, screen.thread-screen.comment, screen.url-field, screen.url-field.copied-copy-link, screen.publish-playbook-dialog.publish-changes-publish]
removed: []
```

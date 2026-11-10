---
who: Saumya Pandey
date: 2026-11-03
kind: request
part: part-2-playbooks
source: Atlas ticket LB-341 "Comments on a Playbook show an error on a failed read, not old threads", created by Saumya Pandey, word for word; built on Sujal Aggarwal's ask to fix it
---

Comments on a Playbook show an error on a failed read, not old threads.

Legal reads and answers comments on a Playbook in a side panel.
When a read fails, the old threads stay on screen as if current, and their buttons still work.

What changes: when a read of the comments fails, the panel says so and stops showing old threads as current.
An answer with no status is not taken as success.

Done when: show threads in the panel, then make the next read fail.
The panel shows an error, not the old threads with live buttons.

Where it stands: the book has no page for Playbook comments yet, so the book needs one first.
Legal Playbook | Comments has no book page and no feature row.
Gap: rule-differs:screen.playbook-comments-pane.comment.not-ok-answer in prd-work/gaps/gaps.json.
Book: legal-comment.

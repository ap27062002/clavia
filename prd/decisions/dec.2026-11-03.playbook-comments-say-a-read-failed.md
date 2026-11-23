---
id: dec.2026-11-03.playbook-comments-say-a-read-failed
kind: decision
title: The Playbook comments panel says a read failed, and never takes an answer with no status as success
status: agreed
---

# The Playbook comments panel says a read failed, and never takes an answer with no status as success

## 1. Question
LB-341 (slice.playbook-comments-pane-not-ok-answer, gap
rule-differs:screen.playbook-comments-pane.comment.not-ok-answer). The comments panel on a playbook
reads its threads through Legal Playbook | Comments when it opens and every 30 seconds after. When a
later read fails, the old threads stay on screen as if current, with Reply, Resolve, Edit and Delete
still live, because the error line is drawn only while there are no threads. An answer with no
`success` field is taken as success, for the read and for every write. What must the panel do?

## 2. Choice

```decision
id: dec.2026-11-03.playbook-comments-say-a-read-failed
question: What does the Playbook comments panel show when a read of the comments fails, and what does it do with an answer that has no status?
options: [an honest panel: a failed read shows the error line and no thread from an earlier read, so no old thread's button can be pressed; a read or a write whose answer has no success true is a failure | today's code: the old threads stay with live buttons after a failed read, and an answer with no success field is taken as success]
chosen: an honest panel: a failed read shows the error line and no thread from an earlier read, so no old thread's button can be pressed; a read or a write whose answer has no success true is a failure
reason: pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md "when a read of the comments fails, the panel says so and stops showing old threads as current", pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md "An answer with no status is not taken as success", pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md "The panel shows an error, not the old threads with live buttons"
door: two-way
decided_by: Saumya Pandey
date: 2026-11-03
answers: []
changes: [obj-lb-playbook.r.the-comments-panel-says-a-read-failed]
may_change_if: the panel gains a way to show old threads marked as not current (greyed, with their buttons off), which the PM may then prefer to an empty panel
```

## 3. Why
**Two-way door.** It changes what one panel draws. No stored field, no send to a person, nobody
part way through, nothing deleted.

**What "stops showing old threads as current" means here.** The data layer keeps the last good
answer beside a new error. The panel draws no thread while the newest read has failed, and the
error line says why. The next read that answers brings the threads back.

**What "no status" means here.** Every answer of Legal Playbook | Comments carries `success`
(be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json "\"success\": true"). An answer
without `success: true` is a failure: the list shows the error line, a write keeps the draft's words
and shows a toast. `unwrap`, which every automation call of the app shares, is not changed by this
decision; the playbook comments check it again on their own.

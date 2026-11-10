---
slice: slice.playbook-comments-pane-not-ok-answer
kind: screen-rows
written_by: test writer (LB-341)
---

# Screen rows: the Playbook comments panel says a read failed

Rule: obj-lb-playbook.r.the-comments-panel-says-a-read-failed (dec.2026-11-03.playbook-comments-say-a-read-failed).
Only the QA playbook "QA LB-279 renamed" (eb-qa-lb-293-stale-tab) is read or commented on.
Not run in a browser on 2026-11-03: the test browser was signed out of localhost, and no
credentials are typed by an agent. The pure logic is proved by unit tests in
app/src/data/playbookComments.test.ts (playbookCommentsRead, playbookCommentAnswer).

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.comments-shown | obj-lb-playbook.r.the-comments-panel-says-a-read-failed | /playbooks/eb-qa-lb-293-stale-tab | open the Comments panel; the list read answers success true with threads | the threads, each with Reply and Resolve | | |
| sr.next-read-fails | obj-lb-playbook.r.the-comments-panel-says-a-read-failed | /playbooks/eb-qa-lb-293-stale-tab | threads are shown; the next list read (the 30 s poll) is made to fail with Playwright's own page.route | The comments could not be loaded: <reason>; no thread, no Reply or Resolve | | |
| sr.read-no-status | obj-lb-playbook.r.the-comments-panel-says-a-read-failed | /playbooks/eb-qa-lb-293-stale-tab | the list read answers with rows and no success field | The comments could not be loaded: These comments could not be read.; no thread | | |
| sr.write-no-status | obj-lb-playbook.r.the-comments-panel-says-a-read-failed | /playbooks/eb-qa-lb-293-stale-tab | type a comment, press Comment; the add answers with no success field | a toast The comment was not saved.; the box keeps the words | | |

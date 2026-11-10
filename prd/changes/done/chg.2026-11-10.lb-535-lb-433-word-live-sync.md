---
id: chg.2026-11-10.lb-535-lb-433-word-live-sync
kind: change
title: With the Clavia pane open in Word, Word and the request page meet in seconds, for the words and for comment changes (LB-535, LB-433)
slice: slice.legal-document-word-live-sync
status: done
---

# With the Clavia pane open in Word, Word and the request page meet in seconds (LB-535, LB-433)

## 1. Why
Apoorva Ankit asked on LB-535 and LB-433 for Word and the app to meet in under 10 seconds, for the
words and for comment changes (pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md "make it even less than 10s").
SharePoint and Word for the web write the file about once a minute, so the developers met it inside
Word, through the Clavia pane, and the request page asks for a sync every 2 seconds while Word has
the document. Whose name is on what the pane writes into Word is a one-way door, asked back to her.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | added | part-4-requests/legal-document/edit-in-place.md | the pane sends Word's words a second after typing stops and writes the page's changes every 2 s |
| legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | added | part-4-requests/legal-document/edit-in-place.md | the page asks Sync Now every 2 s while the document is open in Word |
| legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name | added | part-4-requests/legal-document/edit-in-place.md | unknown: whose name is on what the pane writes into Word |
| legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways | added | part-4-requests/legal-document/edit-in-place.md | the example of the three rules |
| q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | added | part-4-requests/legal-document/edit-in-place.md | asked: is the Word user's name on the pane's writes acceptable |
| legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | added | part-4-requests/legal-comment/sync-comment.md | comment changes cross both ways every 2 s while the pane is open |
| legal-comment.sync-comment.x.with-the-pane-open-a-reply-reaches-word-in-seconds | added | part-4-requests/legal-comment/sync-comment.md | its example |
| legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways | changed | part-4-requests/legal-comment/sync-comment.md | one sentence added: with the pane open the change crosses in seconds |
| dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open | added | decisions | the PM's bound, met through the pane |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.lb-535-lb-433-word-live-sync
why: the PM asked for Word and the app to meet in under 10 seconds, for the words and for comment changes; the Clavia pane in Word meets it while it is open
decisions: [dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open]
added: [legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds, legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open, legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name, legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways, q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name, legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds, legal-comment.sync-comment.x.with-the-pane-open-a-reply-reaches-word-in-seconds]
changed: [legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways]
removed: []
```

The rows in full are on their pages: part-4-requests/legal-document/edit-in-place.md (sections 2, 3
and 8) and part-4-requests/legal-comment/sync-comment.md (sections 2 and 3).

---
id: chg.2026-11-14.word-people-are-app-users
kind: change
title: A Word comment's author and @mentions are the app users they match
slice: slice.legal-comment-word-people-are-app-users
status: open
---

# A Word comment's author and @mentions are the app users they match

## 1. Why
LB-506: every Word comment read since 2026-11-02 stored its author as an outside person and named nobody with
its @mentions, because the user search behind the matcher found nobody inside a run. The PM: "no marking , yes".
The fix is in `Legal Document | Word Comments` (n_jbqw0, n_g67ih, n_1m5rp, n_w4ypr), prepared in the export and
not yet deployed.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user | added | part-4-requests/legal-comment/sync-comment.md | the candidates are the name search's users and the request's own people; a thread stored external is put right on the next read |
| legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches | added | part-4-requests/legal-comment/sync-comment.md | email, exact full name, then a first name only within the request's people; shared means nobody |
| legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name | added, unknown | part-4-requests/legal-comment/sync-comment.md | open: q.legal-comment-word-author-unknown-email |
| legal-comment.sync-comment.r.a-thread-stored-external-is-rematched-on-the-next-read | added, unknown | part-4-requests/legal-comment/sync-comment.md | open: q.legal-comment-word-rematch-stored-threads; the step ships with it off |
| q.legal-comment-word-people-are-app-users | added, answered | part-4-requests/legal-comment/sync-comment.md | the LB-506 question and her answer |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.word-people-are-app-users
why: the Word comment matcher had nobody to match against; the PM chose that Word people are matched to app users
decisions: [dec.2026-11-14.word-people-are-app-users]
added: [legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user, legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches, legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name, legal-comment.sync-comment.r.a-thread-stored-external-is-rematched-on-the-next-read]
changed: []
removed: []
```

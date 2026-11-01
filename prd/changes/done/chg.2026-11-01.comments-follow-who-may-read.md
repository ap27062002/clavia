---
id: chg.2026-11-01.comments-follow-who-may-read
kind: change
title: Comments show and allow only what the person may do
status: done
---

# Comments show and allow only what the person may do

## 1. Why
The Clavia Word Comments hand-off (1 Nov 2026) put the comment rule
(legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned) on the server: legal starts,
replies to, resolves and reopens any thread; anyone else reads and replies only to threads that
mention them or that they wrote, and resolves or reopens only their own. The app drew every
control for everyone, and the requester view showed no comments at all. Now the comments pane draws
+ Comment and the Comment on selected text for legal only, Reply only where the person may reply,
and the tick and status only where the person may change them; the requester view lists the
comments that mention them, with a reply box; a thread from Word is tagged External; and the
comments are read again after an upload. Legal is the Legal or Admin app role, on the screen and
in the automations (Harshal Kotti, 2026-11-01). Fixing the server half found that every gated read
refused a requester who holds only the Default role, and that three of them never found the Legal
role (prd-work/findings.md, 2026-11-01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned | changed | part-4-requests/legal-comment/00-about.md | built; prose says what was missing |
| legal-comment.x.a-mention-is-what-lets-the-requester-read-a-comment | changed | part-4-requests/legal-comment/00-about.md | then-lines say what happens now |
| screen.request-page.comments-toggle | added | screens/part-4-requests.md | the pane lists only what the person may read |
| screen.request-page.comment-add | added | screens/part-4-requests.md | legal only |
| screen.request-page.comment-on-selection | added | screens/part-4-requests.md | legal only |
| screen.request-page.comment-reply | added | screens/part-4-requests.md | legal, or a mention or own thread |
| screen.request-page.comment-status | added | screens/part-4-requests.md | legal, or own thread |
| screen.requester-portal.comment-reply | added | screens/part-4-requests.md | the requester view's comments |

## 3. New and changed rows in full

```change
id: chg.2026-11-01.comments-follow-who-may-read
why: the comment controls follow who may read and change a comment, on the screen and on the server
decisions: []
added: [screen.request-page.comments-toggle, screen.request-page.comment-add, screen.request-page.comment-on-selection, screen.request-page.comment-reply, screen.request-page.comment-status, screen.requester-portal.comment-reply]
changed: [legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned, legal-comment.x.a-mention-is-what-lets-the-requester-read-a-comment]
removed: []
```

See the pages named above.

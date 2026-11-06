---
id: chg.2026-11-06.lb-523-requester-view
kind: change
title: The requester view names who is signed in and holds comments under Messages; the assignee's reply is asked (LB-523)
status: done
---

# The requester view names who is signed in and holds comments under Messages; the assignee's reply is asked (LB-523)

## 1. Why
Apoorva Ankit reported three things on LB-523 (`prd-work/pm/request-2026-11-07-lb-523-requester-view.md`).

1. The banner said "Signed in as <the submitter>" whoever was signed in. A code error: the line copied the prototype, whose only viewer is the submitter, and the book says the view is also opened by legal previewing it and by stakeholders. It now names the session's own person.
2. Comments and messages were two sections. A code error: legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags already said the messages column holds the lines and the doc comments a reader is tagged in, together. They are now one Messages list, newest first. Nothing new is read, so nobody sees more than before.
3. A tagged or assigned Non-Legal person could not reply. A book miss for the assignee: the book gave sight and reply to a mention only, and said nothing of an assignee who is not named. The PM's words report the problem but do not say the assignee should read a thread nobody named them in, and that is a privacy and permission door, so it is asked (q.legal-comment-a-non-legal-assignee-may-reply, recommended: assigning also @mentions them, so the mention stays the one grant) and nothing is built for it. A second reason a tagged person can be refused, a doc-comment tag outside the deal team, is asked too (q.legal-comment-a-doc-comment-tag-outside-the-deal-team). The server half of each option is f.a-non-legal-assignee-cannot-reach-their-thread. The step that should have caught it: writing who-may for legal-comment.f.assignee once v15 split the assignee from the mention.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-comment.r.a-non-legal-assignee-may-read-and-reply | added | part-4-requests/legal-comment/00-about.md | unknown: whether the assignee may read and reply waits on the PM |
| q.legal-comment-a-non-legal-assignee-may-reply | added | part-4-requests/legal-comment/00-about.md | the PM question for it |
| q.legal-comment-a-doc-comment-tag-outside-the-deal-team | added | part-4-requests/legal-comment/00-about.md | the PM question on a doc-comment tag off the deal team |
| legal-comment.x.a-non-legal-assignee-replies | added | part-4-requests/legal-comment/00-about.md | its example, both answers |
| screen.requester-portal.signed-in-as | added | screens/part-4-requests.md | the banner names the signed-in person |
| screen.requester-portal.comment-reply | changed | screens/part-4-requests.md | under Messages |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.lb-523-requester-view
why: the PM reported the requester view's banner, its two sections and that a tagged or assigned person cannot respond, on LB-523
decisions: []
added: [legal-comment.r.a-non-legal-assignee-may-read-and-reply, legal-comment.x.a-non-legal-assignee-replies, q.legal-comment-a-non-legal-assignee-may-reply, q.legal-comment-a-doc-comment-tag-outside-the-deal-team, screen.requester-portal.signed-in-as]
changed: [screen.requester-portal.comment-reply]
removed: []
```

---
id: chg.2026-11-10.lb-523-reply-reach
kind: change
title: The person who asked can answer legal's messages, legal's tags in a reply reach their person, and a comment asks before tagging someone off the deal team (LB-523)
slice: slice.legal-comment-lb-523-reply-reach
status: done
---

# The person who asked can answer legal's messages, legal's tags in a reply reach their person, and a comment asks before tagging someone off the deal team (LB-523)

## 1. Why
Part 3 of LB-523: a tagged or assigned Non-Legal person could not respond. Apoorva Ankit answered both questions of slice.legal-comment-lb-523-requester-view with yes on 2026-11-06 (assigning a Non-Legal person tags them; a doc-comment tag off the deal team asks legal to add them first). PR #420 built the server half: Add Note v7 takes the submitter's answer to legal's message, and Change Comment v18 stores legal's tags in a reply and tags a Non-Legal assignee. This change records her answers and makes the app match: a Reply under legal's message for the person who asked, the reply box sending legal's tags, and the note box's deal-team step for comments. It touches who may see a request (a permission and privacy door), decided by the PM.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-comment.r.a-non-legal-assignee-may-read-and-reply | changed | part-4-requests/legal-comment/00-about.md | unknown to decided: assigning a Non-Legal person tags them |
| q.legal-comment-a-non-legal-assignee-may-reply | changed | part-4-requests/legal-comment/00-about.md | answered |
| q.legal-comment-a-doc-comment-tag-outside-the-deal-team | changed | part-4-requests/legal-comment/00-about.md | answered |
| legal-comment.x.a-non-legal-assignee-replies | changed | part-4-requests/legal-comment/00-about.md | the answered case |
| legal-comment.r.a-tag-in-legals-reply-is-a-mention | added | part-4-requests/legal-comment/00-about.md | legal's tags in a reply join the thread's mentions |
| legal-comment.x.ana-tags-mei-in-a-reply | added | part-4-requests/legal-comment/00-about.md | its example |
| legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | added | part-4-requests/legal-comment/00-about.md | the note box's step, for comments |
| legal-comment.x.ana-tags-priya-off-the-deal-team | added | part-4-requests/legal-comment/00-about.md | its example |
| legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | added | part-4-requests/legal-activity/legal-intake-add-note.md | the submitter answers legal's message under it |
| legal-activity.legal-intake-add-note.x.roger-answers-legals-message | added | part-4-requests/legal-activity/legal-intake-add-note.md | its example |
| q.legal-comment-threads-assigned-before-the-tag | added | part-4-requests/legal-comment/00-about.md | asked: are threads assigned before the tag tagged now |
| dec.2026-11-06.a-non-legal-assignee-is-tagged | added | decisions | the PM's first yes |
| dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them | added | decisions | the PM's second yes |
| screen.requester-portal.line-reply | added | screens/part-4-requests.md | the Reply under a line |
| screen.request-page.comment-add-to-deal-team | added | screens/part-4-requests.md | the dialog |
| screen.request-page.comment-reply | changed | screens/part-4-requests.md | sends legal's tags |
| screen.requester-portal.comment-reply | changed | screens/part-4-requests.md | an assignee is named |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.lb-523-reply-reach
why: the PM answered the two LB-523 questions with yes, and PR #420 built the server half; the app and the book follow
decisions: [dec.2026-11-06.a-non-legal-assignee-is-tagged, dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them]
added: [legal-comment.r.a-tag-in-legals-reply-is-a-mention, legal-comment.x.ana-tags-mei-in-a-reply, legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them, legal-comment.x.ana-tags-priya-off-the-deal-team, q.legal-comment-threads-assigned-before-the-tag, legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message, legal-activity.legal-intake-add-note.x.roger-answers-legals-message, screen.requester-portal.line-reply, screen.request-page.comment-add-to-deal-team]
changed: [legal-comment.r.a-non-legal-assignee-may-read-and-reply, q.legal-comment-a-non-legal-assignee-may-reply, q.legal-comment-a-doc-comment-tag-outside-the-deal-team, legal-comment.x.a-non-legal-assignee-replies, screen.request-page.comment-reply, screen.requester-portal.comment-reply]
removed: []
```

The rows in full are on their pages: part-4-requests/legal-comment/00-about.md (section 9),
part-4-requests/legal-activity/legal-intake-add-note.md, and screens/part-4-requests.md (Request page and Requester view).

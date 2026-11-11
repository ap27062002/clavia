---
id: chg.2026-11-11.chat-thread-comments-delete-icon
kind: change
title: A chat comment's delete is the comments' trash icon
slice: slice.chat-thread-comments-delete-icon
status: open
skill_version: git:none files:e3b0c442
---

# A chat comment's delete is the comments' trash icon

## 1. Why
LB-589: in a chat's Comments panel a comment's own delete was the word Delete in grey text, where the
other comment panes show a trash can. The book row is right and keeps its text; the code follows the
other panes. The fix touches app/src only: `fe:clavia/chat/ChatComments.tsx`, `fe:clavia/clavia.css`,
and `fe:clavia/intake/CommentsPane.tsx` (the icon is exported). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.thread-screen.comment | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: rule-differs:screen.thread-screen.comment.delete-icon, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.chat-thread-comments-delete-icon
why: a chat comment's delete was a word, not the comments' trash icon
decisions: []
added: []
changed: [screen.thread-screen.comment]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.thread-screen.comment | Comment, the prototype's speech bubble with a plus | the header, on a chat that has been saved, beside Share | no action: the book has no comment action page yet. It opens the Comments panel beside the conversation: the chat's members counted, every comment oldest first, and a box to add one that is shut for anyone the chat gives no COMMENT (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/ChatComments.tsx "aria-pressed={open}" |

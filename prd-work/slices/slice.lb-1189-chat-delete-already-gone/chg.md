---
id: chg.2026-11-30.lb-1189-chat-delete-already-gone
kind: change
title: A delete of a chat that is already gone says so and leaves the conversation
slice: slice.lb-1189-chat-delete-already-gone
status: open
---

# A delete of a chat that is already gone says so and leaves the conversation

## 1. Why
A chat's row can stand in the rail or on the History page after another tab has already deleted that
conversation. Pressing Delete on it again came back as a failure, and the person was shown the
platform's raw failure line — an internal URL and a request id — instead of what happened. The book's
row said what a delete that goes through does, and never what happens when the chat it was aimed at
is already gone (Atlas LB-1189). Engineering decided the ending on 2026-11-30, recorded as
dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so: both delete paths read the chat again by
the id they were aimed at, and when that read lands and finds no case, they say This chat is already
gone., read every list again and move off the conversation. The same question is the open
conversation's own title-menu Delete on the playbook, request and home chats, so one rule covers
both paths. The fix is in app/src only; no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.deleting-a-listed-chat-is-for-ever | changed | part-1-chat/chat-thread/00-about.md | the rule's sentence gains the already-gone ending, the same question for the open conversation's own title-menu Delete, and the id-captured read behind it; the code now follows it; why: rule-differs:chat-thread.r.deleting-a-listed-chat-is-for-ever.lb-1189, d.01, t.01, t.02 |
| screen.delete-chat.confirm | changed | screens/part-1-chat.md | the control says the same for a row's Delete and for the open conversation's title-menu Delete, and says This chat is already gone. and the leaving when the chat is already gone; why: rule-differs:chat-thread.r.deleting-a-listed-chat-is-for-ever.lb-1189, d.01, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1189-chat-delete-already-gone
why: a delete of a chat another tab already deleted showed the platform's raw failure line; the book now says what it says and does, and the code follows it
decisions: [dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so]
added: []
changed: [chat-thread.r.deleting-a-listed-chat-is-for-ever, screen.delete-chat.confirm]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.deleting-a-listed-chat-is-for-ever · Delete chat erases the conversation and its messages for good, and an already-gone chat is said to be gone
**When** somebody confirms `Delete chat` on a listed conversation — the question reads `This will permanently delete this chat and its messages. This can’t be undone.`, and the same question is the open conversation's own title-menu Delete on the playbook, request and home chats — **the system shall** delete the platform case behind it, say `Chat deleted.`, read every list again, and, when it was deleted from the rail while it was the conversation on screen, move to New Chat; when the delete comes back as a failure and a read of that chat finds no case, because another tab deleted it first, **the system shall** say `This chat is already gone.` instead, read every list again and move off the conversation, while a read that finds the chat, or one that fails, **shall** leave the platform's own failure sentence; Cancel, Escape or a click outside the question **shall** delete nothing.

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.delete-chat.confirm | Delete, drawn as a danger button, under the title Delete chat and the line This will permanently delete this chat and its messages. This can’t be undone. | the foot of the question, on the right | no action: deletes the platform case behind the listed conversation for good, says Chat deleted. and reads the lists again, and, when the chat is already gone, says This chat is already gone., reads the lists again and moves off it, the same for a row's Delete and for the open conversation's own title-menu Delete (chat-thread.r.deleting-a-listed-chat-is-for-ever, dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so). No action page of this book describes the platform case's delete | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/history/chatRowActions.tsx "await actions.remove(caseId)" · fe:clavia/chat/caseControls.tsx "await actions.remove(caseId)" |

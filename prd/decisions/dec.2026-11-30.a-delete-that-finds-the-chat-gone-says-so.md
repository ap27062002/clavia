---
id: dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so
kind: decision
title: A delete that finds the chat already gone says so, reads the lists again and leaves it
status: agreed
---

# A delete that finds the chat already gone says so, reads the lists again and leaves it

## 1. Question
A chat's row can stand in the rail or on the History page after another tab has already deleted that
conversation. Pressing Delete on it again comes back as a failure, and what the person is shown is the
platform's raw failure line — an internal URL and a request id — instead of what happened. The book's
row `chat-thread.r.deleting-a-listed-chat-is-for-ever` said what a delete that goes through does, and
never what happens when the conversation it was aimed at is already gone. Atlas LB-1189 was filed as
an open question on that alone: what does the screen say?

## 2. Choice

```decision
id: dec.2026-11-30.a-delete-that-finds-the-chat-gone-says-so
question: When a chat's delete comes back as a failure because the chat was already deleted elsewhere, what does the screen say and do?
options: [read that chat again by its id, and when the read lands and finds no case say This chat is already gone., read every list again and move off the conversation; show the platform's own failure sentence, which names an internal URL and a request id; say nothing and read the lists again, so the stale row goes with the next read]
chosen: read that chat again by its id, and when the read lands and finds no case say This chat is already gone., read every list again and move off the conversation
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1189: the row's stale state means the chat is gone, not that the delete was refused, and the PM's own answer of 2026-11-02 says wherever a screen shows a linked thing that went it shows a plain deleted state, never a blank or a crash (pm:answers.md "show a plain deleted state, never a blank or a crash"). The read decides which ending it is: a read that finds the chat, or one that fails, keeps the platform's sentence, so a real refusal is not dressed up as a gone chat.
door: two-way
decided_by: Harshal Kotti (engineering)
date: 2026-11-30
answers: []
changes: [chat-thread.r.deleting-a-listed-chat-is-for-ever, screen.delete-chat.confirm]
may_change_if: the PM wants the already-gone ending to move the person anywhere other than off the conversation, or wants no read at all and the platform's sentence kept
```

## 3. Why
Engineering decided this for engineering on 2026-11-30 for Atlas LB-1189. Nothing about the delete
itself changes: the same platform call, the same conversation and messages erased for good, settled by
the PM's answer to `q.chat-history-delete-is-permanent` on 2026-11-18. What changes is one line on the
screen and what the screen does after it.

**It is two-way.** Nothing new is stored, nothing is deleted that was not already gone, nothing is
sent to anybody outside the app, no run or queue has a person inside it, and no right of any person
moves: the read is one more read of a chat the person could already read, and the words are a
sentence. Going back is a code change with nothing lost.

**The read is what tells the two endings apart.** A refused delete and a delete of a chat another tab
already took both come back as a failure. Only a second read of that chat separates them: a read that
lands and answers no case means the chat is gone, and anything else — a case answered, or a read that
itself fails — means the platform's own sentence stands, which is the refusal a person may really
have earned.

**Both delete paths.** The row menu's Delete, used by the rail and the History page
(`fe:clavia/history/chatRowActions.tsx "await actions.remove(caseId)"`), and the open conversation's
own title-menu Delete on the playbook, request and home chats
(`fe:clavia/chat/caseControls.tsx "await actions.remove(caseId)"`), say the same line and do the
same three things. The id each was aimed at is captured when the question is confirmed, because the
question closes itself as the delete starts.

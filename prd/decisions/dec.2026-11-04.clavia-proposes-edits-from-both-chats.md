---
id: dec.2026-11-04.clavia-proposes-edits-from-both-chats
kind: decision
title: Clavia proposes edits to a request's document from both chats, as tracked changes legal settles
status: agreed
---

# Clavia proposes edits to a request's document from both chats, as tracked changes legal settles

## 1. Question
Show changes lists the changes an agent made, with Accept and Reject. From which chat may Clavia
change a request's document, and how do its words arrive?

## 2. Choice

```decision
id: dec.2026-11-04.clavia-proposes-edits-from-both-chats
question: From which chats may Clavia propose edits to a request's document?
options: [both: the request page's Ask chat and the main New Chat, always as tracked changes in Clavia's name that legal accepts or rejects (recommended) | the request page's Ask chat only | none]
chosen: both: the request page's Ask chat and the main New Chat, always as tracked changes in Clavia's name that legal accepts or rejects (recommended)
reason: Vinay Khatri on 2026-11-04, pm:answers.md "Both: Clavia may propose edits to a request's document from the request page's Ask chat and from the main New Chat"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-04
answers: [q.legal-document-chat-edits-which-chats]
changes: [legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats, legal-document.propose-edits-by-chat~legal-document.l.artifact]
may_change_if: the PM team limits chat edits to one chat
```

## 3. Why
**One-way door.** An agent changes the words of a legal document. It never changes them outright:
its words arrive as tracked changes in its own name, and only the legal side accepts them
(dec.2026-11-04.tracked-changes-are-saved-with-the-document). Not built yet: it needs a new
automation and a tool on Clavia's agent.

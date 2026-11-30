---
id: dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation
kind: decision
title: A document the main chat drafts from a template stays beside the conversation, kept in History, linked to no request and not put in the Repository
status: agreed
---

# A document the main chat drafts from a template stays beside the conversation, kept in History, linked to no request and not put in the Repository

## 1. Question
Since dec.2026-11-30.the-main-chat-may-draft-from-a-published-template, Clavia's chat drafts from published templates too. Intake's draft becomes the request's document, but a chat has no request. What does the chat's draft become, and where is it kept? (q.chat-job-draft-from-a-template-what-it-writes, LB-1584.)

## 2. Choice

```decision
id: dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation
question: When the main chat drafts a document from a published template, what does the draft become and where is it kept?
options: [a document beside the conversation, kept with the conversation in History, linked to no request and not put in the Repository | the chat also starts a request, and the draft becomes that request's first document, as Intake's is | a document beside the conversation, and the person may save it to the Repository from there]
chosen: a document beside the conversation, kept with the conversation in History, linked to no request and not put in the Repository
reason: Hitansh Chandra, for the PM team, on LB-1584 on 2026-11-30, pm:answers.md "a document beside the conversation, kept with the conversation in History, linked to no request and not put in the Repository"
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: [q.chat-job-draft-from-a-template-what-it-writes]
changes: [kind.chat-job.draft-from-a-template, feat.chat-flows.scope.job-draft-from-a-template]
may_change_if: the PM team wants a chat's draft to start a request, or to be saved to the Repository
```

## 3. Why
On LB-1584 Hitansh Chandra picked option A, the recommended one. It is one-way: it decides where a drafted document is stored and who can reach it.

What it changes:
- **The draft is a document beside the conversation.** The Draft from a template job (kind.chat-job.draft-from-a-template) ends in the document editor beside the chat, as the Chat PRD's job list says, and the document is kept with the conversation in History, as the old Use Template page's Create Draft kept it.
- **It is linked to no request.** The chat starts no request, so no request's documents, thread or count change, and no routing runs.
- **It is not put in the Repository.** Nothing the chat drafts from a template becomes a Repository document, and the person is offered no save to the Repository from there (option C lost).

How the draft's blanks are filled was asked beside it (q.chat-job-draft-from-a-template-how-blanks-are-filled, two-way) and answered the same day by Hitansh Chandra: Clavia fills only what the person states in the chat or what an attached precedent says, never a guess, leaves the rest as their bracketed names and says which are still empty (pm:answers.md "Clavia fills only what the person states in the chat or what an attached precedent says, never a guess").

With both answered, the job no longer waits on a PM answer. Its action page is not written yet: who may, history, privacy and the other cases are the book's next work for feat.chat-flows.scope.job-draft-from-a-template, and any fact that needs the PM there becomes a question then.

---
id: book.answer-legal-request-route-teams-chat-reply
kind: generated
title: What happens when someone does this: Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to
status: generated
---

# What happens when: Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to

Action `legal-request.route-teams-chat-reply`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/route-teams-chat-reply.md](../part-4-requests/legal-request/route-teams-chat-reply.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Hear each new message on Teams.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A 1:1 chat in Teams has no threads. So to answer about a
request there, the requester uses Teams' Reply on one of Clavia's messages about that request: the
request-created card, an update, or legal's message. This run finds the request that message is
about and hands the reply on as an answer in that request's conversation: to
legal-activity.take-channel-reply, or to legal-request.answer-update-ask when it asks for an update.
In a 1:1 chat the card and any reply to it stay joined to the request
(legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat). It writes
nothing itself.

(from [part-4-requests/legal-request/route-teams-chat-reply.md](../part-4-requests/legal-request/route-teams-chat-reply.md))

## 2. Rules it follows

#### legal-request.route-teams-chat-reply.r.a-reply-goes-to-that-messages-request · A Teams Reply on one of Clavia's messages goes to that message's request
**When** the requester uses Teams' Reply on one of Clavia's messages about a request in their 1:1 chat with Clavia, **the system shall** take the reply as an answer on that message's request, as a reply to the request's post is taken in a channel.
- Status: decided.
- Example legal-request.route-teams-chat-reply.x.priya-replies-to-the-card: Given Priya's 1:1 chat with Clavia holds the request-created cards of RQ-2301 and RQ-2302; Sam asked on RQ-2302 "Which entity signs?". When Priya uses Reply on Sam's message and writes "Acme Ltd". Then her line goes to RQ-2302 only, and Clavia confirms in the chat that it was passed on (legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams); read back: RQ-2302's Activity shows "Acme Ltd" marked as from Teams; RQ-2301's Activity holds no new line.

#### legal-request.route-teams-chat-reply.r.two-requests-in-one-chat · Two requests in one 1:1 chat stay apart
**When** the requester has two or more requests joined to their 1:1 chat with Clavia, **the system shall** send each Reply only to the request of the message it replies to.
- Status: decided.
- Example legal-request.route-teams-chat-reply.x.priya-replies-to-the-card: Given Priya's 1:1 chat with Clavia holds the request-created cards of RQ-2301 and RQ-2302; Sam asked on RQ-2302 "Which entity signs?". When Priya uses Reply on Sam's message and writes "Acme Ltd". Then her line goes to RQ-2302 only, and Clavia confirms in the chat that it was passed on (legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams); read back: RQ-2302's Activity shows "Acme Ltd" marked as from Teams; RQ-2301's Activity holds no new line.

#### legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply · A message in the 1:1 chat that is not a Reply on a message about a request
**When** the requester, with a request joined to their 1:1 chat with Clavia, writes there without using Reply a message that does not read as a new ask, or replies to a message of Clavia's that is about no request, **the system shall** ask in the chat which request it is for, and bring nothing in on any request until they name one; a message that reads as a new ask, or from a person with no request joined to the chat, is legal-request.route-teams-chat-reply.r.a-new-ask-in-the-chat.
- Status: decided.
- Example legal-request.route-teams-chat-reply.x.priya-writes-without-reply: Given Priya's 1:1 chat holds the cards of RQ-2301 and RQ-2302. When Priya writes "Acme Ltd" in the chat without using Reply. Then Clavia asks her in the chat which request it is for; read back: neither RQ-2301's nor RQ-2302's Activity holds a new line until she names one.

#### legal-request.route-teams-chat-reply.r.a-new-ask-in-the-chat · A message in the 1:1 chat that reads as a new ask, or from a person with no request there
**When** the person writes in their 1:1 chat with Clavia, without using Reply, a message that reads as a new ask, or has no request joined to the chat, **the system shall** read it as a new ask (legal-request.read-channel-ask), and **shall not** ask which request it is for or bring it in on any request.
- Status: decided.
- Example legal-request.route-teams-chat-reply.x.priya-asks-something-new: Given Priya's 1:1 chat holds RQ-2302's card. When Priya writes "Can we share pricing under the Acme NDA?" in the chat without using Reply. Then it is read as a new ask, and Clavia does not ask which request it is for; read back: RQ-2302's Activity holds no new line.

#### legal-request.route-teams-chat-reply.r.a-reply-on-a-gone-request · A Reply on a message whose request is gone brings nothing in
**If** the request the replied-to message is about has been deleted, **then the system shall** bring nothing in and send no reply.
- Status: decided.
- Example legal-request.route-teams-chat-reply.x.the-request-is-gone: Given RQ-2305's card is in Priya's 1:1 chat, and a legal admin has deleted RQ-2305. When Priya uses Reply on that card and writes "any news?". Then nothing is brought in and Clavia does not reply; read back: the Intake list still has no RQ-2305.
- Example legal-request.route-teams-chat-reply.x.priya-replies-to-the-card: Given Priya's 1:1 chat with Clavia holds the request-created cards of RQ-2301 and RQ-2302; Sam asked on RQ-2302 "Which entity signs?". When Priya uses Reply on Sam's message and writes "Acme Ltd". Then her line goes to RQ-2302 only, and Clavia confirms in the chat that it was passed on (legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams); read back: RQ-2302's Activity shows "Acme Ltd" marked as from Teams; RQ-2301's Activity holds no new line.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, it writes nothing; a hand-on that fails leaves the reply unread, as a second delivery is (legal-request.listen-to-teams.r.hears-nothing-twice).
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-request.route-teams-chat-reply.r.a-reply-on-a-gone-request](../part-4-requests/legal-request/route-teams-chat-reply.md) · A Reply on a message whose request is gone brings nothing in (decided).
- **empty-input**: [legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply](../part-4-requests/legal-request/route-teams-chat-reply.md) · A message in the 1:1 chat that is not a Reply on a message about a request (decided).
- **outside**: [legal-request.route-teams-chat-reply.r.a-reply-goes-to-that-messages-request](../part-4-requests/legal-request/route-teams-chat-reply.md) · A Teams Reply on one of Clavia's messages goes to that message's request (decided).
- **outside-must-not-hold**: n/a, it sends nothing out; the confirm is legal-activity.take-channel-reply's.
- **outside-value**: [legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps](../part-4-requests/legal-request/save-channel-thread.md) · What the thread map keeps for a request joined to a 1:1 chat (unknown; open: q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat).
- **part-done**: n/a, it writes nothing; it hands one reply on.
- **read-cap**: n/a, it looks up the one request the replied-to message is about.
- **same-time**: [legal-activity.take-channel-reply.r.a-line-comes-in-once](../part-4-requests/legal-activity/take-channel-reply.md) · The same message delivered twice comes in once (unknown; open: q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds).
- **scope**: [legal-request.route-teams-chat-reply.r.two-requests-in-one-chat](../part-4-requests/legal-request/route-teams-chat-reply.md) · Two requests in one 1:1 chat stay apart (decided).
- **time**: n/a, a Reply on an old message goes to its request whenever it is written, while the request exists.
- **who-may**: n/a, a 1:1 chat holds only the requester and Clavia, so every Reply in it is the requester's.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.listen-to-teams.r.hears-nothing-twice](../part-4-requests/legal-request/listen-to-teams.md) · A message Teams sends twice is handed on once (unknown; open: q.legal-request-channel-a-second-delivery).
- [legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps](../part-4-requests/legal-request/save-channel-thread.md) · What the thread map keeps for a request joined to a 1:1 chat (unknown; open: q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat).
- [legal-activity.take-channel-reply.r.a-line-comes-in-once](../part-4-requests/legal-activity/take-channel-reply.md) · The same message delivered twice comes in once (unknown; open: q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds).

## 10. Open questions on the way

- [q.legal-request-channel-what-the-thread-link-holds](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, open): Which keys does the request's thread map hold for each channel? The store declares none (q.legal-request-undeclared-json-shapes was left to the developers). A reply needs, on Slack, the team, the channel and the thread's time; on Teams, the team, the channel or chat and the message id; on mail, the mailbox, the conversation or thread id and the message id. If no answer: wait.
- [q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, open): A Teams 1:1 chat has no threads, and one chat may hold several requests. To send a Reply on one of Clavia's messages to its request, what does the request's thread map keep? If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-teams-a-chat-message-that-is-no-reply](../part-4-requests/legal-request/route-teams-chat-reply.md) (two-way door, answered): In a 1:1 chat the requester answers about a request with Teams' Reply on one of Clavia's messages. What is a message written in that chat without Reply, or a Reply on a message of Clavia's that is about no request? If no answer: a new message to Clavia, read as any new ask in the 1:1 chat.
- [q.legal-request-teams-a-new-ask-in-the-1-1-chat](../part-4-requests/legal-request/route-teams-chat-reply.md) (two-way door, answered): Clavia now asks which request a 1:1 chat message without Reply is for. But a message in the 1:1 chat is also a way to ask something new (legal-request.notice-channel-ask.r.teams-has-its-ways-in), such as a prompt starter's words, and a person may have no request in the chat at all. Does Clavia ask which request even then? If no answer: a message that reads as a new ask, or from a person with no request joined to the chat, is read as a new ask.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

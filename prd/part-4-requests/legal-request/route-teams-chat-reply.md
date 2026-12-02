---
id: legal-request.route-teams-chat-reply
kind: action
thing: legal-request
verb: domain
title: Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to
feature: feat.intake-channels.scope.teams-the-requester-answers
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.listen-to-teams]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-route-teams-chat-reply.md](../../answers/legal-request-route-teams-chat-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A 1:1 chat in Teams has no threads. So to answer about a
request there, the requester uses Teams' Reply on one of Clavia's messages about that request: the
request-created card, an update, or legal's message. This run finds the request that message is
about and hands the reply on as an answer in that request's conversation: to
legal-activity.take-channel-reply, or to legal-request.answer-update-ask when it asks for an update.
In a 1:1 chat the card and any reply to it stay joined to the request
(legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat). It writes
nothing itself.

## 2. Rules

#### legal-request.route-teams-chat-reply.r.a-reply-goes-to-that-messages-request · A Teams Reply on one of Clavia's messages goes to that message's request
**When** the requester uses Teams' Reply on one of Clavia's messages about a request in their 1:1 chat with Clavia, **the system shall** take the reply as an answer on that message's request, as a reply to the request's post is taken in a channel.

```rule
id: legal-request.route-teams-chat-reply.r.a-reply-goes-to-that-messages-request
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.route-teams-chat-reply.x.priya-replies-to-the-card]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "In a 1:1 chat there are no threads, so the requester uses Teams' Reply on one of Clavia's messages about the request."
  - pm:request-2026-11-25-teams-intake.md "The reply goes to that message's request."
  - proto:teams-v1/teams.html "a reply to a quoted message in a 1:1 chat goes to that message's conversation"
```

How it looks: in the 1:1 chat the card's last short line tells the person to use Reply on it
(legal-request.post-request-created-message.r.the-teams-card, again since 2026-12-02 after it was
dropped on 2026-11-30: dec.2026-12-02.the-teams-card-says-to-use-reply-in-a-1-1-chat), and Teams shows the reply with the
quoted message above it.

#### legal-request.route-teams-chat-reply.r.two-requests-in-one-chat · Two requests in one 1:1 chat stay apart
**When** the requester has two or more requests joined to their 1:1 chat with Clavia, **the system shall** send each Reply only to the request of the message it replies to.

```rule
id: legal-request.route-teams-chat-reply.r.two-requests-in-one-chat
ears: event
uses: [legal-request.f.thread]
cases: [scope]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.route-teams-chat-reply.x.priya-replies-to-the-card]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "The reply goes to that message's request."
  - pm:request-2026-11-25-teams-intake.md "In a 1:1 chat, the card and any reply to it stay joined to the request."
```

#### legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply · A message in the 1:1 chat that is not a Reply on a message about a request
**When** the requester, with a request joined to their 1:1 chat with Clavia, writes there without using Reply a message that does not read as a new ask, or replies to a message of Clavia's that is about no request, **the system shall** ask in the chat which request it is for, and bring nothing in on any request until they name one; a message that reads as a new ask, or from a person with no request joined to the chat, is legal-request.route-teams-chat-reply.r.a-new-ask-in-the-chat.

```rule
id: legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply
ears: event
uses: [legal-request.f.thread]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.route-teams-chat-reply.x.priya-writes-without-reply]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "In a 1:1 chat there are no threads, so the requester uses Teams' Reply on one of Clavia's messages about the request."
  - pm:answers.md "Clavia asks which request it is for"
  - pm:answers.md "a message that reads as a new ask, or from a person with no request joined to the chat, is read as a new ask"
```

#### legal-request.route-teams-chat-reply.r.a-new-ask-in-the-chat · A message in the 1:1 chat that reads as a new ask, or from a person with no request there
**When** the person writes in their 1:1 chat with Clavia, without using Reply, a message that reads as a new ask, or has no request joined to the chat, **the system shall** read it as a new ask (legal-request.read-channel-ask), and **shall not** ask which request it is for or bring it in on any request.

```rule
id: legal-request.route-teams-chat-reply.r.a-new-ask-in-the-chat
ears: event
uses: [legal-request.f.thread]
cases: [scope]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.route-teams-chat-reply.x.priya-asks-something-new]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "A 1:1 chat with Clavia."
  - pm:answers.md "a message that reads as a new ask, or from a person with no request joined to the chat, is read as a new ask"
```

#### legal-request.route-teams-chat-reply.r.a-reply-on-a-gone-request · A Reply on a message whose request is gone brings nothing in
**If** the request the replied-to message is about has been deleted, **then the system shall** bring nothing in and send no reply.

```rule
id: legal-request.route-teams-chat-reply.r.a-reply-on-a-gone-request
ears: unwanted
uses: [legal-request.f.thread]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-21.a-gone-request-thread-gets-nothing
questions: []
examples: [legal-request.route-teams-chat-reply.x.the-request-is-gone, legal-request.route-teams-chat-reply.x.priya-replies-to-the-card]
proofs: []
sources:
  - pm:answers.md "nothing, with no reply"
```

## 3. Examples

```example
id: legal-request.route-teams-chat-reply.x.priya-replies-to-the-card
rules: [legal-request.route-teams-chat-reply.r.a-reply-goes-to-that-messages-request, legal-request.route-teams-chat-reply.r.two-requests-in-one-chat, legal-request.route-teams-chat-reply.r.a-reply-on-a-gone-request]
case: outside
states: []
given:
  - Priya's 1:1 chat with Clavia holds the request-created cards of RQ-2301 and RQ-2302; Sam asked on RQ-2302 "Which entity signs?"
when: Priya uses Reply on Sam's message and writes "Acme Ltd"
then:
  - her line goes to RQ-2302 only, and Clavia confirms in the chat that it was passed on (legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams)
  - read back: RQ-2302's Activity shows "Acme Ltd" marked as from Teams; RQ-2301's Activity holds no new line
proof: none
```

```example
id: legal-request.route-teams-chat-reply.x.priya-writes-without-reply
rules: [legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply]
case: empty-input
states: []
given:
  - Priya's 1:1 chat holds the cards of RQ-2301 and RQ-2302
when: Priya writes "Acme Ltd" in the chat without using Reply
then:
  - Clavia asks her in the chat which request it is for
  - read back: neither RQ-2301's nor RQ-2302's Activity holds a new line until she names one
proof: none
```

```example
id: legal-request.route-teams-chat-reply.x.priya-asks-something-new
rules: [legal-request.route-teams-chat-reply.r.a-new-ask-in-the-chat]
case: scope
states: []
given:
  - Priya's 1:1 chat holds RQ-2302's card
when: Priya writes "Can we share pricing under the Acme NDA?" in the chat without using Reply
then:
  - it is read as a new ask, and Clavia does not ask which request it is for
  - read back: RQ-2302's Activity holds no new line
proof: none
```

```example
id: legal-request.route-teams-chat-reply.x.the-request-is-gone
rules: [legal-request.route-teams-chat-reply.r.a-reply-on-a-gone-request]
case: deleted-link
states: []
given:
  - RQ-2305's card is in Priya's 1:1 chat, and a legal admin has deleted RQ-2305
when: Priya uses Reply on that card and writes "any news?"
then:
  - nothing is brought in and Clavia does not reply
  - read back: the Intake list still has no RQ-2305
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: it hands one reply on; nobody is part way through anything it changes.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.route-teams-chat-reply.k.same-time | same-time | legal-activity.take-channel-reply.r.a-line-comes-in-once |
| legal-request.route-teams-chat-reply.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.route-teams-chat-reply.k.outside | outside | legal-request.route-teams-chat-reply.r.a-reply-goes-to-that-messages-request |
| legal-request.route-teams-chat-reply.k.who-may | who-may | n/a: a 1:1 chat holds only the requester and Clavia, so every Reply in it is the requester's |
| legal-request.route-teams-chat-reply.k.time | time | n/a: a Reply on an old message goes to its request whenever it is written, while the request exists |
| legal-request.route-teams-chat-reply.k.empty-input | empty-input | legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply |
| legal-request.route-teams-chat-reply.k.deleted-link | deleted-link | legal-request.route-teams-chat-reply.r.a-reply-on-a-gone-request |
| legal-request.route-teams-chat-reply.k.read-cap | read-cap | n/a: it looks up the one request the replied-to message is about |
| legal-request.route-teams-chat-reply.k.scope | scope | legal-request.route-teams-chat-reply.r.two-requests-in-one-chat |
| legal-request.route-teams-chat-reply.k.outside-value | outside-value | legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps |
| legal-request.route-teams-chat-reply.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out; the confirm is legal-activity.take-channel-reply's |
| legal-request.route-teams-chat-reply.k.part-done | part-done | n/a: it writes nothing; it hands one reply on |
| legal-request.route-teams-chat-reply.k.call-fails | call-fails | n/a: it writes nothing; a hand-on that fails leaves the reply unread, as a second delivery is (legal-request.listen-to-teams.r.hears-nothing-twice) |

## 7. Screen text that must match
None: the chat is drawn by Teams, not by the app.

## 8. Open questions

```question
id: q.legal-request-teams-a-chat-message-that-is-no-reply
blocks: [legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply]
ask: In a 1:1 chat the requester answers about a request with Teams' Reply on one of Clavia's messages. What is a message written in that chat without Reply, or a Reply on a message of Clavia's that is about no request?
options: [a new message to Clavia, read as any new ask in the 1:1 chat; the answer to the latest request joined to the chat; Clavia asks which request it is for]
recommended: a new message to Clavia, read as any new ask in the 1:1 chat
default_if_no_answer: a new message to Clavia, read as any new ask in the 1:1 chat
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the third option, not the recommended one, Nishtha Sharma on 2026-11-25 - pm:answers.md "Clavia asks which request it is for": a message without Reply, or a Reply on a message about no request, gets Clavia's ask which request it is for, and nothing comes in until one is named. A message that reads as a new ask, and a person with no request in the chat, were settled after, on q.legal-request-teams-a-new-ask-in-the-1-1-chat
```

```question
id: q.legal-request-teams-a-new-ask-in-the-1-1-chat
blocks: [legal-request.route-teams-chat-reply.r.a-new-ask-in-the-chat]
ask: Clavia now asks which request a 1:1 chat message without Reply is for. But a message in the 1:1 chat is also a way to ask something new (legal-request.notice-channel-ask.r.teams-has-its-ways-in), such as a prompt starter's words, and a person may have no request in the chat at all. Does Clavia ask which request even then?
options: [a message that reads as a new ask, or from a person with no request joined to the chat, is read as a new ask; Clavia asks which request it is for every time, with "something new" as one of the answers; only a person with no request joined to the chat has it read as a new ask]
recommended: a message that reads as a new ask, or from a person with no request joined to the chat, is read as a new ask
default_if_no_answer: a message that reads as a new ask, or from a person with no request joined to the chat, is read as a new ask
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-25 - pm:answers.md "a message that reads as a new ask, or from a person with no request joined to the chat, is read as a new ask". legal-request.route-teams-chat-reply.r.a-message-that-is-no-reply is narrowed to agree: Clavia asks which request only when the person has a request joined to the chat and the message does not read as a new ask
```

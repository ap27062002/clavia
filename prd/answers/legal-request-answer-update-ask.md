---
id: book.answer-legal-request-answer-update-ask
kind: generated
title: What happens when someone does this: Answer an ask for an update in the joined thread with who has the request and its status
status: generated
---

# What happens when: Answer an ask for an update in the joined thread with who has the request and its status

Action `legal-request.answer-update-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/answer-update-ask.md](../part-4-requests/legal-request/answer-update-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). In the thread joined to their request, the person who asked
wants to know how it stands. Clavia replies in the thread with who has the request and its status.
Nothing is added to the request: the ask is not brought in as a reply line
(legal-activity.take-channel-reply). Section 7 of the 2026-11-21 request asks for this.

(from [part-4-requests/legal-request/answer-update-ask.md](../part-4-requests/legal-request/answer-update-ask.md))

## 2. Rules it follows

#### legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status · An ask for an update is answered with who has the request and its status
**When** the person who asked asks for an update in a thread joined to their request, **the system shall** reply in that thread with who has the request and its status.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies "RQ-2140 · With Sam · Negotiation"; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.adds-nothing · An ask for an update adds nothing to the request
**When** the person who asked asks for an update in a joined thread, **the system shall** write nothing on the request, and **shall not** bring the ask in as a reply line.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies "RQ-2140 · With Sam · Negotiation"; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.reads-only-the-joined-request · It reads only the request joined to that thread
**When** an ask for an update is answered, **the system shall** read only the one request whose thread map names that thread, and **shall** say nothing of any other request.
- Status: decided.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies "RQ-2140 · With Sam · Negotiation"; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update · An ask for an update is told from an answer for legal by Clavia's reading
**When** the person who asked writes in a joined thread, **the system shall** let Clavia's reading decide whether the line is an ask for an update, which it answers, or an answer for legal, which it passes on to legal-activity.take-channel-reply.
- Status: decided; answered: q.legal-request-channel-what-counts-as-an-ask-for-an-update.
- Example legal-request.answer-update-ask.x.an-answer-and-a-question: Given Sam asked Priya for Acme's draft on RQ-2140. When Priya writes "attached - and where are we on this?" with the Word file of Acme's draft. Then the line is passed on to legal-activity.take-channel-reply, so Sam sees it with the file; read back: RQ-2140's Activity tab holds Priya's line.

#### legal-request.answer-update-ask.r.who-has-it-when-nobody-does · "Who has it" is the lawyer's name or Unassigned, and the status is as legal's list names it
**When** Clavia answers an ask for an update, **the system shall** say who has the request as the lawyer's name, or Unassigned when no lawyer has it, and give its status as legal's list names it.
- Status: decided; answered: q.legal-request-channel-who-has-it-when-nobody-does.
- Example legal-request.answer-update-ask.x.nobody-has-it-yet: Given RQ-2160 has no assignee and is New. When Priya asks "any news?" in her direct message with Clavia. Then Clavia replies "RQ-2160 · Unassigned · New"; read back: RQ-2160's Activity tab holds no new line.

#### legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered · Only the person who asked and the deal team are answered with the status
**When** somebody other than the person who asked asks for an update in a joined thread, **the system shall** answer with the request's status only when they are on the request's deal team; somebody off it is offered to the deal team as legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it says, and is not answered unless they are added.
- Status: decided; answered: q.legal-request-channel-who-else-writes-in-the-thread.
- Example legal-request.answer-update-ask.x.ken-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme. When Ken, who did not ask and is not on RQ-2140's deal team, writes "status?" in the thread, and nobody adds him to it. Then Clavia does not reply with RQ-2140's status; read back: the thread holds no status reply after Ken's line.
- Example legal-request.answer-update-ask.x.priya-asks-for-news: Given RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133. When Priya writes "any update?" in the thread. Then Clavia replies "RQ-2140 · With Sam · Negotiation"; nothing is said of RQ-2133; read back: RQ-2140's Activity tab holds no new line.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is written, so nothing can be copied.
- **deleted-link**: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in, and gets no reply (decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone).
- **empty-input**: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does](../part-4-requests/legal-request/answer-update-ask.md) · "Who has it" is the lawyer's name or Unassigned, and the status is as legal's list names it (decided; answered: q.legal-request-channel-who-has-it-when-nobody-does).
- **outside**: [legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status](../part-4-requests/legal-request/answer-update-ask.md) · An ask for an update is answered with who has the request and its status (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does](../part-4-requests/legal-request/answer-update-ask.md) · "Who has it" is the lawyer's name or Unassigned, and the status is as legal's list names it (decided; answered: q.legal-request-channel-who-has-it-when-nobody-does).
- **read-cap**: n/a, it reads the one request the thread map names, never a list.
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **scope**: [legal-request.answer-update-ask.r.reads-only-the-joined-request](../part-4-requests/legal-request/answer-update-ask.md) · It reads only the request joined to that thread (decided).
- **server-check**: n/a, started only inside the channel connection; nobody calls it from a browser.
- **time**: n/a, it answers with the request as it stands when asked.
- **who-may**: [legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered](../part-4-requests/legal-request/answer-update-ask.md) · Only the person who asked and the deal team are answered with the status (decided; answered: q.legal-request-channel-who-else-writes-in-the-thread).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in, and gets no reply (decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).

## 10. Open questions on the way

- [q.legal-request-channel-a-thread-whose-request-is-gone](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): The asker writes in a thread whose request was deleted. What happens? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-who-else-writes-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): A joined thread is in a channel, and other people write in it too. Whose lines come into the request? If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-what-counts-as-an-ask-for-an-update](../part-4-requests/legal-request/answer-update-ask.md) (two-way door, answered): The person who asked writes in their joined thread. How is an ask for an update told from an answer for legal, which comes into the request? If no answer: Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply.
- [q.legal-request-channel-who-has-it-when-nobody-does](../part-4-requests/legal-request/answer-update-ask.md) (two-way door, answered): Clavia answers an ask for an update with who has the request and its status. What does it say when nobody in legal has it, or Clavia has it, and in which words is the status given? If no answer: nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

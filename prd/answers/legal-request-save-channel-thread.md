---
id: book.answer-legal-request-save-channel-thread
kind: generated
title: What happens when someone does this: Keep the channel thread on the request, so replies reach the asker
status: generated
---

# What happens when: Keep the channel thread on the request, so replies reach the asker

Action `legal-request.save-channel-thread`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/save-channel-thread.md](../part-4-requests/legal-request/save-channel-thread.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Raise a request from a channel ask, and reply in the thread with its number and link; the action Join a second ask from the same person about the same thing to the first request; the action Submit the Slack request form and raise the request from it.
- **Its own rules:** 3 (2 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). When a channel ask is raised or joined, this run builds the thread map the request keeps in `thread`: what a later reply into the same thread needs, per channel. legal-activity.send-reply-to-channel reads it to send, and legal-activity.take-channel-reply reads it to find the request.

(from [part-4-requests/legal-request/save-channel-thread.md](../part-4-requests/legal-request/save-channel-thread.md))

## 2. Rules it follows

#### legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs · The thread map holds the handles a reply needs, per channel
**When** a channel ask is raised, **the system shall** keep in `thread` what a later reply into the same thread needs: for Slack the team, the channel and the thread's time; for Teams the team, the channel or chat, and the message id; for mail the mailbox, the conversation or thread id, and the message id.
- Status: unknown; open: q.legal-request-channel-what-the-thread-link-holds.
- Example legal-request.save-channel-thread.x.the-map-for-priyas-thread: Given Priya's ask was in #deal-acme, team T1, channel C9, thread time 1731.22. When her ask is raised as RQ-2140. Then RQ-2140's thread map holds slack, T1, C9 and 1731.22; read back: Sam's reply on RQ-2140 lands in that same Slack thread.

#### legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too · A second thread joined to a request is kept beside the first
**When** a second ask joins a request, **the system shall** keep its thread in the request's thread map, which holds a list of threads, so the asker's answer from any of them comes in and legal's reply goes to the one the asker last wrote in.
- Status: decided; answered: q.legal-request-channel-where-a-second-thread-is-kept.
- Example legal-request.save-channel-thread.x.two-threads: Given RQ-2150 came from Omar's mail, and his Slack ask joined it. When Omar writes in the Slack thread, and Sam replies on RQ-2150. Then Omar's line comes into RQ-2150; Sam's reply goes to the Slack thread, where Omar last wrote; read back: the Slack thread shows Sam's reply.

#### legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm · A request raised from the Slack form is joined to the person's direct message with Clavia
**When** a request is raised from the Slack request form, **the system shall** keep the person's direct message with Clavia as the request's thread, so the request-created message, legal's messages and the person's answers all pass through that direct message.
- Status: decided.
- Example legal-request.save-channel-thread.x.the-form-thread-is-the-dm: Given Priya submits the Slack request form, Ask legal a question, and RQ-2160 is made. When the request-created message is posted in Priya's direct message with Clavia. Then RQ-2160's thread map names that direct message; read back: Sam's message to Priya on RQ-2160 lands in Priya's direct message with Clavia.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-request.raise-from-channel.r.a-failed-raise-says-so](../part-4-requests/legal-request/raise-from-channel.md) · A raise that fails says so in the thread and leaves nothing (unknown; open: q.legal-request-channel-a-raise-that-fails).
- **copy**: n/a, a request is never copied.
- **deleted-link**: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in, and gets no reply (decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone).
- **empty-input**: [q.legal-request-channel-what-the-thread-link-holds](../part-4-requests/legal-request/save-channel-thread.md). Open question: Which keys does the request's thread map hold for each channel? The store declares none (q.legal-request-undeclared-json-shapes was left to the developers). A reply needs, on Slack, the team, the channel and the thread's time; on Teams, the team, the channel or chat and the message id; on mail, the mailbox, the conversation or thread id and the message id.
- **outside**: [legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs](../part-4-requests/legal-request/save-channel-thread.md) · The thread map holds the handles a reply needs, per channel (unknown; open: q.legal-request-channel-what-the-thread-link-holds).
- **outside-must-not-hold**: n/a, it sends nothing out.
- **outside-value**: [legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs](../part-4-requests/legal-request/save-channel-thread.md) · The thread map holds the handles a reply needs, per channel (unknown; open: q.legal-request-channel-what-the-thread-link-holds).
- **part-done**: [legal-request.raise-from-channel.r.a-failed-raise-says-so](../part-4-requests/legal-request/raise-from-channel.md) · A raise that fails says so in the thread and leaves nothing (unknown; open: q.legal-request-channel-a-raise-that-fails).
- **read-cap**: n/a, it reads nothing.
- **same-time**: [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).
- **time**: n/a, the map is kept for as long as the request.
- **who-may**: n/a, started only by the raising.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.raise-from-channel.r.a-failed-raise-says-so](../part-4-requests/legal-request/raise-from-channel.md) · A raise that fails says so in the thread and leaves nothing (unknown; open: q.legal-request-channel-a-raise-that-fails).
- [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in, and gets no reply (decided; answered: q.legal-request-channel-a-thread-whose-request-is-gone).
- [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).

## 10. Open questions on the way

- [q.legal-request-channel-a-thread-whose-request-is-gone](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, answered): The asker writes in a thread whose request was deleted. What happens? If no answer: wait.
- [q.legal-request-channel-what-the-thread-link-holds](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, open): Which keys does the request's thread map hold for each channel? The store declares none (q.legal-request-undeclared-json-shapes was left to the developers). A reply needs, on Slack, the team, the channel and the thread's time; on Teams, the team, the channel or chat and the message id; on mail, the mailbox, the conversation or thread id and the message id. If no answer: wait.
- [q.legal-request-channel-where-a-second-thread-is-kept](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, answered): A request keeps one thread map. When a second ask from another thread joins it, where is the second thread kept, and where does legal's reply go? If no answer: wait.
- [q.legal-request-channel-a-raise-that-fails](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The create run fails or times out while raising a channel ask. What does the person see? If no answer: a reply in the thread that it could not be raised, and saying yes again tries again.
- [q.legal-request-channel-two-yeses](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The person says yes twice, or presses twice. How is the second yes known? If no answer: the run looks for a request whose thread map names this thread, and replies with its number.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

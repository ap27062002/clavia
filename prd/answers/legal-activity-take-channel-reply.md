---
id: book.answer-legal-activity-take-channel-reply
kind: generated
title: What happens when someone does this: Bring the asker's answer in a joined thread back into the request
status: generated
---

# What happens when: Bring the asker's answer in a joined thread back into the request

Action `legal-activity.take-channel-reply`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/take-channel-reply.md](../part-4-requests/legal-activity/take-channel-reply.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside).
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 5 (1 decided, 4 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). A request raised from a channel stays joined to its thread.
When the person who asked writes in that thread, or replies to the mail, their words come into the
request as a reply line, marked with the channel. Legal reads it on the request page like any
other line.

(from [part-4-requests/legal-activity/take-channel-reply.md](../part-4-requests/legal-activity/take-channel-reply.md))

## 2. Rules it follows

#### legal-activity.take-channel-reply.r.the-askers-answer-comes-in · What the asker says back in the joined thread comes into the request
**When** the person who asked writes in a thread joined to a request, **the system shall** write their words on the request's thread as a reply line from them, marked with the channel it came on.
- Status: decided.
- Example legal-activity.take-channel-reply.x.priya-sends-their-draft: Given RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft. When Priya posts in the thread "here it is" with acme-nda.docx. Then RQ-2140's thread gets a reply line from Priya, via Slack, "here it is", with acme-nda.docx; read back: Sam sees the line and the file on RQ-2140's Activity tab.

#### legal-activity.take-channel-reply.r.only-the-askers-lines-come-in · Lines from other people in the thread do not come in
**When** somebody other than the person who asked writes in a joined thread, **the system shall** not bring their words into the request.
- Status: unknown; open: q.legal-request-channel-who-else-writes-in-the-thread.
- Example legal-activity.take-channel-reply.x.omar-writes-in-the-thread: Given RQ-2140 is joined to Priya's thread in #deal-acme. When Omar writes "I think they will push back" in the thread. Then nothing is written on RQ-2140; read back: RQ-2140's Activity tab holds no line from Omar.
- Example legal-activity.take-channel-reply.x.priya-sends-their-draft: Given RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft. When Priya posts in the thread "here it is" with acme-nda.docx. Then RQ-2140's thread gets a reply line from Priya, via Slack, "here it is", with acme-nda.docx; read back: Sam sees the line and the file on RQ-2140's Activity tab.

#### legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line · A file the asker posts in the thread comes in with the line
**When** the asker's line in a joined thread holds a file, **the system shall** keep the file on the line, as a file sent on the requester view is kept.
- Status: unknown; open: q.legal-request-channel-a-file-in-the-thread.
- Example legal-activity.take-channel-reply.x.priya-sends-their-draft: Given RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft. When Priya posts in the thread "here it is" with acme-nda.docx. Then RQ-2140's thread gets a reply line from Priya, via Slack, "here it is", with acme-nda.docx; read back: Sam sees the line and the file on RQ-2140's Activity tab.

#### legal-activity.take-channel-reply.r.a-line-comes-in-once · The same message delivered twice comes in once
**When** the channel delivers the asker's message again, **the system shall** write nothing the second time.
- Status: unknown; open: q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds.
- Example legal-activity.take-channel-reply.x.delivered-twice: Given Priya's "here it is" came into RQ-2140. When Slack delivers the same message again. Then nothing more is written; read back: RQ-2140's Activity tab holds one "here it is".

#### legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing · A thread whose request is gone brings nothing in
**When** the asker writes in a thread whose request was deleted, **the system shall** write nothing and reply once that the request is gone and they may ask again.
- Status: unknown; open: q.legal-request-channel-a-thread-whose-request-is-gone.
- Example legal-activity.take-channel-reply.x.the-request-was-deleted: Given RQ-2140 was raised from Priya's thread and later deleted. When Priya writes "any news?" in the thread. Then nothing is written; Clavia replies once "That request is gone. Tag me to ask again."; read back: no request holds Priya's line.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The new line points at the joined request; the request gains only a newer last activity time.
  - Rule [legal-activity.take-channel-reply.r.the-askers-answer-comes-in](../part-4-requests/legal-activity/take-channel-reply.md) · What the asker says back in the joined thread comes into the request (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Reply (kind.legal-activity-ev.reply). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Reply (kind.legal-activity-ev.reply); see [kind.legal-activity-ev.reply](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md). Open question: A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known?
- **copy**: n/a, a line is never copied.
- **deleted-link**: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing](../part-4-requests/legal-activity/take-channel-reply.md) · A thread whose request is gone brings nothing in (unknown; open: q.legal-request-channel-a-thread-whose-request-is-gone).
- **empty-input**: [q.legal-request-channel-a-file-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md). Open question: The asker posts a file in the joined thread, with or without words. What comes in, and what if the file cannot be fetched?
- **outside**: [legal-activity.take-channel-reply.r.the-askers-answer-comes-in](../part-4-requests/legal-activity/take-channel-reply.md) · What the asker says back in the joined thread comes into the request (decided).
- **outside-must-not-hold**: [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md). Open question: Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold?
- **outside-value**: n/a, the words and the file are the asker's own, read from the channel.
- **part-done**: [q.legal-request-channel-a-file-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md). Open question: The asker posts a file in the joined thread, with or without words. What comes in, and what if the file cannot be fetched?
- **read-cap**: n/a, it reads the one request whose thread map names this thread.
- **same-time**: [legal-activity.take-channel-reply.r.a-line-comes-in-once](../part-4-requests/legal-activity/take-channel-reply.md) · The same message delivered twice comes in once (unknown; open: q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds).
- **server-check**: n/a, started only by the channel connection; nobody calls it from a browser.
- **time**: n/a, the thread stays joined for as long as the request exists.
- **who-may**: [legal-activity.take-channel-reply.r.only-the-askers-lines-come-in](../part-4-requests/legal-activity/take-channel-reply.md) · Lines from other people in the thread do not come in (unknown; open: q.legal-request-channel-who-else-writes-in-the-thread).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-request-channel-a-file-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, open): The asker posts a file in the joined thread, with or without words. What comes in, and what if the file cannot be fetched? If no answer: wait.
- [q.legal-request-channel-a-thread-whose-request-is-gone](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, open): The asker writes in a thread whose request was deleted. What happens? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, open): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-what-the-thread-link-holds](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, open): Which keys does the request's thread map hold for each channel? The store declares none (q.legal-request-undeclared-json-shapes was left to the developers). A reply needs, on Slack, the team, the channel and the thread's time; on Teams, the team, the channel or chat and the message id; on mail, the mailbox, the conversation or thread id and the message id. If no answer: wait.
- [q.legal-request-channel-who-else-writes-in-the-thread](../part-4-requests/legal-activity/take-channel-reply.md) (one-way door, open): A joined thread is in a channel, and other people write in it too. Whose lines come into the request? If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

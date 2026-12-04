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
- **Started from:** the action Raise a request from a channel ask, and reply in the thread with its number and link; the action Join a second ask from the same person about the same thing to the first request; the action Submit the Slack or Teams request form and raise the request from it; the action Raise a request from a mail to legal's shared address once the sender confirms.
- **Its own rules:** 8 (6 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). When a channel ask is raised or joined, this run builds the thread map the request keeps in `thread`: what a later reply into the same thread needs, per channel. legal-activity.send-reply-to-channel reads it to send, and legal-activity.take-channel-reply reads it to find the request.

For a mail, the request keeps its mail thread, and a later mail is joined by that thread, never by
the request number Clavia puts in the subject line, as Aashima Chopra answered in chat on
2026-11-24.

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

#### legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm · A request made straight from the Slack form is joined to the person's direct message with Clavia; one started in a channel thread stays joined to that thread
**When** a request is raised from the Slack request form opened straight from Slack's create shortcut, with no channel message to start from, **the system shall** keep the person's direct message with Clavia as the request's thread, so the request-created message, legal's messages and the person's answers all pass through that direct message; a form opened from Clavia's two options in a channel thread keeps that channel thread as the request's thread instead, for the request-created message, every update, legal's messages and the person's replies.
- Status: decided.
- Example legal-request.save-channel-thread.x.the-form-thread-is-the-dm: Given Priya opens the Slack request form from the create shortcut, submits Ask legal a question, and RQ-2160 is made. When the request-created message is posted in Priya's direct message with Clavia. Then RQ-2160's thread map names that direct message; read back: Sam's message to Priya on RQ-2160 lands in Priya's direct message with Clavia.

#### legal-request.save-channel-thread.r.a-mail-request-keeps-its-mail-thread · A request raised from a mail keeps that mail thread
**When** a request is raised from a mail, **the system shall** keep the mail thread as the request's thread, so the "request created" mail, legal's updates and messages, and the requester's replies all pass through that one thread.
- Status: decided.
- Example legal-request.save-channel-thread.x.omars-later-mail: Given RQ-2202 was raised from Omar's mail thread to legal@acme.example. When Omar replies in that thread, with a changed subject "Globex MSA - new version". Then his reply is added to RQ-2202, found by the mail's thread id; read back: RQ-2202's Activity shows Omar's reply marked Gmail.

#### legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread · A later mail is joined to the request by its mail thread, not by the number in its subject
**When** a mail arrives in legal's shared address, **the system shall** join it to the request whose mail thread it belongs to, by the mail's own thread id, and **shall not** join it to a request only because that request's number is in its subject line.
- Status: decided; answered: q.legal-request-mail-thread-id-or-number.
- Example legal-request.save-channel-thread.x.omars-later-mail: Given RQ-2202 was raised from Omar's mail thread to legal@acme.example. When Omar replies in that thread, with a changed subject "Globex MSA - new version". Then his reply is added to RQ-2202, found by the mail's thread id; read back: RQ-2202's Activity shows Omar's reply marked Gmail.
- Example legal-request.save-channel-thread.x.a-new-mail-with-the-number: Given RQ-2202 is open, joined to Omar's mail thread. When Lena starts a new mail, not a reply, with the subject "About RQ-2202". Then it is not joined to RQ-2202; it is read as a new mail ask and gets Clavia's reading; read back: RQ-2202's Activity shows no line from Lena.

#### legal-request.save-channel-thread.r.one-mail-thread-on-several-requests · One mail thread kept on each of the requests it raised
**When** one mail raised two requests or more, **the system shall** keep its mail thread on each of them, and add a later mail in that thread to the request it names by number or is plainly about, asking the sender which one when Clavia cannot tell.
- Status: decided; answered: q.legal-request-mail-a-thread-with-two-requests.
- Example legal-request.save-channel-thread.x.one-thread-two-requests: Given one mail thread of Omar's raised RQ-2205 (the Globex NDA) and RQ-2206 (the Initech logo question). When Omar replies in the thread "For the logo question, it is for the January deck". Then his reply is added to RQ-2206 only; read back: RQ-2206's Activity shows the line, and RQ-2205's does not.

#### legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat · A Teams request is joined to its post's replies, or to the person's 1:1 chat with Clavia
**When** a request is raised from Teams, **the system shall** keep as its thread the replies to the post it came from in a channel, also when the person then filled in the form from Clavia's two options there, or the person's 1:1 chat with Clavia when it came from that chat, also when the person filled in the form from Clavia's two options there, so the card, every update, legal's messages and any reply to them stay joined to the request.
- Status: decided.
- Example legal-request.save-channel-thread.x.priya-teams-form-request: Given in her 1:1 chat with Clavia, Priya submits the Teams request form she opened from Clavia's option, and RQ-2301 is raised. When its request-created card is posted in her 1:1 chat with Clavia. Then RQ-2301's thread map names Priya's 1:1 chat with Clavia, and what it keeps of the card follows q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat (recommended - the chat and the id of each message Clavia sends about RQ-2301); read back: a Teams Reply by Priya on the card a day later lands on RQ-2301's Activity.

#### legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps · What the thread map keeps for a request joined to a 1:1 chat
**When** a request is joined to a 1:1 chat, which has no threads, **the system shall** keep in its thread map what the open question decides, so a Teams Reply on any of Clavia's messages about the request finds it (legal-request.route-teams-chat-reply).
- Status: unknown; open: q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat.
- Example legal-request.save-channel-thread.x.priya-teams-form-request: Given in her 1:1 chat with Clavia, Priya submits the Teams request form she opened from Clavia's option, and RQ-2301 is raised. When its request-created card is posted in her 1:1 chat with Clavia. Then RQ-2301's thread map names Priya's 1:1 chat with Clavia, and what it keeps of the card follows q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat (recommended - the chat and the id of each message Clavia sends about RQ-2301); read back: a Teams Reply by Priya on the card a day later lands on RQ-2301's Activity.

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
- [q.legal-request-mail-a-thread-with-two-requests](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, answered): One mail raised two requests, so one mail thread is joined to both. A later reply in that thread: which request does it go to? If no answer: wait.
- [q.legal-request-mail-thread-id-or-number](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, answered): Clavia puts the request number in the subject line of its mails, so later mail in the thread is added to the same request. Somebody changes the subject, or starts a new mail with the number in its subject. Which joins the mail to a request: the mail's thread id or the number? If no answer: wait.
- [q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat](../part-4-requests/legal-request/save-channel-thread.md) (one-way door, open): A Teams 1:1 chat has no threads, and one chat may hold several requests. To send a Reply on one of Clavia's messages to its request, what does the request's thread map keep? If no answer: wait.
- [q.legal-request-channel-a-raise-that-fails](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The create run fails or times out while raising a channel ask. What does the person see? If no answer: a reply in the thread that it could not be raised, and saying yes again tries again.
- [q.legal-request-channel-two-yeses](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The person says yes twice, or presses twice. How is the second yes known? If no answer: the run looks for a request whose thread map names this thread, and replies with its number.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

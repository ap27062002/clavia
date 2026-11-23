---
id: book.answer-legal-request-post-request-created-message
kind: generated
title: What happens when someone does this: Post the one standard "request created" message, in the thread or in the form's direct message
status: generated
---

# What happens when: Post the one standard "request created" message, in the thread or in the form's direct message

Action `legal-request.post-request-created-message`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/post-request-created-message.md](../part-4-requests/legal-request/post-request-created-message.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Raise a request from a channel ask, and reply in the thread with its number and link; the action Submit the Slack request form and raise the request from it.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Once a request is made from Slack, Clavia posts one standard
"request created" message: in the thread the ask came from, or, for the Slack form, in the person's
direct message with Clavia. It shows the request's number and key details and links to the
request's requester view. The thread stays joined to the request
(legal-request.save-channel-thread). It is the message legal-request.raise-from-channel.r.replies-with-the-number-and-a-link
names, given one standard shape by Nishtha Sharma's request of 2026-11-21, section 4.

(from [part-4-requests/legal-request/post-request-created-message.md](../part-4-requests/legal-request/post-request-created-message.md))

## 2. Rules it follows

#### legal-request.post-request-created-message.r.one-standard-message · Every request made from Slack gets one standard request-created message
**When** a request is made from a Slack ask or from the Slack form, **the system shall** post one standard "request created" message, the same in shape whichever way the request was raised.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows "RQ-2140 created", with Request NDA with Acme, Type NDA, Status New, Assigned to Sam and Due date 28 November, and one View in Clavia button to RQ-2140's requester view; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.
- Example legal-request.post-request-created-message.x.rq-2160-in-the-dm: Given Priya submitted the Slack form, Ask legal a question, and RQ-2160 was made with nobody assigned. When the request-created message is posted. Then Priya's direct message with Clavia shows "RQ-2160 created" in the same shape, with Assigned to Not assigned yet, and no Due date field; read back: the message is in Priya's direct message with Clavia and in no channel.

#### legal-request.post-request-created-message.r.where-it-goes · In the thread the ask came from, or in the direct message for the form
**When** the request-created message is posted, **the system shall** post it in the same thread the ask came from, or, for a request raised from the Slack form, in the person's direct message with Clavia.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows "RQ-2140 created", with Request NDA with Acme, Type NDA, Status New, Assigned to Sam and Due date 28 November, and one View in Clavia button to RQ-2140's requester view; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.
- Example legal-request.post-request-created-message.x.rq-2160-in-the-dm: Given Priya submitted the Slack form, Ask legal a question, and RQ-2160 was made with nobody assigned. When the request-created message is posted. Then Priya's direct message with Clavia shows "RQ-2160 created" in the same shape, with Assigned to Not assigned yet, and no Due date field; read back: the message is in Priya's direct message with Clavia and in no channel.

#### legal-request.post-request-created-message.r.number-key-details-and-a-link · It shows the number and the key details, and links to the requester view
**When** the request-created message is posted, **the system shall** show the request's number and its key details, and **shall** link to the request's requester view.
- Status: decided.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows "RQ-2140 created", with Request NDA with Acme, Type NDA, Status New, Assigned to Sam and Due date 28 November, and one View in Clavia button to RQ-2140's requester view; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.

#### legal-request.post-request-created-message.r.which-key-details · The key details are the title, the type, who has it, the status and the due date
**When** the request-created message shows the key details, **the system shall** show the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one.
- Status: decided; answered: q.legal-request-channel-which-key-details-the-message-shows.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows "RQ-2140 created", with Request NDA with Acme, Type NDA, Status New, Assigned to Sam and Due date 28 November, and one View in Clavia button to RQ-2140's requester view; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.
- Example legal-request.post-request-created-message.x.rq-2160-in-the-dm: Given Priya submitted the Slack form, Ask legal a question, and RQ-2160 was made with nobody assigned. When the request-created message is posted. Then Priya's direct message with Clavia shows "RQ-2160 created" in the same shape, with Assigned to Not assigned yet, and no Due date field; read back: the message is in Priya's direct message with Clavia and in no channel.

#### legal-request.post-request-created-message.r.the-only-message-with-an-action · It is the only message in the thread with an action on it
**When** the request-created message is posted, **the system shall** put the one action of the thread on it, the link to the requester view, and **shall** put no action on any message Clavia posts in that thread after it; the two options and the confirm before it keep their own buttons.
- Status: decided; answered: q.legal-request-channel-the-only-message-with-an-action.
- Example legal-request.post-request-created-message.x.rq-2140-in-the-thread: Given Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November. When the request-created message is posted. Then Priya's thread shows "RQ-2140 created", with Request NDA with Acme, Type NDA, Status New, Assigned to Sam and Due date 28 November, and one View in Clavia button to RQ-2140's requester view; read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action.

#### legal-request.post-request-created-message.r.a-link-the-asker-cannot-open · A sender with no user gets the message with no link
**When** the request's sender has no platform user, **the system shall** post the request-created message with no link for them, and the person keeps hearing of the request through the joined thread.
- Status: decided; answered: q.legal-request-channel-a-link-the-asker-cannot-open.
- Example legal-request.post-request-created-message.x.dan-has-no-user: Given Dan (dan@partner.example) has no platform user; RQ-2141 was raised from his thread. When the request-created message is posted. Then Dan's thread shows the message with the key details and no link; read back: Sam's later message to Dan reaches Dan's thread.

#### legal-request.post-request-created-message.r.holds-only-what-everyone-may-see · The request-created message holds only what everyone may see
**When** the request-created message is posted in Slack, **the system shall** hold in it what legal-request.post-request-created-message.r.which-key-details says and nothing more: the title and the type are the asker's own ask, and the rest is on the requester view, so it fits what everyone may see as it is.
- Status: decided; answered: q.legal-request-channel-does-the-created-message-fit-the-sharing-rule.
- Example legal-request.post-request-created-message.x.rq-2140-after-the-sharing-rule: Given RQ-2140, an NDA with Acme, was just raised from Priya's thread in #deal-acme. When the request-created message is posted. Then it shows Request, Type, Status, Assigned to and Due date, as before; read back: the message holds Priya's own title and type and nothing else that the requester view of RQ-2140 does not show.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a message is posted once per request; nothing is copied.
- **deleted-link**: [legal-request.post-request-created-message.r.a-link-the-asker-cannot-open](../part-4-requests/legal-request/post-request-created-message.md) · A sender with no user gets the message with no link (decided; answered: q.legal-request-channel-a-link-the-asker-cannot-open).
- **empty-input**: [legal-request.post-request-created-message.r.which-key-details](../part-4-requests/legal-request/post-request-created-message.md) · The key details are the title, the type, who has it, the status and the due date (decided; answered: q.legal-request-channel-which-key-details-the-message-shows).
- **message-that-cannot-be-posted**: [legal-request.raise-from-channel.r.a-made-request-whose-reply-fails](../part-4-requests/legal-request/raise-from-channel.md) · A request is made, and the reply with its number fails (unknown; open: q.legal-request-channel-a-reply-that-did-not-go-out).
- **outside**: [legal-request.post-request-created-message.r.one-standard-message](../part-4-requests/legal-request/post-request-created-message.md) · Every request made from Slack gets one standard request-created message (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.post-request-created-message.r.number-key-details-and-a-link](../part-4-requests/legal-request/post-request-created-message.md) · It shows the number and the key details, and links to the requester view (decided).
- **read-cap**: n/a, it reads the one request just made.
- **same-time**: [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).
- **server-check**: n/a, started only by the raising runs inside the channel connection; nobody calls it from a browser.
- **time**: n/a, posted when the request is made.
- **who-may**: [legal-request.post-request-created-message.r.a-link-the-asker-cannot-open](../part-4-requests/legal-request/post-request-created-message.md) · A sender with no user gets the message with no link (decided; answered: q.legal-request-channel-a-link-the-asker-cannot-open).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.raise-from-channel.r.a-made-request-whose-reply-fails](../part-4-requests/legal-request/raise-from-channel.md) · A request is made, and the reply with its number fails (unknown; open: q.legal-request-channel-a-reply-that-did-not-go-out).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more](../part-4-requests/legal-request/raise-from-channel.md) · A second yes in the same thread raises nothing more (unknown; open: q.legal-request-channel-two-yeses).

## 10. Open questions on the way

- [q.legal-request-channel-a-link-the-asker-cannot-open](../part-4-requests/legal-request/post-request-created-message.md) (one-way door, answered): The message links to the requester view, and that page lets in only the people its own who-may rule names. A sender the workspace has no user for (Apoorva Ankit ruled such asks are taken) cannot open it. What does that sender get? If no answer: wait.
- [q.legal-request-channel-does-the-created-message-fit-the-sharing-rule](../part-4-requests/legal-request/post-request-created-message.md) (one-way door, answered): Your 2026-11-23 words let Clavia share in Slack what is on the request's requester view. The request-created message shows the title, the type, who in legal has it, the status and the due date. The requester view names the number, the date sent, the due date, who has it and whether legal waits on the requester; the title and the type are not in that list. Does the message already fit your words? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (two-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: it tries again up to 3 times over a few minutes, then gives up and keeps nothing.
- [q.legal-request-channel-the-only-message-with-an-action](../part-4-requests/legal-request/post-request-created-message.md) (two-way door, answered): The request-created message is to be the only message in the thread with an action on it. Before the request exists, the same thread may already hold Clavia's two options (one of which, Fill in the request form, has to be a button, since Slack opens a form only from a press) and the confirm before raising. Which messages may carry an action? If no answer: from the request-created message on, it is the only one with an action (its link to the requester view); the two options and the confirm before it keep their own buttons.
- [q.legal-request-channel-two-yeses](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The person says yes twice, or presses twice. How is the second yes known? If no answer: the run looks for a request whose thread map names this thread, and replies with its number.
- [q.legal-request-channel-which-key-details-the-message-shows](../part-4-requests/legal-request/post-request-created-message.md) (two-way door, answered): The request-created message shows the request number and its key details. Which details? If no answer: the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

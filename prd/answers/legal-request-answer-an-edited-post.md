---
id: book.answer-legal-request-answer-an-edited-post
kind: generated
title: What happens when someone does this: Answer an edit of the Teams post or Slack message that raised a request with a private note, and change nothing
status: generated
---

# What happens when: Answer an edit of the Teams post or Slack message that raised a request with a private note, and change nothing

Action `legal-request.answer-an-edited-post`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/answer-an-edited-post.md](../part-4-requests/legal-request/answer-an-edited-post.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Hear each new message on Teams; the action Hear each new message on Slack.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 7 (6 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A request cannot be edited from Teams once it is submitted.
When the person edits the original post or message a request was raised from, in a channel or in
their 1:1 chat with Clavia, the request does not change. Clavia sends them a private note, seen only
by them, saying the request is already with legal and to reply with anything new. Nothing is
written on the request.

Since 2026-11-27 Slack does the same (pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)").
Slack's listener hands it the edit (legal-request.listen-to-slack.r.hands-on-an-edit). Where the note
goes in Slack is legal-request.answer-an-edited-post.r.where-the-slack-note-goes. Mail is not covered:
a sent mail cannot be edited, and a corrected mail in the thread is a reply (pm:request-2026-11-27-slack-edited-message.md "a sent mail cannot be edited").

The Slack doc named on 2026-11-28 (prototype/slack-v3) answers an edit with "Updated RQ-123 with your
edit. Grace can see it."; that line is not taken. Asked on a card that day, Nishtha Sharma kept her
choice of 2026-11-27 (pm:request-2026-11-28-slack-message-formats.md "Edit changes nothing (keep mine)").
The doc's "Updated RQ-123: needed by." for a change made to the request itself is not taken either:
the book has no action that posts a line for a change the requester makes to their own request.

(from [part-4-requests/legal-request/answer-an-edited-post.md](../part-4-requests/legal-request/answer-an-edited-post.md))

## 2. Rules it follows

#### legal-request.answer-an-edited-post.r.an-edit-changes-nothing · Editing the original post changes nothing on the request
**When** the person edits the post or message their request was raised from, **the system shall** leave the request as it is: its title, its details, its documents and its Activity.
- Status: decided.
- Example legal-request.answer-an-edited-post.x.priya-edits-her-post: Given RQ-2301 was raised from Priya's post in the Teams channel Sales deals, "Review the Northwind order form, due Friday". When Priya edits the post to say "due Thursday". Then RQ-2301 still says due Friday, and its details are the words she first wrote; Priya, and nobody else, gets Clavia's note that RQ-2301 is already with legal and to reply with anything new (where: q.legal-request-teams-where-the-edit-note-goes, recommended - her 1:1 chat with Clavia, naming RQ-2301); read back: RQ-2301's Activity holds no new line, and the post's other readers see no note.
- Example legal-request.answer-an-edited-post.x.dev-edits-his-slack-message: Given RQ-2310 was raised in Slack from Dev's message in #sales-deals, "@Clavia review the Brightline order form, due Friday". When Dev edits the message to say "due Thursday", then edits it again to add "and the DPA". Then RQ-2310 still says due Friday, and its details are the words he first wrote; after each edit, Dev, and nobody else, gets Clavia's note "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on.", marked Only visible to you (in the thread of his message); read back: RQ-2310's Activity holds no new line, and the channel's other members see no note.

#### legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal · Clavia sends the person a private note that the request is already with legal
**When** the person edits the post or message their request was raised from, **the system shall** send them a note only they can see, saying the request is already with legal and to reply with anything new.
- Status: decided.
- Example legal-request.answer-an-edited-post.x.priya-edits-her-post: Given RQ-2301 was raised from Priya's post in the Teams channel Sales deals, "Review the Northwind order form, due Friday". When Priya edits the post to say "due Thursday". Then RQ-2301 still says due Friday, and its details are the words she first wrote; Priya, and nobody else, gets Clavia's note that RQ-2301 is already with legal and to reply with anything new (where: q.legal-request-teams-where-the-edit-note-goes, recommended - her 1:1 chat with Clavia, naming RQ-2301); read back: RQ-2301's Activity holds no new line, and the post's other readers see no note.
- Example legal-request.answer-an-edited-post.x.dev-edits-his-slack-message: Given RQ-2310 was raised in Slack from Dev's message in #sales-deals, "@Clavia review the Brightline order form, due Friday". When Dev edits the message to say "due Thursday", then edits it again to add "and the DPA". Then RQ-2310 still says due Friday, and its details are the words he first wrote; after each edit, Dev, and nobody else, gets Clavia's note "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on.", marked Only visible to you (in the thread of his message); read back: RQ-2310's Activity holds no new line, and the channel's other members see no note.

#### legal-request.answer-an-edited-post.r.where-the-note-goes · Where the private note is sent in Teams
**When** the edit is of a Teams post in a channel, **the system shall** send the private note where the open question decides; in a 1:1 chat, it is sent in that chat.
- Status: unknown; open: q.legal-request-teams-where-the-edit-note-goes.
- Example legal-request.answer-an-edited-post.x.priya-edits-her-post: Given RQ-2301 was raised from Priya's post in the Teams channel Sales deals, "Review the Northwind order form, due Friday". When Priya edits the post to say "due Thursday". Then RQ-2301 still says due Friday, and its details are the words she first wrote; Priya, and nobody else, gets Clavia's note that RQ-2301 is already with legal and to reply with anything new (where: q.legal-request-teams-where-the-edit-note-goes, recommended - her 1:1 chat with Clavia, naming RQ-2301); read back: RQ-2301's Activity holds no new line, and the post's other readers see no note.

#### legal-request.answer-an-edited-post.r.where-the-slack-note-goes · Where the private note is sent in Slack
**When** the edited Slack message is in a channel or a thread, **the system shall** send the private note in the thread of the edited message, as a message only the person sees; when it is in the person's direct message with Clavia, it is sent in that direct message.
- Status: decided; answered: q.legal-request-slack-where-the-edit-note-goes.
- Example legal-request.answer-an-edited-post.x.dev-edits-his-slack-message: Given RQ-2310 was raised in Slack from Dev's message in #sales-deals, "@Clavia review the Brightline order form, due Friday". When Dev edits the message to say "due Thursday", then edits it again to add "and the DPA". Then RQ-2310 still says due Friday, and its details are the words he first wrote; after each edit, Dev, and nobody else, gets Clavia's note "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on.", marked Only visible to you (in the thread of his message); read back: RQ-2310's Activity holds no new line, and the channel's other members see no note.

#### legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised · An edit of a message still waiting on the confirm card
**When** the person edits a message whose confirm card has not been pressed yet, **the system shall** leave the card as Clavia read the first words, and the person may press Not now and ask again; nothing is raised until Raise request is pressed.
- Status: decided; answered: q.legal-request-teams-an-edit-before-the-request-is-raised.
- Example legal-request.answer-an-edited-post.x.omar-edits-before-he-confirms: Given Omar tagged Clavia in Partnerships with "Review the Halcyon NDA"; Clavia's confirm card shows that title, and nobody has pressed it. When Omar edits his message to "Review the Halcyon MSA". Then nothing is raised by the edit; the card stays as Clavia read the first words, Review the Halcyon NDA, and Omar can press Not now and ask again; read back: the Intake list shows no new request until Raise request is pressed.

#### legal-request.answer-an-edited-post.r.a-gone-request-gets-no-note · An edit of a post whose request is gone gets nothing
**If** the request the post raised has been deleted, **then the system shall** send no note and do nothing.
- Status: decided.
- Example legal-request.answer-an-edited-post.x.the-request-was-deleted: Given RQ-2305 was raised from Priya's post, and a legal admin has since deleted it. When Priya edits that post. Then Clavia sends no note and nothing is written; read back: the Intake list still has no RQ-2305.
- Example legal-request.answer-an-edited-post.x.priya-edits-her-post: Given RQ-2301 was raised from Priya's post in the Teams channel Sales deals, "Review the Northwind order form, due Friday". When Priya edits the post to say "due Thursday". Then RQ-2301 still says due Friday, and its details are the words she first wrote; Priya, and nobody else, gets Clavia's note that RQ-2301 is already with legal and to reply with anything new (where: q.legal-request-teams-where-the-edit-note-goes, recommended - her 1:1 chat with Clavia, naming RQ-2301); read back: RQ-2301's Activity holds no new line, and the post's other readers see no note.

#### legal-request.answer-an-edited-post.r.a-second-edit · A second edit of the same post
**When** the person edits the same post again, **the system shall** send the note again.
- Status: decided; answered: q.legal-request-teams-an-edit-before-the-request-is-raised.
- Example legal-request.answer-an-edited-post.x.priya-edits-her-post: Given RQ-2301 was raised from Priya's post in the Teams channel Sales deals, "Review the Northwind order form, due Friday". When Priya edits the post to say "due Thursday". Then RQ-2301 still says due Friday, and its details are the words she first wrote; Priya, and nobody else, gets Clavia's note that RQ-2301 is already with legal and to reply with anything new (where: q.legal-request-teams-where-the-edit-note-goes, recommended - her 1:1 chat with Clavia, naming RQ-2301); read back: RQ-2301's Activity holds no new line, and the post's other readers see no note.
- Example legal-request.answer-an-edited-post.x.dev-edits-his-slack-message: Given RQ-2310 was raised in Slack from Dev's message in #sales-deals, "@Clavia review the Brightline order form, due Friday". When Dev edits the message to say "due Thursday", then edits it again to add "and the DPA". Then RQ-2310 still says due Friday, and its details are the words he first wrote; after each edit, Dev, and nobody else, gets Clavia's note "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on.", marked Only visible to you (in the thread of his message); read back: RQ-2310's Activity holds no new line, and the channel's other members see no note.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, it writes nothing; a note Teams or Slack refuses is not sent, and the request is unchanged either way.
- **changed-while-open**: [legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised](../part-4-requests/legal-request/answer-an-edited-post.md) · An edit of a message still waiting on the confirm card (decided; answered: q.legal-request-teams-an-edit-before-the-request-is-raised).
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-request.answer-an-edited-post.r.a-gone-request-gets-no-note](../part-4-requests/legal-request/answer-an-edited-post.md) · An edit of a post whose request is gone gets nothing (decided).
- **empty-input**: [legal-request.answer-an-edited-post.r.an-edit-changes-nothing](../part-4-requests/legal-request/answer-an-edited-post.md) · Editing the original post changes nothing on the request (decided).
- **outside**: [legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal](../part-4-requests/legal-request/answer-an-edited-post.md) · Clavia sends the person a private note that the request is already with legal (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal](../part-4-requests/legal-request/answer-an-edited-post.md) · Clavia sends the person a private note that the request is already with legal (decided).
- **part-done**: n/a, it writes nothing; it sends one note.
- **read-cap**: n/a, it reads the one request the post's thread is joined to.
- **same-time**: [legal-request.answer-an-edited-post.r.a-second-edit](../part-4-requests/legal-request/answer-an-edited-post.md) · A second edit of the same post (decided; answered: q.legal-request-teams-an-edit-before-the-request-is-raised).
- **time**: n/a, an edit at any time after the request is raised gets the same note; nothing waits.
- **who-may**: n/a, Teams and Slack let only the author of a post or message edit it, and the note goes only to that person.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-slack-where-the-edit-note-goes](../part-4-requests/legal-request/answer-an-edited-post.md) (two-way door, answered): In Slack, when the person edits a message in a channel or a thread that raised a request, where does the private note go? Slack can show a message to one person only inside a conversation (Only visible to you), and such a message is not kept: it is gone after a reload or on another device. If no answer: in the thread of the edited message, as a message only they see (the Slack prototype's way).
- [q.legal-request-teams-an-edit-before-the-request-is-raised](../part-4-requests/legal-request/answer-an-edited-post.md) (two-way door, answered): Her words cover an edit after the request is submitted. What happens to an edit made while the confirm card still waits, and does a second edit of a raised post get the note again? If no answer: the card stays as Clavia read the first words, and the person can press Not now and ask again; a second edit gets the note again.
- [q.legal-request-teams-where-the-edit-note-goes](../part-4-requests/legal-request/answer-an-edited-post.md) (two-way door, open): Teams does not let an app post a message in a channel that only one person sees. When the person edits a channel post that raised a request, where does the private note go? If no answer: in the person's 1:1 chat with Clavia, naming the request.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

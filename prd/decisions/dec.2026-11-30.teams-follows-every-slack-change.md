---
id: dec.2026-11-30.teams-follows-every-slack-change
kind: decision
title: Every change made to Clavia's Slack messages on 2026-11-28 holds in Teams too, except Teams' own delivery and the pinned Need legal?
status: agreed
---

# Every change made to Clavia's Slack messages on 2026-11-28 holds in Teams too, except Teams' own delivery and the pinned Need legal?

## 1. Question
Do the changes made to Clavia's Slack messages hold in Teams?

## 2. Choice

```decision
id: dec.2026-11-30.teams-follows-every-slack-change
question: Do the changes made to Clavia's Slack messages hold in Teams?
options: [yes: what the messages say, how they look and what they do follow Slack, and Teams keeps its own delivery (the replies to a post, the 1:1 chat, Teams' Reply, the Teams form); Teams keeps no pinned Need legal? | only the box and the confirm follow Slack]
chosen: yes: what the messages say, how they look and what they do follow Slack, and Teams keeps its own delivery (the replies to a post, the 1:1 chat, Teams' Reply, the Teams form); Teams keeps no pinned Need legal?
reason: pm:request-2026-11-30-teams-message-boxes.md "also any thing that was changed in slack should be applied to teams too just specifics like replying on the message and all of that rule reaons different"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-30
answers: []
changes: [legal-activity.post-update-to-channel.r.one-line-and-one-sentence, legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason, legal-activity.post-update-to-channel.r.every-requester-view-update-goes-to-teams, legal-request.post-request-created-message.r.the-teams-card, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered, legal-request.read-channel-ask.r.which-replies-go-in-a-box, legal-request.raise-from-channel.r.the-teams-confirm-card, legal-request.raise-from-channel.r.the-confirm-is-a-typed-yes-or-no, legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no, legal-request.offer-two-ways-to-ask.r.the-same-two-ways-in-teams, legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised]
may_change_if: the PM wants Teams to differ from Slack somewhere
```

## 3. Why
Nishtha Sharma said it in chat on 2026-11-30, after asking that Teams box only what Slack boxes
(dec.2026-11-30.teams-boxes-only-what-slack-boxes, dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no).
Asked on a card whether Teams should now get a pinned Need legal?, she picked "No, keep it Slack only"
(pm:request-2026-11-30-teams-message-boxes.md "No, keep it Slack only"), so
dec.2026-11-28.teams-keeps-no-pinned-need-legal stands.

Already true in Teams before this and left as it was: legal's message carries its file
(dec.2026-11-28.legals-file-goes-on-every-source), "<first name> from legal says:", somebody else's
reply added (dec.2026-11-28.teams-adds-someone-else-as-slack-does), the human tone and Clavia's own
words (dec.2026-11-28.plain-chat-messages-read-like-a-person), the confidential-ask wording, the ask
for missing details as a plain message with the form as a link, and the confirmations and file lines.

Exceptions: the pinned Need legal?, and Teams' own mechanics, the replies to a post, the 1:1 chat
(where a line still names the request), Teams' Reply, the Teams form, and how Teams delivers a message.
How a form link opens the Teams form is an engineering question
(q.legal-request-teams-how-a-form-link-opens-the-form).

**Changed for 1:1 chats on 2026-12-02.** The request-created card's foot line, dropped here to follow
Slack, comes back in a Teams 1:1 chat only, saying to use Reply on the card
(dec.2026-12-02.the-teams-card-says-to-use-reply-in-a-1-1-chat). A card under a channel post still has
none.

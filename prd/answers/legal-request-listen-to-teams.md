---
id: book.answer-legal-request-listen-to-teams
kind: generated
title: What happens when someone does this: Hear each new message on Teams
status: generated
---

# What happens when: Hear each new message on Teams

Action `legal-request.listen-to-teams`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/listen-to-teams.md](../part-4-requests/legal-request/listen-to-teams.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside).
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 3 (1 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Teams' listener, set up once Teams is connected (legal-intake-settings.connect-teams). Graph tells it a message exists; it fetches that message, then gives it to legal-request.notice-channel-ask. Since 2026-11-25 it also hears what the other Teams ways in need: a 1:1 chat with Clavia, a press on Clavia's confirm card, a submitted Teams form, a Teams Reply in a 1:1 chat, and an edit of a post that raised a request (legal-request.listen-to-teams.r.hears-what-the-other-ways-in-need).

(from [part-4-requests/legal-request/listen-to-teams.md](../part-4-requests/legal-request/listen-to-teams.md))

## 2. Rules it follows

#### legal-request.listen-to-teams.r.hears-each-new-message · Each new message on Teams is heard and handed to the doorway test
**When** the Teams notice, which holds only ids, so the message is fetched first: team, channel or chat, message id and sender arrives, **the system shall** pass it on to legal-request.notice-channel-ask.
- Status: unknown; open: q.legal-request-channel-how-a-mention-is-noticed.
- Example legal-request.listen-to-teams.x.a-new-message: Given Teams is connected (legal-intake-settings.connect-teams). When Priya sends a message on Teams that tags the app or reaches legal's mailbox. Then it is handed to the doorway test with its handles; read back: one reply from Clavia comes back in the same thread.

#### legal-request.listen-to-teams.r.hears-nothing-twice · A message Teams sends twice is handed on once
**When** Graph tells of a Teams message id already fetched, **the system shall** fetch nothing more.
- Status: unknown; open: q.legal-request-channel-a-second-delivery.
- Example legal-request.listen-to-teams.x.sent-twice: Given Priya's message on Teams was handed on. When Teams delivers the same message again. Then it is not handed on again; read back: Priya's thread holds one reply from Clavia.

#### legal-request.listen-to-teams.r.hears-what-the-other-ways-in-need · It also hears the 1:1 chat, a typed yes or no to Clavia's confirm, the Teams form, a Reply in a 1:1 chat, and an edit of a post
**When** a person writes in their 1:1 chat with Clavia, answers Clavia's confirm with a typed yes or no, submits the Teams form, uses Teams' Reply on one of Clavia's messages in a 1:1 chat, or edits a post or message, **the system shall** hand the message to legal-request.notice-channel-ask, the yes or no to legal-request.raise-from-channel, the form to legal-request.submit-slack-form, the Reply to legal-request.route-teams-chat-reply, and the edit of a post that raised a request to legal-request.answer-an-edited-post.
- Status: decided.
- Example legal-request.listen-to-teams.x.an-edit-is-heard: Given RQ-2302 was raised from Priya's post in Sales deals. When Priya edits that post. Then the edit is handed to legal-request.answer-an-edited-post, not to the doorway test; read back: RQ-2302 is unchanged, and no second request is made from the edited words.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md). Open question: A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known?
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only while Teams is connected, and says so on Settings when it is not (decided).
- **empty-input**: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · Only a tag of Clavia counts; naming a lawyer or the legal team does not (decided).
- **outside**: [legal-request.listen-to-teams.r.hears-each-new-message](../part-4-requests/legal-request/listen-to-teams.md) · Each new message on Teams is heard and handed to the doorway test (unknown; open: q.legal-request-channel-how-a-mention-is-noticed).
- **outside-must-not-hold**: n/a, it sends nothing out.
- **outside-value**: [legal-request.listen-to-teams.r.hears-each-new-message](../part-4-requests/legal-request/listen-to-teams.md) · Each new message on Teams is heard and handed to the doorway test (unknown; open: q.legal-request-channel-how-a-mention-is-noticed).
- **part-done**: n/a, it writes nothing; it hands one message on.
- **read-cap**: n/a, each run reads one message.
- **same-time**: [legal-request.listen-to-teams.r.hears-nothing-twice](../part-4-requests/legal-request/listen-to-teams.md) · A message Teams sends twice is handed on once (unknown; open: q.legal-request-channel-a-second-delivery).
- **time**: [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md). Open question: The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message?
- **who-may**: n/a, Teams starts this run, never a person.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only while Teams is connected, and says so on Settings when it is not (decided).
- [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · Only a tag of Clavia counts; naming a lawyer or the legal team does not (decided).

## 10. Open questions on the way

- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message? If no answer: one listener per workspace; the run keeps a message that tags the app, is in legal's own channel, or is a direct message to the app; it passes by its own and other bots' messages, edits and deletes.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

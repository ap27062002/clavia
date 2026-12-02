---
id: book.answer-legal-request-listen-to-slack
kind: generated
title: What happens when someone does this: Hear each new message on Slack
status: generated
---

# What happens when: Hear each new message on Slack

Action `legal-request.listen-to-slack`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/listen-to-slack.md](../part-4-requests/legal-request/listen-to-slack.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside).
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 4 (1 decided, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Slack's listener, set up when Slack is connected (legal-intake-settings.connect-slack). It takes every message event the workspace sends and passes it to the doorway test, legal-request.notice-channel-ask. Since 2026-11-27 it also hands an edit of a message that raised a request to legal-request.answer-an-edited-post (legal-request.listen-to-slack.r.hands-on-an-edit).

(from [part-4-requests/legal-request/listen-to-slack.md](../part-4-requests/legal-request/listen-to-slack.md))

## 2. Rules it follows

#### legal-request.listen-to-slack.r.hears-each-new-message · Each new message on Slack is heard and handed to the doorway test
**When** the event Slack sends for each message: its team, channel, message time, thread time and the sender's Slack id arrives, **the system shall** pass it on to legal-request.notice-channel-ask.
- Status: unknown; open: q.legal-request-channel-how-a-mention-is-noticed.
- Example legal-request.listen-to-slack.x.a-new-message: Given Slack is connected (legal-intake-settings.connect-slack). When Priya sends a message on Slack that tags the app or reaches legal's mailbox. Then it is handed to the doorway test with its handles; read back: one reply from Clavia comes back in the same thread.

#### legal-request.listen-to-slack.r.hears-nothing-twice · A message Slack sends twice is handed on once
**When** Slack retries an event whose event id was already taken, **the system shall** drop the retry.
- Status: unknown; open: q.legal-request-channel-a-second-delivery.
- Example legal-request.listen-to-slack.x.sent-twice: Given Priya's message on Slack was handed on. When Slack delivers the same message again. Then it is not handed on again; read back: Priya's thread holds one reply from Clavia.

#### legal-request.listen-to-slack.r.hands-on-an-edit · An edit of a message that raised a request goes to the edit note, not to the doorway test
**When** Slack says a message was edited, and that message raised a request, **the system shall** hand the edit to legal-request.answer-an-edited-post, and not to the doorway test, so no second request is made from the edited words.
- Status: decided.
- Example legal-request.listen-to-slack.x.an-edit-is-heard: Given RQ-2310 was raised from Dev's message in #sales-deals. When Dev edits that message. Then the edit is handed to legal-request.answer-an-edited-post, not to the doorway test; read back: RQ-2310 is unchanged, and no second request is made from the edited words.

#### legal-request.listen-to-slack.r.what-counts-as-an-edit · Which changes Slack sends count as the person's edit
**When** Slack sends a change to a message, **the system shall** count it as the person's edit only as the open question decides; Slack also sends a change when it adds a link preview or a reply count, which nobody typed.
- Status: unknown; open: q.legal-request-slack-what-counts-as-an-edit.
- Example legal-request.listen-to-slack.x.a-link-preview-is-no-edit: Given RQ-2311 was raised from Dev's message, which holds a link. When Slack adds the link's preview to the message, and Dev types nothing. Then no edit note is sent (q.legal-request-slack-what-counts-as-an-edit, recommended - only a change of the words by the author counts); read back: Dev's thread holds no note from Clavia, and RQ-2311 is unchanged.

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
- **deleted-link**: [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- **empty-input**: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · Only a tag of Clavia counts; naming a lawyer or the legal team does not (decided).
- **outside**: [legal-request.listen-to-slack.r.hears-each-new-message](../part-4-requests/legal-request/listen-to-slack.md) · Each new message on Slack is heard and handed to the doorway test (unknown; open: q.legal-request-channel-how-a-mention-is-noticed).
- **outside-must-not-hold**: n/a, it sends nothing out.
- **outside-value**: [legal-request.listen-to-slack.r.hears-each-new-message](../part-4-requests/legal-request/listen-to-slack.md) · Each new message on Slack is heard and handed to the doorway test (unknown; open: q.legal-request-channel-how-a-mention-is-noticed).
- **part-done**: n/a, it writes nothing; it hands one message on.
- **read-cap**: n/a, each run reads one message.
- **same-time**: [legal-request.listen-to-slack.r.hears-nothing-twice](../part-4-requests/legal-request/listen-to-slack.md) · A message Slack sends twice is handed on once (unknown; open: q.legal-request-channel-a-second-delivery).
- **time**: [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md). Open question: The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message?
- **who-may**: n/a, Slack starts this run, never a person.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · Only a tag of Clavia counts; naming a lawyer or the legal team does not (decided).

## 10. Open questions on the way

- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message? If no answer: one listener per workspace; the run keeps a message that tags the app, is in legal's own channel, or is a direct message to the app; it passes by its own and other bots' messages, edits and deletes.
- [q.legal-request-slack-what-counts-as-an-edit](../part-4-requests/legal-request/listen-to-slack.md) (two-way door, open): Slack sends a changed-message event when a person edits a message, and also when Slack itself changes it (a link preview, a reply count, a file shared). Which of these counts as the person's edit and gets the note? If no answer: only a change of the message's words by its author.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

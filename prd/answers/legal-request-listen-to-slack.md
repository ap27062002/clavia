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
- **Its own rules:** 2 (2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Slack's listener, set up when Slack is connected (legal-intake-settings.connect-slack). It takes every message event the workspace sends and passes it to the doorway test, legal-request.notice-channel-ask.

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
- **deleted-link**: [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- **empty-input**: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · What counts as mentioning legal is a tag of the app or of legal's group (unknown; open: q.legal-request-channel-what-counts-as-naming-legal).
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

- [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · What counts as mentioning legal is a tag of the app or of legal's group (unknown; open: q.legal-request-channel-what-counts-as-naming-legal).

## 10. Open questions on the way

- [q.legal-request-channel-what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, open): A mention of legal makes an ask. What is a mention of legal - a tag of the app, a tag of legal's group handle, or the word legal in a sentence? Each wider choice means Clavia reads more of what people write. If no answer: wait.
- [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named. If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message? If no answer: one listener per workspace; the run keeps a message that tags the app or legal's group, is in legal's own channel, or is a direct message to the app; it passes by its own and other bots' messages, edits and deletes.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

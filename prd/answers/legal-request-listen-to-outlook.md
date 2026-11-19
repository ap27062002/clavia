---
id: book.answer-legal-request-listen-to-outlook
kind: generated
title: What happens when someone does this: Hear each new message on Outlook
status: generated
---

# What happens when: Hear each new message on Outlook

Action `legal-request.listen-to-outlook`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/listen-to-outlook.md](../part-4-requests/legal-request/listen-to-outlook.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside).
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). The Outlook mailbox listener, set up with legal-intake-settings.connect-outlook-mailbox. Every mail that lands in legal's Outlook mailbox goes to legal-request.notice-channel-ask, unless a machine sent it.

(from [part-4-requests/legal-request/listen-to-outlook.md](../part-4-requests/legal-request/listen-to-outlook.md))

## 2. Rules it follows

#### legal-request.listen-to-outlook.r.hears-each-new-message · Each new message on Outlook is heard and handed to the doorway test
**When** a mail landing in legal's Outlook mailbox, with its conversation id, message id and From address arrives, **the system shall** pass it on to legal-request.notice-channel-ask.
- Status: unknown; open: q.legal-request-channel-how-mail-arrives.
- Example legal-request.listen-to-outlook.x.a-new-message: Given Outlook is connected (legal-intake-settings.connect-outlook-mailbox). When Priya sends a message on Outlook that tags the app or reaches legal's mailbox. Then it is handed to the doorway test with its handles; read back: one reply from Clavia comes back in the same thread.

#### legal-request.listen-to-outlook.r.hears-nothing-twice · A message Outlook sends twice is handed on once
**When** Outlook's push and the catch-up look both bring one message id, **the system shall** pass on only the first.
- Status: unknown; open: q.legal-request-channel-a-second-delivery.
- Example legal-request.listen-to-outlook.x.sent-twice: Given Priya's message on Outlook was handed on. When Outlook delivers the same message again. Then it is not handed on again; read back: Priya's thread holds one reply from Clavia.

#### legal-request.listen-to-outlook.r.a-machine-mail-is-no-ask · An auto-reply, a bounce, or a mail from legal's own mailbox is never an ask
**When** a mail is an automatic reply, a bounce, or was sent by legal's own mailbox, **the system shall** pass it by, so Clavia never answers a machine or itself.
- Status: unknown; open: q.legal-request-channel-a-mail-that-is-a-machine.
- Example legal-request.listen-to-outlook.x.an-out-of-office: Given Clavia replied to Omar's mail. When Omar's out-of-office reply lands in legal's mailbox. Then it is passed by; Clavia sends nothing; read back: Omar's mail thread holds one reply from Clavia.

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
- **deleted-link**: [legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · It listens only while an Outlook mailbox is connected, and says so on Settings when it is not (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- **empty-input**: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · What counts as mentioning legal is a tag of the app or of legal's group (unknown; open: q.legal-request-channel-what-counts-as-naming-legal).
- **mail-loop**: [legal-request.listen-to-outlook.r.a-machine-mail-is-no-ask](../part-4-requests/legal-request/listen-to-outlook.md) · An auto-reply, a bounce, or a mail from legal's own mailbox is never an ask (unknown; open: q.legal-request-channel-a-mail-that-is-a-machine).
- **outside**: [legal-request.listen-to-outlook.r.hears-each-new-message](../part-4-requests/legal-request/listen-to-outlook.md) · Each new message on Outlook is heard and handed to the doorway test (unknown; open: q.legal-request-channel-how-mail-arrives).
- **outside-must-not-hold**: n/a, it sends nothing out.
- **outside-value**: [legal-request.listen-to-outlook.r.hears-each-new-message](../part-4-requests/legal-request/listen-to-outlook.md) · Each new message on Outlook is heard and handed to the doorway test (unknown; open: q.legal-request-channel-how-mail-arrives).
- **part-done**: n/a, it writes nothing; it hands one message on.
- **read-cap**: n/a, each run reads one message.
- **same-time**: [legal-request.listen-to-outlook.r.hears-nothing-twice](../part-4-requests/legal-request/listen-to-outlook.md) · A message Outlook sends twice is handed on once (unknown; open: q.legal-request-channel-a-second-delivery).
- **time**: [q.legal-request-channel-how-mail-arrives](../part-4-requests/legal-request/listen-to-outlook.md). Open question: How does a new mail reach the run? The platform can push a notice for a new Outlook mail, with a subscription that must be renewed, or look every few minutes. For Gmail it looks every few minutes, or takes a push that names only the mailbox and a history id.
- **who-may**: n/a, Outlook starts this run, never a person.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · It listens only while an Outlook mailbox is connected, and says so on Settings when it is not (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · What counts as mentioning legal is a tag of the app or of legal's group (unknown; open: q.legal-request-channel-what-counts-as-naming-legal).

## 10. Open questions on the way

- [q.legal-request-channel-what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, open): A mention of legal makes an ask. What is a mention of legal - a tag of the app, a tag of legal's group handle, or the word legal in a sentence? Each wider choice means Clavia reads more of what people write. If no answer: wait.
- [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named. If no answer: wait.
- [q.legal-request-channel-a-mail-that-is-a-machine](../part-4-requests/legal-request/listen-to-outlook.md) (two-way door, open): A mail that a machine sent (an out-of-office, a bounce, a list mail, or Clavia's own reply) lands in legal's mailbox. How is it known, so Clavia does not answer it and start a loop? If no answer: by the mail's own auto-reply and bounce headers, and by a sender that is legal's own mailbox; such a mail is passed by.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-how-mail-arrives](../part-4-requests/legal-request/listen-to-outlook.md) (two-way door, open): How does a new mail reach the run? The platform can push a notice for a new Outlook mail, with a subscription that must be renewed, or look every few minutes. For Gmail it looks every few minutes, or takes a push that names only the mailbox and a history id. If no answer: a push where the platform has one, with its subscription renewed before it ends and a catch-up look when a notice was missed; else a look every 5 minutes.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

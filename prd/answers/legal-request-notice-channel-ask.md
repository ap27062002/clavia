---
id: book.answer-legal-request-notice-channel-ask
kind: generated
title: What happens when someone does this: Notice a message in Slack, Teams or a mailbox that may be an ask for legal
status: generated
---

# What happens when: Notice a message in Slack, Teams or a mailbox that may be an ask for legal

Action `legal-request.notice-channel-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/notice-channel-ask.md](../part-4-requests/legal-request/notice-channel-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Hear each new message on Slack; the action Hear each new message on Teams; the action Hear each new message on Outlook; the action Hear each new message on Gmail.
- **Its own rules:** 10 (8 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). This is the listening. Something watches each connected Slack
workspace, Teams tenant and legal mailbox. For each new message it decides one thing only: did this
message come through a doorway? If yes, it hands the message to legal-request.read-channel-ask. If
no, it does nothing and keeps nothing. It writes nothing in the app.

The doorways are three in Slack (a mention, legal's own channel, a direct message to the app),
three in Teams (a mention, legal's own Teams channel, a person's 1:1 chat with Clavia), and a mail to legal's mailbox. In Teams the request form opens from Clavia's two options
and carries no message. What a mention is, where each channel is connected,
and which mailbox listens are questions below.

(from [part-4-requests/legal-request/notice-channel-ask.md](../part-4-requests/legal-request/notice-channel-ask.md))

## 2. Rules it follows

#### legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway · A tag of Clavia, anywhere the app can see, is a doorway
**When** a new message in a connected Slack workspace or Teams tenant tags the app, in any channel, chat or thread, **the system shall** hand it to legal-request.read-channel-ask, and **shall not** raise anything itself.
- Status: decided.
- Example legal-request.notice-channel-ask.x.a-tag-in-a-deal-channel: Given Slack is connected, and the app is in the channel #deal-acme. When Priya writes in #deal-acme "@Clavia can legal look at the Acme NDA?". Then the message is handed to the reading, with doorway mention; no request is made yet; read back: the Intake list shows no new request until Priya lets the reading stand.

#### legal-request.notice-channel-ask.r.slack-has-three-doorways · In Slack, a mention, legal's own channel and a direct message are each a doorway
**When** a new message arrives in Slack that tags the app, or is written in legal's own channel, or is a direct message to the app, **the system shall** hand it to legal-request.read-channel-ask with the doorway it came through.
- Status: decided.
- Example legal-request.notice-channel-ask.x.three-doorways: Given Slack is connected; #ask-legal is legal's own channel. When Priya tags the app in #deal-acme, Omar writes "renewal question" in #ask-legal with no tag, and Lena sends the app a direct message. Then all three are handed to the reading, with doorways mention, legal's channel and direct message; read back: each of the three threads gets one reply from Clavia.

#### legal-request.notice-channel-ask.r.what-counts-as-naming-legal · Only a tag of Clavia counts; naming a lawyer or the legal team does not
**When** a message holds a tag, **the system shall** count it as an ask only when it tags the app, and **shall not** count a tag of a lawyer, a tag of the legal team's group handle, or the plain word "legal" written in a sentence.
- Status: decided.
- Example legal-request.notice-channel-ask.x.the-word-legal-is-not-a-tag: Given Slack is connected, and the workspace has the group handle @legal and a lawyer, @sam. When Priya writes "legal will want to see this" with no tag, Omar writes "@legal please check clause 9", Lena writes "@sam can you look?", and Ken writes "@Clavia please check clause 9". Then Priya's, Omar's and Lena's messages are passed by; Ken's message is handed to the reading; read back: only Ken's thread gets a reply from Clavia.

#### legal-request.notice-channel-ask.r.a-mail-to-legals-mailbox-is-a-doorway · A mail sent or copied to legal's mailbox is a doorway
**When** a new mail arrives in legal's connected mailbox, as a To or a Cc, **the system shall** hand it to legal-request.reply-to-mail-ask.
- Status: decided.
- Example legal-request.notice-channel-ask.x.a-mail-copied-to-legal: Given legal@acme.example is legal's connected mailbox. When Omar sends a mail to a supplier and copies legal@acme.example. Then the mail is handed to the mail reply; read back: Omar gets one reply mail from Clavia in the same mail thread.

#### legal-request.notice-channel-ask.r.the-apps-own-messages-are-never-noticed · The app's own messages and other bots' messages are never an ask
**When** a new message was written by the app itself or by another bot, **the system shall** pass it by, so Clavia's own replies in a thread never start a new reading.
- Status: unknown; open: q.legal-request-channel-how-a-mention-is-noticed.
- Example legal-request.notice-channel-ask.x.clavias-own-reply: Given Clavia has just replied "Was this for legal?" in #ask-legal. When the channel delivers Clavia's own reply as a new message. Then it is passed by, and no second reply is written; read back: the thread holds one reply from Clavia.

#### legal-request.notice-channel-ask.r.a-second-delivery-does-nothing · The same message delivered twice is noticed once
**When** the channel delivers a message it has already delivered, **the system shall** do nothing the second time, so one message never gets two readings or two replies.
- Status: unknown; open: q.legal-request-channel-a-second-delivery.
- Example legal-request.notice-channel-ask.x.slack-sends-it-again: Given Priya's tag in #deal-acme was delivered and is being read. When Slack delivers the same message again. Then nothing happens the second time; read back: Priya's thread holds one reading from Clavia, not two.

#### legal-request.notice-channel-ask.r.nothing-is-kept-of-a-message-that-is-no-ask · A message that came through no doorway leaves no trace
**When** a message came through no doorway, **the system shall** keep nothing of it at all, not its words, its sender, its time or a count.
- Status: decided; answered: q.legal-request-channel-a-message-that-is-no-ask.
- Example legal-request.notice-channel-ask.x.chatter-in-a-deal-channel: Given the app is in #deal-acme. When Priya writes "lunch at 1?" with no tag. Then nothing is read, answered or kept; read back: no record of the app holds Priya's words.

#### legal-request.notice-channel-ask.r.a-reply-in-a-waiting-or-joined-thread-is-a-doorway · A reply in a thread where Clavia waits, or that is joined to a request, is a doorway too
**When** a message is written in a thread where Clavia's last reply waits on the person, or in a thread joined to a request, **the system shall** hand it on with no tag needed: to the reading when Clavia waits, and to legal-activity.take-channel-reply when the thread is joined.
- Status: decided.
- Example legal-request.notice-channel-ask.x.priya-answers-without-a-tag: Given Clavia asked Priya "Raise it as a request?" in #deal-acme. When Priya replies "yes" with no tag. Then her yes is handed to the reading; read back: the thread shows "Raised as RQ-2140".

#### legal-request.notice-channel-ask.r.teams-has-its-ways-in · In Teams, a mention, legal's own channel and a 1:1 chat with Clavia are each a doorway
**When** a new message arrives in Teams that tags Clavia in a channel or a chat, or is written in legal's own Teams channel, named by a Legal Admin, or is written in a person's 1:1 chat with Clavia, **the system shall** hand it to legal-request.read-channel-ask with the doorway it came through, and **shall** hand on no other Teams message.
- Status: decided.
- Example legal-request.notice-channel-ask.x.teams-ways-in: Given Teams is connected (legal-intake-settings.connect-teams). When Priya writes "Can we share pricing under the Acme NDA?" in her 1:1 chat with Clavia, and Omar writes "lunch at 1?" in Partnerships without tagging Clavia. Then Priya's message is handed to the reading as a 1:1 chat ask; Omar's line is not legal's own channel and tags nobody, so nothing is handed on for it; read back: Clavia's reply to Priya comes back in her 1:1 chat, and Partnerships holds no reply from Clavia.

#### legal-request.notice-channel-ask.r.a-message-in-the-legal-requests-channel · A message in legal's own Teams channel is a doorway even with no tag of Clavia
**When** a person writes in legal's own Teams channel, named by a Legal Admin, without tagging Clavia, **the system shall** hand it to legal-request.read-channel-ask as a message in legal's own channel, so Clavia's first reply asks only whether it was for legal, as in Slack's channel of legal's own.
- Status: decided.
- Example legal-request.notice-channel-ask.x.a-line-in-legal-requests: Given Teams is connected, and Lena, a Legal Admin, named Contracts desk as legal's own Teams channel when she connected it. When Omar writes "who reviews DPAs here?" in Contracts desk without tagging Clavia. Then his message is handed to the reading as a message in legal's own channel; Clavia replies in a thread under it "Was this for legal?"; read back: the Intake list shows no new request until somebody in that thread says yes.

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
- **edited-or-deleted-message**: [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md). Open question: The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message?
- **empty-input**: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) · Only a tag of Clavia counts; naming a lawyer or the legal team does not (decided).
- **outside**: [legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway](../part-4-requests/legal-request/notice-channel-ask.md) · A tag of Clavia, anywhere the app can see, is a doorway (decided).
- **outside-must-not-hold**: n/a, this run sends nothing out; the reading writes the first reply.
- **outside-value**: [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md). Open question: The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message?
- **part-done**: n/a, it writes nothing; a run that stops hands nothing on, and the message is noticed again only if the channel delivers it again.
- **read-cap**: n/a, each run reads one message, never a list.
- **same-time**: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing](../part-4-requests/legal-request/notice-channel-ask.md) · The same message delivered twice is noticed once (unknown; open: q.legal-request-channel-a-second-delivery).
- **time**: n/a, a message is noticed when it arrives; no timer or deadline is read.
- **who-may**: n/a, the channel connector starts this run, never a person, and it carries no caller to test.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (conflict; open: q.legal-intake-settings-where-channels-are-connected).

## 10. Open questions on the way

- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-request-channel-a-mention-of-legal-without-clavia](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, answered): Somebody writes that they need legal to look at something, naming a lawyer or the legal team, without tagging Clavia. Is that a doorway? If no answer: no: only a mention of Clavia counts, so legal is summoned by tagging the app and not by being talked about.
- [q.legal-request-channel-a-message-that-is-no-ask](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, answered): The app hears every message in every channel it is in. Is anything kept of a message that came through no doorway: its words, its sender, its time, a count? If no answer: wait.
- [q.legal-request-channel-what-counts-as-naming-legal](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, answered): A mention of legal makes an ask. What is a mention of legal - a tag of the app, a tag of legal's group handle, or the word legal in a sentence? Each wider choice means Clavia reads more of what people write. If no answer: wait.
- [q.legal-request-channel-which-mailbox-listens](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, answered): Which mailbox does mail come in on? Outlook today is each person's own connection, for sending from Email with Outlook. A mail ask needs a mailbox that is legal's. The platform can read one mailbox for the whole company, on Outlook or on Gmail. If no answer: wait.
- [q.legal-request-teams-a-message-in-the-legal-requests-channel](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, answered): In Teams, legal's own channel is named by a Legal Admin. Is a message written there without tagging Clavia an ask, as every message in Slack's channel of legal's own is? If no answer: wait.
- [q.legal-request-channel-a-second-delivery](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known? If no answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent.
- [q.legal-request-channel-how-a-mention-is-noticed](../part-4-requests/legal-request/notice-channel-ask.md) (two-way door, open): The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message? If no answer: one listener per workspace; the run keeps a message that tags the app, is in legal's own channel, or is a direct message to the app; it passes by its own and other bots' messages, edits and deletes.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

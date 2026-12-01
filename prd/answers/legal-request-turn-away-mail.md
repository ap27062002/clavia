---
id: book.answer-legal-request-turn-away-mail
kind: generated
title: What happens when someone does this: Turn a mail away with one reply when it is not a legal matter
status: generated
---

# What happens when: Turn a mail away with one reply when it is not a legal matter

Action `legal-request.turn-away-mail`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/turn-away-mail.md](../part-4-requests/legal-request/turn-away-mail.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the Not a legal matter kind on The situations Clavia writes an email for from legal's shared address; the Only for people in the company kind on The situations Clavia writes an email for from legal's shared address; Channel (outside); the action Reply to a mail ask first, by its kind, and raise it once the sender confirms.
- **Its own rules:** 6 (2 decided, 3 removed, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A mail to legal's shared address that is not a legal matter
raises nothing. It gets one reply saying who to ask instead. It works the same in Outlook and Gmail.
Aashima Chopra asked for it on 2026-11-24. It meets an earlier ruling: today a general ask Clavia
cannot answer gets an offer to raise a request. That stands until she answers on a card.

Her request also turned away a mail from somebody outside the company. On 2026-11-24 she answered
that mail works the same as Slack (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack).
So nobody is turned away for being outside the company: see
legal-request.match-channel-sender.r.the-asker-is-matched-by-address. The rules for that turn-away
are removed below.

(from [part-4-requests/legal-request/turn-away-mail.md](../part-4-requests/legal-request/turn-away-mail.md))

## 2. Rules it follows

#### legal-request.turn-away-mail.r.an-outside-sender-is-turned-away · Removed: a mail from outside the company got one reply and raised nothing
**If** a mail to legal's shared address comes from somebody outside the company, **then the system shall** reply once, saying the address is only for people in the company and asking them to go through their contact in the company, and **shall** raise no request, whatever the mail asks.
- Status: removed; answered: q.legal-request-mail-an-outside-sender-is-turned-away.

#### legal-request.turn-away-mail.r.who-counts-as-in-the-company · Removed: who counted as somebody in the company
**When** Clavia decides whether a mail's sender is in the company, **the system shall** count them in when their address is on the same mail domain as legal's shared address, or belongs to a user of the app, and out otherwise.
- Status: removed; answered: q.legal-request-mail-who-is-in-the-company.

#### legal-request.turn-away-mail.r.replies-once · Removed: an outside sender got one reply in a thread, not one per mail
**When** an outside sender mails again in a thread Clavia has already turned away, **the system shall** send nothing more; a new mail of theirs, in a new thread, gets one reply of its own.
- Status: removed; answered: q.legal-request-mail-what-replies-once-means.

#### legal-request.turn-away-mail.r.not-a-legal-matter · A mail that is not a legal matter gets one reply saying who to ask, and raises nothing
**When** a mail to legal's shared address asks for something that is not a legal matter, **the system shall** reply saying who to ask instead, and **shall** raise no request and offer none.
- Status: unknown; open: q.legal-request-mail-a-mail-that-is-not-for-legal.
- Example legal-request.turn-away-mail.x.ken-asks-about-his-laptop: Given Ken (ken@acme.example) is in the company. When Ken mails legal@acme.example "My laptop will not start, who can fix it?". Then Ken gets one plain email, written by Clavia, saying legal does not handle this and it is one for IT, with no name or address; read back: the Intake list shows no new request, and Ken's thread holds no offer to raise one.
- Example legal-request.turn-away-mail.x.omar-is-in-the-company: Given Omar (omar@acme.example) mails legal@acme.example. When Omar mails "Please review the attached Globex NDA" with Globex-NDA.pdf. Then Omar is not turned away; the mail is a legal matter and gets Clavia's reading, as every mail ask does; read back: Omar's mail thread holds Clavia's reading and no turn-away reply.

#### legal-request.turn-away-mail.r.who-to-ask-instead · Who to ask instead: the team when the mail plainly says it, else the person's manager or the relevant team, never a guess
**When** Clavia replies that a mail is not a legal matter, **the system shall** say that legal does not handle it, name the team it belongs to (such as IT, HR, Finance or Facilities) only when the mail's words make it plain, and otherwise suggest the person checks with their manager or the relevant team; **shall** never guess, and **shall** give no person's name and no address it was not given.
- Status: decided; answered: q.legal-request-mail-who-to-ask-instead.
- Example legal-request.turn-away-mail.x.ken-asks-about-his-laptop: Given Ken (ken@acme.example) is in the company. When Ken mails legal@acme.example "My laptop will not start, who can fix it?". Then Ken gets one plain email, written by Clavia, saying legal does not handle this and it is one for IT, with no name or address; read back: the Intake list shows no new request, and Ken's thread holds no offer to raise one.

#### legal-request.turn-away-mail.r.made-from-its-template · The turn-away reply is written by Clavia in the plain email format
**When** Clavia turns away a mail that is not a legal matter, **the system shall** write the one reply itself, in the plain email format (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template), with no template.
- Status: decided.
- Example legal-request.turn-away-mail.x.ken-asks-about-his-laptop: Given Ken (ken@acme.example) is in the company. When Ken mails legal@acme.example "My laptop will not start, who can fix it?". Then Ken gets one plain email, written by Clavia, saying legal does not handle this and it is one for IT, with no name or address; read back: the Intake list shows no new request, and Ken's thread holds no offer to raise one.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Not a legal matter (kind.intake-mail-template.not-legal): the Not a legal matter kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.not-legal](../part-4-requests/kinds-intake-mail-template.md).
- Only for people in the company (kind.intake-mail-template.outside-sender): the Only for people in the company kind on The situations Clavia writes an email for from legal's shared address. Home: [kind.intake-mail-template.outside-sender](../part-4-requests/kinds-intake-mail-template.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md). Open question: Clavia's reply into a channel or a mail fails or times out. What happens?
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · It listens only while a Gmail mailbox is connected, and says so where channels are connected (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- **empty-input**: n/a, an empty mail is asked for the details (legal-request.ask-for-mail-details), whoever sent it.
- **outside**: [legal-request.turn-away-mail.r.not-a-legal-matter](../part-4-requests/legal-request/turn-away-mail.md) · A mail that is not a legal matter gets one reply saying who to ask, and raises nothing (unknown; open: q.legal-request-mail-a-mail-that-is-not-for-legal).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-request.turn-away-mail.r.who-to-ask-instead](../part-4-requests/legal-request/turn-away-mail.md) · Who to ask instead: the team when the mail plainly says it, else the person's manager or the relevant team, never a guess (decided; answered: q.legal-request-mail-who-to-ask-instead).
- **read-cap**: n/a, it reads one mail, never a list.
- **same-time**: [legal-request.turn-away-mail.r.not-a-legal-matter](../part-4-requests/legal-request/turn-away-mail.md) · A mail that is not a legal matter gets one reply saying who to ask, and raises nothing (unknown; open: q.legal-request-mail-a-mail-that-is-not-for-legal).
- **server-check**: [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched](../part-4-requests/legal-request/match-channel-sender.md) · A sender whose address the channel cannot vouch for is not matched to a user (unknown; open: q.legal-request-channel-a-forged-sender).
- **time**: n/a, the reply is sent when the mail is read.
- **who-may**: n/a, a sender is not turned away for who they are; one outside the company is taken as any sender (legal-request.match-channel-sender.r.the-asker-is-matched-by-address, dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack).
- **who-receives**: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · It listens only while a Gmail mailbox is connected, and says so where channels are connected (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched](../part-4-requests/legal-request/match-channel-sender.md) · A sender whose address the channel cannot vouch for is not matched to a user (unknown; open: q.legal-request-channel-a-forged-sender).
- [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).
- [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail](../part-4-requests/legal-request/reply-to-mail-ask.md) · The reply goes to everyone on the mail, as reply-all (decided; answered: q.legal-request-channel-who-the-mail-reply-goes-to).

## 10. Open questions on the way

- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-request-channel-a-forged-sender](../part-4-requests/legal-request/match-channel-sender.md) (one-way door, open): Matching is on the address the channel gives. A mail can claim any From address, and a webhook call can be made by anyone who finds its address. What is checked first? If no answer: wait.
- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-who-the-mail-reply-goes-to](../part-4-requests/legal-request/reply-to-mail-ask.md) (one-way door, answered): A mail ask often has other people on To and Cc, some outside the company. Who gets Clavia's reply? If no answer: wait.
- [q.legal-request-mail-a-mail-that-is-not-for-legal](../part-4-requests/legal-request/turn-away-mail.md) (one-way door, open): Your words say a mail that is not a legal matter gets a reply saying who to ask instead, and no request. Today it is a general ask: Clavia looks in the playbooks and signed contracts, finds nothing, says so, and offers to raise a request (Apoorva Ankit, LB-935). Which holds for mail? If no answer: wait.
- [q.legal-request-mail-an-outside-sender-is-turned-away](../part-4-requests/legal-request/turn-away-mail.md) (one-way door, answered): Your words of 2026-11-24 turn away a mail from somebody outside the company with one reply, and raise nothing. Apoorva Ankit ruled on 2026-11-19 that an ask from an address the workspace has no user for is still taken, with the sender kept as a name and an address. Which holds for mail? If no answer: wait.
- [q.legal-request-mail-what-replies-once-means](../part-4-requests/legal-request/turn-away-mail.md) (two-way door, answered): An outside sender is replied to once. Once per what? If no answer: once per mail thread: a later mail in the same thread gets nothing, a new thread gets one reply.
- [q.legal-request-mail-who-is-in-the-company](../part-4-requests/legal-request/turn-away-mail.md) (two-way door, answered): How does Clavia know a mail's sender is in the company? If no answer: their address is on the same mail domain as legal's shared address, or belongs to a user of the app.
- [q.legal-request-mail-who-to-ask-instead](../part-4-requests/legal-request/turn-away-mail.md) (two-way door, answered): When a mail is not a legal matter, how does Clavia say who to ask instead? If no answer: it names the team, such as IT, HR, Finance or Facilities, from the mail's words, with no person's name or address.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

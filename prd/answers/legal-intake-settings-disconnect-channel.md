---
id: book.answer-legal-intake-settings-disconnect-channel
kind: generated
title: What happens when someone does this: Disconnect Slack or Gmail so Clavia stops hearing asks there
status: generated
---

# What happens when: Disconnect Slack or Gmail so Clavia stops hearing asks there

Action `legal-intake-settings.disconnect-channel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/disconnect-channel.md](../part-9-settings/legal-intake-settings/disconnect-channel.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Disconnect" on Deployments (ours: on a connected channel in screen.deployments; the design draws it on Gmail. What it does is q.legal-intake-settings-what-disconnect-does).
- **Where the code starts it:** `screen.deployments.disconnect`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin disconnects Slack or Gmail, so Clavia stops
hearing and answering asks there. The backend note offers two ways: mark the deployment record not
deployed, which pauses the listener, or delete the record. Either way the connection itself stays.
Which one, and what becomes of an ask already open in a thread, is
q.legal-intake-settings-what-disconnect-does.

(from [part-9-settings/legal-intake-settings/disconnect-channel.md](../part-9-settings/legal-intake-settings/disconnect-channel.md))

## 2. Rules it follows

#### legal-intake-settings.disconnect-channel.r.disconnect-stops-listening · Disconnecting stops Clavia hearing the channel
**When** a legal admin disconnects Slack or Gmail, **the system shall** stop Clavia hearing and answering on that channel, in the way q.legal-intake-settings-what-disconnect-does settles, and show the channel as not connected. Two disconnects at once, or a second press while one runs, end the same way, with the channel not connected once.
- Status: unknown; open: q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch.
- Example legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail: Given Gmail is connected and listening on legal@; Priya's ask from yesterday is open in its mail thread, waiting on her answer. When Lena, a legal admin, presses Disconnect on Gmail. Then Gmail shows as not connected; a new mail to legal@ is not heard, and Clavia does not reply to it; Priya's open ask is treated as q.legal-intake-settings-what-disconnect-does settles; read back: Lena reopens Deployments and sees Gmail not connected, with Connect.

#### legal-intake-settings.disconnect-channel.r.an-ask-already-open · An ask already open in a thread when the channel is disconnected
**When** a channel is disconnected while an ask on it is still open in its thread, **the system shall** treat that ask as q.legal-intake-settings-what-disconnect-does settles.
- Status: unknown; open: q.legal-intake-settings-what-disconnect-does.
- Example legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail: Given Gmail is connected and listening on legal@; Priya's ask from yesterday is open in its mail thread, waiting on her answer. When Lena, a legal admin, presses Disconnect on Gmail. Then Gmail shows as not connected; a new mail to legal@ is not heard, and Clavia does not reply to it; Priya's open ask is treated as q.legal-intake-settings-what-disconnect-does settles; read back: Lena reopens Deployments and sees Gmail not connected, with Connect.

#### legal-intake-settings.disconnect-channel.r.who-may-disconnect · Only those who may connect a channel may disconnect it
**If** anyone the answer to q.legal-intake-settings-where-channels-are-connected does not allow asks to disconnect a channel, **then the system shall** refuse it on the server, and change nothing.
- Status: unknown; open: q.legal-intake-settings-where-channels-are-connected.
- Example legal-intake-settings.disconnect-channel.x.a-lawyer-cannot-disconnect: Given Slack is connected; Arjun is a lawyer and not a legal admin. When a call to disconnect Slack is made in Arjun's name, without the screen. Then the server refuses it and Slack stays connected; read back: Slack still shows as connected for Lena.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnecting stops Clavia hearing the channel (unknown; open: q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch).
- **confirm-first**: [q.legal-intake-settings-what-disconnect-does](../part-9-settings/legal-intake-settings/disconnect-channel.md). Open question: What does Disconnect do, does the screen ask first, and what becomes of an ask still open in a thread? The backend note offers two ways - mark the deployment not deployed, which pauses the listener, or delete the record - and both keep the connection. The design shows Disconnect on Gmail only, and a switch in each channel's header.
- **copy**: n/a, a deployment is never copied.
- **deleted-link**: [legal-intake-settings.disconnect-channel.r.an-ask-already-open](../part-9-settings/legal-intake-settings/disconnect-channel.md) · An ask already open in a thread when the channel is disconnected (unknown; open: q.legal-intake-settings-what-disconnect-does).
- **empty-input**: n/a, Disconnect takes no input; it is shown only on a connected channel.
- **input-while-busy**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnecting stops Clavia hearing the channel (unknown; open: q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch).
- **outside**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnecting stops Clavia hearing the channel (unknown; open: q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch).
- **outside-must-not-hold**: n/a, disconnecting sends nothing to people.
- **outside-value**: n/a, it sends no value to Slack or Gmail.
- **part-done**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnecting stops Clavia hearing the channel (unknown; open: q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch).
- **read-cap**: n/a, it reads one deployment record.
- **same-time**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnecting stops Clavia hearing the channel (unknown; open: q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch).
- **server-check**: [legal-intake-settings.disconnect-channel.r.who-may-disconnect](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Only those who may connect a channel may disconnect it (unknown; open: q.legal-intake-settings-where-channels-are-connected).
- **time**: n/a, a disconnect holds until a legal admin connects the channel again.
- **who-may**: [legal-intake-settings.disconnect-channel.r.who-may-disconnect](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Only those who may connect a channel may disconnect it (unknown; open: q.legal-intake-settings-where-channels-are-connected).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-intake-settings-channel-switch](../part-9-settings/legal-intake-settings/disconnect-channel.md) (one-way door, open): The design and the prototype put an on/off switch in each channel's header, beside Disconnect. What does it do, and who may use it? Turning it off stops Clavia hearing that channel for the whole company. If no answer: wait.
- [q.legal-intake-settings-what-disconnect-does](../part-9-settings/legal-intake-settings/disconnect-channel.md) (one-way door, open): What does Disconnect do, does the screen ask first, and what becomes of an ask still open in a thread? The backend note offers two ways - mark the deployment not deployed, which pauses the listener, or delete the record - and both keep the connection. The design shows Disconnect on Gmail only, and a switch in each channel's header. If no answer: wait.
- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

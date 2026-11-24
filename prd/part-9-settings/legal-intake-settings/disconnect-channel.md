---
id: legal-intake-settings.disconnect-channel
kind: action
thing: legal-intake-settings
verb: domain
title: Disconnect Slack or Gmail so Clavia stops hearing asks there
feature: feat.intake-channels.scope.four-channels
who_may: [actor.legal-admin]
started_from: [screen.deployments.disconnect]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Disconnect Slack or Gmail so Clavia stops hearing asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-disconnect-channel.md](../../answers/legal-intake-settings-disconnect-channel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin disconnects Slack or Gmail, so Clavia stops
hearing and answering asks there. The backend note offers two ways: mark the deployment record not
deployed, which pauses the listener, or delete the record. Either way the connection itself stays.
Which one, and what becomes of an ask already open in a thread, is
q.legal-intake-settings-what-disconnect-does.

## 2. Rules

#### legal-intake-settings.disconnect-channel.r.disconnect-stops-listening · Disconnecting stops Clavia hearing the channel
**When** a legal admin disconnects Slack or Gmail, **the system shall** stop Clavia hearing and answering on that channel, in the way q.legal-intake-settings-what-disconnect-does settles, and show the channel as not connected. Two disconnects at once, or a second press while one runs, end the same way, with the channel not connected once.

```rule
id: legal-intake-settings.disconnect-channel.r.disconnect-stops-listening
ears: event
uses: [legal-request.f.source]
cases: [outside, part-done, call-fails]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch]
examples: [legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "To disconnect, the app updates the record with isDeployed: false, which pauses the trigger, or deletes the record. The connection itself stays."
  - pm:request-2026-11-21-channel-deploy.md "Connect. Connected. Disconnect."
```

#### legal-intake-settings.disconnect-channel.r.an-ask-already-open · An ask already open in a thread when the channel is disconnected
**When** a channel is disconnected while an ask on it is still open in its thread, **the system shall** treat that ask as q.legal-intake-settings-what-disconnect-does settles.

```rule
id: legal-intake-settings.disconnect-channel.r.an-ask-already-open
ears: event
uses: [legal-request.f.thread]
cases: [deleted-link]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-what-disconnect-does]
examples: [legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail]
proofs: []
sources:
  - pm:answers.md "a reply in the thread with the request number and a link, and the thread stays joined"
```

#### legal-intake-settings.disconnect-channel.r.who-may-disconnect · Only those who may connect a channel may disconnect it
**If** anyone the answer to q.legal-intake-settings-where-channels-are-connected does not allow asks to disconnect a channel, **then the system shall** refuse it on the server, and change nothing.

```rule
id: legal-intake-settings.disconnect-channel.r.who-may-disconnect
ears: unwanted
uses: [legal-request.f.source]
cases: [who-may, server-check]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-where-channels-are-connected]
examples: [legal-intake-settings.disconnect-channel.x.a-lawyer-cannot-disconnect]
proofs: []
sources:
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
  - pm:request-2026-11-21-channel-deploy.md "Underneath, the person needs DEPLOY on clavia_agent and the right to create connections on the platform."
```

## 3. Examples

```example
id: legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail
rules: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening, legal-intake-settings.disconnect-channel.r.an-ask-already-open]
case: outside
states: []
given:
  - Gmail is connected and listening on legal@
  - Priya's ask from yesterday is open in its mail thread, waiting on her answer
when: Lena, a legal admin, presses Disconnect on Gmail
then:
  - Gmail shows as not connected
  - a new mail to legal@ is not heard, and Clavia does not reply to it
  - Priya's open ask is treated as q.legal-intake-settings-what-disconnect-does settles
  - read back: Lena reopens Deployments and sees Gmail not connected, with Connect
proof: none
```

```example
id: legal-intake-settings.disconnect-channel.x.a-lawyer-cannot-disconnect
rules: [legal-intake-settings.disconnect-channel.r.who-may-disconnect]
case: who-may
states: []
given:
  - Slack is connected
  - Arjun is a lawyer and not a legal admin
when: a call to disconnect Slack is made in Arjun's name, without the screen
then:
  - the server refuses it and Slack stays connected
  - read back: Slack still shows as connected for Lena
proof: none
```

## 4. Ripple
None: this action changes no link of the app's. The deployment record and the connection are the
platform's.

## 5. People part way through
None: no stored state of this app holds them; an ask open in a Slack or Gmail thread is held by the platform's
listener, not by a state of this book. What happens to it is
legal-intake-settings.disconnect-channel.r.an-ask-already-open.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.disconnect-channel.k.same-time | same-time | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.input-while-busy | input-while-busy | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.confirm-first | confirm-first | q.legal-intake-settings-what-disconnect-does |
| legal-intake-settings.disconnect-channel.k.copy | copy | n/a: a deployment is never copied |
| legal-intake-settings.disconnect-channel.k.outside | outside | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.who-may | who-may | legal-intake-settings.disconnect-channel.r.who-may-disconnect |
| legal-intake-settings.disconnect-channel.k.server-check | server-check | legal-intake-settings.disconnect-channel.r.who-may-disconnect |
| legal-intake-settings.disconnect-channel.k.time | time | n/a: a disconnect holds until a legal admin connects the channel again |
| legal-intake-settings.disconnect-channel.k.empty-input | empty-input | n/a: Disconnect takes no input; it is shown only on a connected channel |
| legal-intake-settings.disconnect-channel.k.deleted-link | deleted-link | legal-intake-settings.disconnect-channel.r.an-ask-already-open |
| legal-intake-settings.disconnect-channel.k.read-cap | read-cap | n/a: it reads one deployment record |
| legal-intake-settings.disconnect-channel.k.outside-value | outside-value | n/a: it sends no value to Slack or Gmail |
| legal-intake-settings.disconnect-channel.k.outside-must-not-hold | outside-must-not-hold | n/a: disconnecting sends nothing to people |
| legal-intake-settings.disconnect-channel.k.part-done | part-done | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.call-fails | call-fails | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |

## 7. Screen text that must match
None: the one word, Disconnect, is on screen.deployments.disconnect in screens/part-9-settings.md.

## 8. Open questions

```question
id: q.legal-intake-settings-what-disconnect-does
blocks: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening, legal-intake-settings.disconnect-channel.r.an-ask-already-open]
ask: What does Disconnect do, does the screen ask first, and what becomes of an ask still open in a thread? The backend note offers two ways - mark the deployment not deployed, which pauses the listener, or delete the record - and both keep the connection. The design shows Disconnect on Gmail only, and a switch in each channel's header.
options: [pause, after a question that names the channel and says Clavia stops answering there: the deployment is kept and Connect turns it back on; an open ask gets no further reply until then; the connection stays | delete the deployment: connecting again makes a new one; an open ask is left as it stands; the connection stays | delete the deployment and the connection]
recommended: pause, after a question that names the channel and says Clavia stops answering there: the deployment is kept and Connect turns it back on; an open ask gets no further reply until then; the connection stays
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-channel-switch
blocks: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening, screen.deployments.channel-switch]
ask: The design and the prototype put an on/off switch in each channel's header, beside Disconnect. What does it do, and who may use it? Turning it off stops Clavia hearing that channel for the whole company.
options: [no switch: Disconnect is the one way to stop a channel | the switch pauses and resumes the channel, for a legal admin only, and Disconnect removes it | the switch is the only control, and there is no Disconnect]
recommended: no switch: Disconnect is the one way to stop a channel
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

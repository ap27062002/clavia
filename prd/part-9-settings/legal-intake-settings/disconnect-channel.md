---
id: legal-intake-settings.disconnect-channel
kind: action
thing: legal-intake-settings
verb: domain
title: Disconnect a plugin so Clavia stops working there
feature: feat.intake-channels.scope.plugin-disconnect-and-re-authorize
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-page-disconnect]
started_by: []
touches: []
writes_fields: [legal-plugin.f.status]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Disconnect a plugin so Clavia stops working there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-disconnect-channel.md](../../answers/legal-intake-settings-disconnect-channel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin disconnects a live Slack, Teams, Gmail or Outlook
plugin from its page, after a confirm. Clavia stops hearing and posting there, people's notifications
of that kind stop, the stored tokens are revoked or dropped, and everything else is kept for
Re-authorize (legal-plugin.re-authorize). It is the only way to stop a plugin; a plugin is never
deleted and has no on/off switch (dec.2026-12-02.disconnect-stops-and-nothing-is-replayed). A Word
plugin has no Disconnect.

## 2. Rules

#### legal-intake-settings.disconnect-channel.r.disconnect-stops-listening · Disconnect asks first, then stops Clavia hearing and posting there
**When** a legal admin presses Disconnect on a live Slack, Teams, Gmail or Outlook plugin, **the system shall** ask first in Disconnect {Plugin name}?, with Cancel and Disconnect and the body of that kind; and **when** they confirm, **the system shall** set the plugin Disconnected, stop Clavia receiving messages or emails from it, show the toast {Plugin name} is disconnected, put Re-authorize in its header and dim its settings, ending the same way, Disconnected once, when two disconnects or a second press come at once.

```rule
id: legal-intake-settings.disconnect-channel.r.disconnect-stops-listening
ears: event
uses: [legal-plugin.f.status, legal-request.f.source]
cases: [outside, confirm-first, same-time, part-done]
states: []
level: main
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Opens a confirm dialog"
  - pm:request-2026-12-02-settings-plugins.md "Clavia stops picking up messages in Slack. People's notifications from Slack stop too."
  - pm:request-2026-12-02-settings-plugins.md "This disconnects both the Microsoft account and the Azure Bot."
  - pm:request-2026-12-02-settings-plugins.md "Clavia stops picking up requests sent to the intake inbox."
  - pm:request-2026-12-02-settings-plugins.md "On confirm: status becomes Disconnected, a toast confirms it, header shows Re-authorize, the Settings section is dimmed."
  - pm:request-2026-12-02-settings-plugins.md "Effects in the app: Clavia stops receiving messages or emails from that plugin;"
```

#### legal-intake-settings.disconnect-channel.r.an-ask-already-open · While disconnected Clavia hears and posts nothing, and nothing is replayed after
**While** a plugin is Disconnected, **the system shall** hear nothing and post nothing through it, an answer to a thread, an update or a message from legal included; and **when** it is re-authorized, **the system shall** pick up nothing sent meanwhile and leave unraised every ask that was waiting on a yes.

```rule
id: legal-intake-settings.disconnect-channel.r.an-ask-already-open
ears: state
uses: [legal-request.f.thread, legal-plugin.f.status]
cases: [deleted-link, part-done]
states: [legal-plugin.s.disconnected]
level: main
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Stop; nothing replayed (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "while disconnected Clavia hears nothing and posts nothing; after Re-authorize it starts fresh; messages sent while it was off are not picked up, and old asks waiting on a yes stay unraised"
```

A request already raised stays as it is in the app: legal works on it there, and its thread on
the disconnected plugin gets nothing until a Re-authorize, and then only what happens from then on
(legal-activity.post-update-to-channel).

#### legal-intake-settings.disconnect-channel.r.who-may-disconnect · Only a legal admin may disconnect, checked on the server
**If** anyone who is not a legal admin asks to disconnect a plugin, **then the system shall** refuse it on the server and change nothing, as legal-plugin.r.only-a-legal-admin says.

```rule
id: legal-intake-settings.disconnect-channel.r.who-may-disconnect
ears: unwanted
uses: [legal-request.f.source]
cases: [who-may, server-check]
states: []
level: main
status: decided
decision: dec.2026-12-02.only-a-legal-admin-acts-on-plugins
questions: []
examples: [legal-intake-settings.disconnect-channel.x.a-lawyer-cannot-disconnect]
sources:
  - pm:request-2026-12-02-settings-plugins.md "New plugin, Disconnect, Re-authorize, Refresh connection"
  - pm:request-2026-12-02-settings-plugins.md "Yes, server refuses (Recommended)"
```

#### legal-intake-settings.disconnect-channel.r.what-is-kept · A disconnected plugin keeps its settings, and its tokens are revoked or dropped
**When** a plugin is disconnected, **the system shall** revoke or drop its stored tokens and keep its connection settings, reach, channels, CC list and request URLs, so Re-authorize brings it back exactly as it was.

```rule
id: legal-intake-settings.disconnect-channel.r.what-is-kept
ears: event
uses: [legal-plugin.f.connection, legal-plugin.f.reach, legal-plugin.f.channels, legal-plugin.f.always-cc, legal-plugin.f.urls]
cases: [outside-must-not-hold]
states: []
level: edge
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Stored tokens are revoked or dropped; connection settings, reach options, channels, CC list and the webhook URLs are kept."
  - pm:request-2026-12-02-settings-plugins.md "A disconnected plugin keeps its settings, URLs and channels, so Re-authorize brings it back exactly as it was."
```

#### legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop · People's notifications of that kind stop when no plugin of the kind is left Live
**When** the last live plugin of a kind is disconnected, **the system shall** stop every person's notifications of that kind and show the kind's row on their Notifications as Disconnected by your admin, keeping each person's choice for when a plugin of that kind is Live again.

```rule
id: legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop
ears: event
uses: [legal-plugin.f.status, ai-agent-user-setting.f.notify-slack]
cases: [who-receives]
states: []
level: edge
status: decided
decision: dec.2026-12-02.one-notification-switch-per-plugin-kind
questions: []
examples: [legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Effects in the app: Clavia stops receiving messages or emails from that plugin; every user's notifications for it stop"
  - pm:request-2026-12-02-settings-plugins.md "a kind is on while any instance of it is live"
```

The row's look is ai-agent-user-setting.set-digest-time.r.a-kind-with-no-live-plugin.

## 3. Examples

```example
id: legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail
rules: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening, legal-intake-settings.disconnect-channel.r.an-ask-already-open, legal-intake-settings.disconnect-channel.r.what-is-kept, legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop]
case: outside
states: [legal-plugin.s.live]
given:
  - Gmail is the only live Gmail plugin, on legal@lumen.com, with Joe on Always CC
  - Priya's ask from yesterday is open in its mail thread, waiting on her yes
  - Ana has the Gmail switch of the daily digest on
when: Lena presses Disconnect on Gmail and confirms
then:
  - the dialog reads Disconnect Gmail? with Clavia stops picking up requests sent to the intake inbox.
  - Gmail is Disconnected, the toast Gmail is disconnected shows, and the header shows Re-authorize
  - Priya's yes, sent after, raises nothing, and a new mail to legal@lumen.com gets no reply
  - Ana's Gmail row reads Disconnected by your admin, its switch off and disabled
  - read back: after Re-authorize, Joe is still on Always CC and Ana's switch is on again
proof: none
```

```example
id: legal-intake-settings.disconnect-channel.x.a-lawyer-cannot-disconnect
rules: [legal-intake-settings.disconnect-channel.r.who-may-disconnect]
case: who-may
states: []
given:
  - Slack is Live
  - Arjun is a lawyer and not a legal admin
when: a call to disconnect Slack is made in Arjun's name, without the screen
then:
  - the server refuses it and Slack stays Live
  - read back: Slack still shows as Live for Lena
proof: none
```

## 4. Ripple
None: this action changes no link of the app's. The deployment record and the connection are the
platform's.

## 5. People part way through
None: no stored state of this app holds them; an ask open in a thread is held by the platform's
listener. What happens to each is decided (dec.2026-12-02.disconnect-stops-and-nothing-is-replayed):
a person whose ask waits on their yes gets nothing while the plugin is Disconnected, and after
Re-authorize the ask stays unraised and their late yes raises nothing
(legal-intake-settings.disconnect-channel.r.an-ask-already-open); a requester whose raised request's
thread is on the plugin keeps the request in the app, and the thread gets no update until a
Re-authorize, and none of what happened meanwhile after it; a person with a notification switch of
that kind on stops getting it while no plugin of the kind is Live, and their choice comes back
(legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.disconnect-channel.k.same-time | same-time | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.input-while-busy | input-while-busy | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.confirm-first | confirm-first | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.copy | copy | n/a: a deployment is never copied |
| legal-intake-settings.disconnect-channel.k.outside | outside | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.who-may | who-may | legal-intake-settings.disconnect-channel.r.who-may-disconnect |
| legal-intake-settings.disconnect-channel.k.server-check | server-check | legal-intake-settings.disconnect-channel.r.who-may-disconnect |
| legal-intake-settings.disconnect-channel.k.time | time | n/a: a disconnect holds until a legal admin re-authorizes the plugin |
| legal-intake-settings.disconnect-channel.k.empty-input | empty-input | n/a: Disconnect takes no input; it is shown only on a connected channel |
| legal-intake-settings.disconnect-channel.k.deleted-link | deleted-link | legal-intake-settings.disconnect-channel.r.an-ask-already-open |
| legal-intake-settings.disconnect-channel.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-intake-settings.disconnect-channel.k.who-receives | who-receives | legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop |
| legal-intake-settings.disconnect-channel.k.outside-value | outside-value | n/a: it sends no value to Slack or Gmail |
| legal-intake-settings.disconnect-channel.k.outside-must-not-hold | outside-must-not-hold | legal-intake-settings.disconnect-channel.r.what-is-kept |
| legal-intake-settings.disconnect-channel.k.part-done | part-done | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |
| legal-intake-settings.disconnect-channel.k.call-fails | call-fails | legal-intake-settings.disconnect-channel.r.disconnect-stops-listening |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-page: Disconnect; Disconnect {Plugin name}?; Cancel; Clavia stops picking up messages in Slack. People's notifications from Slack stop too.; This disconnects both the Microsoft account and the Azure Bot. Clavia stops picking up messages in Teams, and people's Teams notifications stop too.; Clavia stops picking up requests sent to the intake inbox.; Re-authorize — screen.settings.toast: {Plugin name} is disconnected.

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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Stop; nothing replayed (Recommended)" after a confirm; the plugin and its settings are kept, its tokens revoked or dropped. Carried by dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Plugins can't be deleted from Settings; Disconnect is the only way to stop one." No switch. Carried by dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
```

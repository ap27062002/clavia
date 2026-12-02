---
id: book.answer-legal-intake-settings-disconnect-channel
kind: generated
title: What happens when someone does this: Disconnect a plugin so Clavia stops working there
status: generated
---

# What happens when: Disconnect a plugin so Clavia stops working there

Action `legal-intake-settings.disconnect-channel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/disconnect-channel.md](../part-9-settings/legal-intake-settings/disconnect-channel.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Disconnect, then the dialog Disconnect {Plugin name}? with Cancel and Disconnect" on Settings (ours: not built yet. In the header of a live Slack, Teams, Gmail or Outlook plugin).
- **Where the code starts it:** `screen.settings.plugin-page-disconnect`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin disconnects a live Slack, Teams, Gmail or Outlook
plugin from its page, after a confirm. Clavia stops hearing and posting there, people's notifications
of that kind stop, the stored tokens are revoked or dropped, and everything else is kept for
Re-authorize (legal-plugin.re-authorize). It is the only way to stop a plugin; a plugin is never
deleted and has no on/off switch (dec.2026-12-02.disconnect-stops-and-nothing-is-replayed). A Word
plugin has no Disconnect.

(from [part-9-settings/legal-intake-settings/disconnect-channel.md](../part-9-settings/legal-intake-settings/disconnect-channel.md))

## 2. Rules it follows

#### legal-intake-settings.disconnect-channel.r.disconnect-stops-listening · Disconnect asks first, then stops Clavia hearing and posting there
**When** a legal admin presses Disconnect on a live Slack, Teams, Gmail or Outlook plugin, **the system shall** ask first in Disconnect {Plugin name}?, with Cancel and Disconnect and the body of that kind; and **when** they confirm, **the system shall** set the plugin Disconnected, stop Clavia receiving messages or emails from it, show the toast {Plugin name} is disconnected, put Re-authorize in its header and dim its settings, ending the same way, Disconnected once, when two disconnects or a second press come at once.
- Status: decided.
- Example legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail: Given Gmail is the only live Gmail plugin, on legal@lumen.com, with Joe on Always CC; Priya's ask from yesterday is open in its mail thread, waiting on her yes; Ana has the Gmail switch of the daily digest on. When Lena presses Disconnect on Gmail and confirms. Then the dialog reads Disconnect Gmail? with Clavia stops picking up requests sent to the intake inbox.; Gmail is Disconnected, the toast Gmail is disconnected shows, and the header shows Re-authorize; Priya's yes, sent after, raises nothing, and a new mail to legal@lumen.com gets no reply; Ana's Gmail row reads Disconnected by your admin, its switch off and disabled; read back: after Re-authorize, Joe is still on Always CC and Ana's switch is on again.

#### legal-intake-settings.disconnect-channel.r.an-ask-already-open · While disconnected Clavia hears and posts nothing, and nothing is replayed after
**While** a plugin is Disconnected, **the system shall** hear nothing and post nothing through it, an answer to a thread, an update or a message from legal included; and **when** it is re-authorized, **the system shall** pick up nothing sent meanwhile and leave unraised every ask that was waiting on a yes.
- Status: decided.
- Example legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail: Given Gmail is the only live Gmail plugin, on legal@lumen.com, with Joe on Always CC; Priya's ask from yesterday is open in its mail thread, waiting on her yes; Ana has the Gmail switch of the daily digest on. When Lena presses Disconnect on Gmail and confirms. Then the dialog reads Disconnect Gmail? with Clavia stops picking up requests sent to the intake inbox.; Gmail is Disconnected, the toast Gmail is disconnected shows, and the header shows Re-authorize; Priya's yes, sent after, raises nothing, and a new mail to legal@lumen.com gets no reply; Ana's Gmail row reads Disconnected by your admin, its switch off and disabled; read back: after Re-authorize, Joe is still on Always CC and Ana's switch is on again.

#### legal-intake-settings.disconnect-channel.r.who-may-disconnect · Only a legal admin may disconnect, checked on the server
**If** anyone who is not a legal admin asks to disconnect a plugin, **then the system shall** refuse it on the server and change nothing, as legal-plugin.r.only-a-legal-admin says.
- Status: decided.
- Example legal-intake-settings.disconnect-channel.x.a-lawyer-cannot-disconnect: Given Slack is Live; Arjun is a lawyer and not a legal admin. When a call to disconnect Slack is made in Arjun's name, without the screen. Then the server refuses it and Slack stays Live; read back: Slack still shows as Live for Lena.

#### legal-intake-settings.disconnect-channel.r.what-is-kept · A disconnected plugin keeps its settings, and its tokens are revoked or dropped
**When** a plugin is disconnected, **the system shall** revoke or drop its stored tokens and keep its connection settings, reach, channels, CC list and request URLs, so Re-authorize brings it back exactly as it was.
- Status: decided.
- Example legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail: Given Gmail is the only live Gmail plugin, on legal@lumen.com, with Joe on Always CC; Priya's ask from yesterday is open in its mail thread, waiting on her yes; Ana has the Gmail switch of the daily digest on. When Lena presses Disconnect on Gmail and confirms. Then the dialog reads Disconnect Gmail? with Clavia stops picking up requests sent to the intake inbox.; Gmail is Disconnected, the toast Gmail is disconnected shows, and the header shows Re-authorize; Priya's yes, sent after, raises nothing, and a new mail to legal@lumen.com gets no reply; Ana's Gmail row reads Disconnected by your admin, its switch off and disabled; read back: after Re-authorize, Joe is still on Always CC and Ana's switch is on again.

#### legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop · People's notifications of that kind stop when no plugin of the kind is left Live
**When** the last live plugin of a kind is disconnected, **the system shall** stop every person's notifications of that kind and show the kind's row on their Notifications as Disconnected by your admin, keeping each person's choice for when a plugin of that kind is Live again.
- Status: decided.
- Example legal-intake-settings.disconnect-channel.x.lena-disconnects-gmail: Given Gmail is the only live Gmail plugin, on legal@lumen.com, with Joe on Always CC; Priya's ask from yesterday is open in its mail thread, waiting on her yes; Ana has the Gmail switch of the daily digest on. When Lena presses Disconnect on Gmail and confirms. Then the dialog reads Disconnect Gmail? with Clavia stops picking up requests sent to the intake inbox.; Gmail is Disconnected, the toast Gmail is disconnected shows, and the header shows Re-authorize; Priya's yes, sent after, raises nothing, and a new mail to legal@lumen.com gets no reply; Ana's Gmail row reads Disconnected by your admin, its switch off and disabled; read back: after Re-authorize, Joe is still on Always CC and Ana's switch is on again.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnect asks first, then stops Clavia hearing and posting there (decided).
- **confirm-first**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnect asks first, then stops Clavia hearing and posting there (decided).
- **copy**: n/a, a deployment is never copied.
- **deleted-link**: [legal-intake-settings.disconnect-channel.r.an-ask-already-open](../part-9-settings/legal-intake-settings/disconnect-channel.md) · While disconnected Clavia hears and posts nothing, and nothing is replayed after (decided).
- **empty-input**: n/a, Disconnect takes no input; it is shown only on a connected channel.
- **input-while-busy**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnect asks first, then stops Clavia hearing and posting there (decided).
- **outside**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnect asks first, then stops Clavia hearing and posting there (decided).
- **outside-must-not-hold**: [legal-intake-settings.disconnect-channel.r.what-is-kept](../part-9-settings/legal-intake-settings/disconnect-channel.md) · A disconnected plugin keeps its settings, and its tokens are revoked or dropped (decided).
- **outside-value**: n/a, it sends no value to Slack or Gmail.
- **part-done**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnect asks first, then stops Clavia hearing and posting there (decided).
- **read-cap**: n/a, it reads one plugin.
- **same-time**: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Disconnect asks first, then stops Clavia hearing and posting there (decided).
- **server-check**: [legal-intake-settings.disconnect-channel.r.who-may-disconnect](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Only a legal admin may disconnect, checked on the server (decided).
- **time**: n/a, a disconnect holds until a legal admin re-authorizes the plugin.
- **who-may**: [legal-intake-settings.disconnect-channel.r.who-may-disconnect](../part-9-settings/legal-intake-settings/disconnect-channel.md) · Only a legal admin may disconnect, checked on the server (decided).
- **who-receives**: [legal-intake-settings.disconnect-channel.r.notifications-of-that-kind-stop](../part-9-settings/legal-intake-settings/disconnect-channel.md) · People's notifications of that kind stop when no plugin of the kind is left Live (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-intake-settings-channel-switch](../part-9-settings/legal-intake-settings/disconnect-channel.md) (one-way door, answered): The design and the prototype put an on/off switch in each channel's header, beside Disconnect. What does it do, and who may use it? Turning it off stops Clavia hearing that channel for the whole company. If no answer: wait.
- [q.legal-intake-settings-what-disconnect-does](../part-9-settings/legal-intake-settings/disconnect-channel.md) (one-way door, answered): What does Disconnect do, does the screen ask first, and what becomes of an ask still open in a thread? The backend note offers two ways - mark the deployment not deployed, which pauses the listener, or delete the record - and both keep the connection. The design shows Disconnect on Gmail only, and a switch in each channel's header. If no answer: wait.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

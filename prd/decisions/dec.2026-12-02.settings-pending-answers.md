---
id: dec.2026-12-02.settings-pending-answers
kind: decision
title: Six more Settings answers: dedicated channels ask first and are pinned, no plugin history, Word Finish for that admin, Reconnect on Teams, and open threads carry on
status: agreed
---

# Six more Settings answers: dedicated channels ask first and are pinned, no plugin history, Word Finish for that admin, Reconnect on Teams, and open threads carry on

## 1. Question
How do dedicated channels behave and where is Need legal? pinned; does a plugin keep a history; what does Word Finish mark; does a Teams edit show Reconnect; and what happens to an open thread when its channel stops being dedicated?

## 2. Choice

```decision
id: dec.2026-12-02.settings-pending-answers
question: How do dedicated channels behave and where is Need legal? pinned; does a plugin keep a history; what does Word Finish mark; does a Teams edit show Reconnect; and what happens to an open thread when its channel stops being dedicated?
options: [Ask first; every dedicated Slack channel pinned; no history, only Created by; for that admin, Remove works; Reconnect like others; thread carries on | a history row per action; Teams saves without Reconnect]
chosen: Ask first; every dedicated Slack channel pinned; no history, only Created by; for that admin, Remove works; Reconnect like others; thread carries on
reason: pm:request-2026-12-02-settings-plugins.md "Yes, ask first (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [legal-request.read-channel-ask.r.legals-own-channel-asks-first, legal-request.read-channel-ask.r.who-pins-need-legal-and-when, legal-plugin.edit-details.r.reconnect-after-an-edit, legal-plugin.history.none]
may_change_if: legal needs to know who stopped a plugin
```

## 3. Why
Nishtha Sharma answered six cards on 2026-12-02. Recommended: ask first in every dedicated channel;
Need legal? pinned once in every dedicated Slack channel, none with none and none in Teams
(pm:request-2026-12-02-settings-plugins.md "Every dedicated Slack channel (Recommended)"); Word Finish
marks the add-in installed for that admin, who can still Remove it
(pm:request-2026-12-02-settings-plugins.md "For that admin; Remove works (Recommended)"); and an open
thread carries on when its channel stops being dedicated
(pm:request-2026-12-02-settings-plugins.md "Thread carries on (Recommended)").

Not the recommended option, twice. No history (pm:request-2026-12-02-settings-plugins.md "No history"):
nothing records who disconnected, re-authorized or refreshed a plugin, or when; only Created by is
kept. This is a one-way door on history. And a Teams edit shows Reconnect like the others
(pm:request-2026-12-02-settings-plugins.md "Reconnect like others"), re-checking both the Microsoft
account and the Azure Bot, over the doc's (not Teams).

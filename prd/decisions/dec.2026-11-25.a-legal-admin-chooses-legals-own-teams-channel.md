---
id: dec.2026-11-25.a-legal-admin-chooses-legals-own-teams-channel
kind: decision
title: A Legal Admin chooses legal's own Teams channel and its name, and the app gives the means to add the Request legal tab to it
status: agreed
---

# A Legal Admin chooses legal's own Teams channel and its name, and the app gives the means to add the Request legal tab to it

> **Replaced on 2026-12-02 by [dec.2026-12-02.three-ways-to-reach-clavia](dec.2026-12-02.three-ways-to-reach-clavia.md).**

## 1. Question
On 2026-11-25 Teams' Legal requests channel was made a channel of legal's own, where every message gets a reply from Clavia asking whether it was for legal. Which Teams channel is it, who names it, and how many may there be?

## 2. Choice

```decision
id: dec.2026-11-25.a-legal-admin-chooses-legals-own-teams-channel
question: Which Teams channel is legal's own, who names it, and how many may there be?
options: [exactly one channel, the one holding the Request legal tab, named by a Legal Admin when Teams is connected, as for Slack | any number, each named by a Legal Admin when Teams is connected | whichever channel is called Legal requests, found by its name, with nobody naming it | in her own words: a Legal Admin decides the channel and its name, and the app gives the means to add the Request legal tab to it]
chosen: in her own words: a Legal Admin decides which Teams channel is legal's own and what it is called; the app does not create or name the channel; the app gives the means to add the Request legal tab, which opens the request form, to that channel. "Legal requests" is the example name, not a fixed one
reason: pm:answers.md "legal admin will decide this channel and the name for it. But we just want to give functionality of creating a tab on the channel"
door: one-way
decided_by: Nishtha Sharma
date: 2026-11-25
answers: [q.legal-intake-settings-which-teams-channel-is-legals-own, q.legal-intake-settings-which-channel-gets-the-request-legal-tab]
changes: [legal-intake-settings.connect-teams.r.which-channel-is-legals-own, legal-intake-settings.connect-teams.r.which-channel-gets-the-tab, legal-request.open-teams-form.r.opens-from-the-tab-the-post-or-the-option, legal-request.notice-channel-ask.r.teams-has-its-ways-in, legal-request.notice-channel-ask.r.a-message-in-the-legal-requests-channel, legal-request.read-channel-ask.r.legals-own-channel-asks-first, feat.intake-channels.scope.the-three-in-teams, feat.intake-channels.scope.teams-request-legal-tab]
may_change_if: the PM wants Clavia to make or name the channel itself, or wants the tab in a channel no Legal Admin chose
```

## 3. Why
Nishtha Sharma answered this on a card on 2026-11-25, in her own words. A Legal Admin decides the
channel and its name; what the app gives is the means to add the Request legal tab to it. "The
Legal requests channel" in her Teams request (pm:request-2026-11-25-teams-intake.md) is an example
name. The number of such channels and who makes the pinned post are left open by her words, so
both are asked again in
q.legal-intake-settings-how-many-teams-channels-and-the-pinned-post. Her words also settle who
chooses the channel for the tab, which q.legal-intake-settings-which-channel-gets-the-request-legal-tab
asked; its pinned-post part moves to the new question.

Replaced the same day by dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab: the Request legal tab and its pinned post are out, and legal's own Teams channel follows Slack's rules, exactly one, named by a Legal Admin when Teams is connected.

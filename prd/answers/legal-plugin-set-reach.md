---
id: book.answer-legal-plugin-set-reach
kind: generated
title: What happens when someone does this: Choose how people reach Clavia in Slack or Teams, and its dedicated channels
status: generated
---

# What happens when: Choose how people reach Clavia in Slack or Teams, and its dedicated channels

Action `legal-plugin.set-reach`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/set-reach.md](../part-9-settings/legal-plugin/set-reach.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "chips with ×, a checkbox list of channels, + Add another channel" on Settings (ours: not built yet. Under Dedicated channels while it is on); "How people reach Clavia; Direct messages, @Mentions and Dedicated channels, each with its line" on Settings (ours: not built yet. On a Slack or Teams plugin's page, dimmed while it is Disconnected); "Choose how people reach Clavia; Direct messages, @Mentions, Dedicated channels" on Settings (ours: not built yet. The last step of a Slack or Teams setup).
- **Where the code starts it:** `screen.settings.plugin-page-reach-switch`, `screen.settings.plugin-page-channel-picker`, `screen.settings.plugin-setup-reach-step`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). For a Slack or Teams plugin, a legal admin turns Direct messages,
@Mentions and Dedicated channels on or off, at setup's last step and on the plugin's page, and picks
any number of dedicated channels. Nishtha Sharma chose the three switches over the fixed ways in and
exactly one channel of legal's own on 2026-12-02 (dec.2026-12-02.three-ways-to-reach-clavia).

(from [part-9-settings/legal-plugin/set-reach.md](../part-9-settings/legal-plugin/set-reach.md))

## 2. Rules it follows

#### legal-plugin.set-reach.r.three-switches · Slack and Teams each have three ways to reach Clavia, at least one on
**When** a legal admin sets how people reach Clavia, in setup or under How people reach Clavia on a Slack or Teams plugin's page, **the system shall** offer three switches, Direct messages (People message Clavia one-to-one), @Mentions (Clavia replies when someone tags it in a channel it has been added to) and Dedicated channels (Clavia picks up every new message in the channels you choose), Direct messages and @Mentions on and Dedicated channels off at the start, and refuse to finish with all three off, saying Pick at least one way people reach Clavia.
- Status: decided.
- Example legal-plugin.set-reach.x.lena-adds-two-channels: Given Slack is live with Direct messages and @Mentions on. When Lena turns Dedicated channels on, ticks #legal-requests and types Deal Desk with + Add another channel; she then turns all three off and presses Finish on another Slack setup. Then the picker shows #legal-requests and #Deal-Desk as chips; the other setup stays open, saying Pick at least one way people reach Clavia.; read back: after Slack is disconnected, its How people reach Clavia is dimmed and its switches do not move.

#### legal-plugin.set-reach.r.dedicated-channels · Dedicated channels shows a picker of any number of channels
**When** Dedicated channels is on, **the system shall** show a channel picker under it, with a chip for each chosen channel and its ×, a checkbox list of channels, and + Add another channel at its foot, saving a typed name with a leading # and spaces turned into dashes; and **when** it is off, **the system shall** hide the picker.
- Status: decided.
- Example legal-plugin.set-reach.x.lena-adds-two-channels: Given Slack is live with Direct messages and @Mentions on. When Lena turns Dedicated channels on, ticks #legal-requests and types Deal Desk with + Add another channel; she then turns all three off and presses Finish on another Slack setup. Then the picker shows #legal-requests and #Deal-Desk as chips; the other setup stays open, saying Pick at least one way people reach Clavia.; read back: after Slack is disconnected, its How people reach Clavia is dimmed and its switches do not move.

#### legal-plugin.set-reach.r.dimmed-while-disconnected · While a plugin is Disconnected its ways in are dimmed and cannot change
**While** a plugin is Disconnected, **the system shall** dim How people reach Clavia on its page and accept no change to it.
- Status: decided.
- Example legal-plugin.set-reach.x.lena-adds-two-channels: Given Slack is live with Direct messages and @Mentions on. When Lena turns Dedicated channels on, ticks #legal-requests and types Deal Desk with + Add another channel; she then turns all three off and presses Finish on another Slack setup. Then the picker shows #legal-requests and #Deal-Desk as chips; the other setup stays open, saying Pick at least one way people reach Clavia.; read back: after Slack is disconnected, its How people reach Clavia is dimmed and its switches do not move.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, it calls no provider.
- **changed-while-open**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **copy**: n/a, a plugin is never copied.
- **deleted-link**: n/a, a plugin is never deleted.
- **empty-input**: [legal-plugin.set-reach.r.three-switches](../part-9-settings/legal-plugin/set-reach.md) · Slack and Teams each have three ways to reach Clavia, at least one on (decided).
- **input-while-busy**: n/a, one press; a second press while it runs starts nothing new.
- **outside**: [legal-plugin.set-reach.r.three-switches](../part-9-settings/legal-plugin/set-reach.md) · Slack and Teams each have three ways to reach Clavia, at least one on (decided).
- **outside-must-not-hold**: n/a, it sends nothing to people outside the app.
- **outside-value**: [legal-plugin.set-reach.r.dedicated-channels](../part-9-settings/legal-plugin/set-reach.md) · Dedicated channels shows a picker of any number of channels (decided).
- **part-done**: n/a, it is one write.
- **read-cap**: n/a, it reads one plugin.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **scope**: [legal-plugin.set-reach.r.dimmed-while-disconnected](../part-9-settings/legal-plugin/set-reach.md) · While a plugin is Disconnected its ways in are dimmed and cannot change (decided).
- **server-check**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **time**: n/a, nothing here waits on a clock.
- **who-may**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 10. Open questions on the way

None.


See also: [the legal-plugin page](../part-9-settings/legal-plugin/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: legal-plugin.set-reach
kind: action
thing: legal-plugin
verb: update
title: Choose how people reach Clavia in Slack or Teams, and its dedicated channels
feature: feat.intake-channels.scope.plugin-page
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-page-reach-switch, screen.settings.plugin-page-channel-picker, screen.settings.plugin-setup-reach-step]
started_by: []
touches: []
writes_fields: [legal-plugin.f.reach, legal-plugin.f.channels]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Choose how people reach Clavia in Slack or Teams, and its dedicated channels

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-set-reach.md](../../answers/legal-plugin-set-reach.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). For a Slack or Teams plugin, a legal admin turns Direct messages,
@Mentions and Dedicated channels on or off, at setup's last step and on the plugin's page, and picks
any number of dedicated channels. Nishtha Sharma chose the three switches over the fixed ways in and
exactly one channel of legal's own on 2026-12-02 (dec.2026-12-02.three-ways-to-reach-clavia).

## 2. Rules

#### legal-plugin.set-reach.r.three-switches · Slack and Teams each have three ways to reach Clavia, at least one on
**When** a legal admin sets how people reach Clavia, in setup or under How people reach Clavia on a Slack or Teams plugin's page, **the system shall** offer three switches, Direct messages (People message Clavia one-to-one), @Mentions (Clavia replies when someone tags it in a channel it has been added to) and Dedicated channels (Clavia picks up every new message in the channels you choose), Direct messages and @Mentions on and Dedicated channels off at the start, and refuse to finish with all three off, saying Pick at least one way people reach Clavia.

```rule
id: legal-plugin.set-reach.r.three-switches
ears: event
uses: [legal-plugin.f.reach]
cases: [empty-input, outside]
states: []
level: main
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
examples: [legal-plugin.set-reach.x.lena-adds-two-channels]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Three switches: Direct messages (on), @Mentions (on), Dedicated channels (off)."
  - pm:request-2026-12-02-settings-plugins.md "Finish with all three off"
  - pm:request-2026-12-02-settings-plugins.md "People message Clavia one-to-one"
  - pm:request-2026-12-02-settings-plugins.md "Clavia replies when someone tags it in a channel it has been added to"
  - pm:request-2026-12-02-settings-plugins.md "Clavia picks up every new message in the channels you choose"
  - pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)"
```

What each way makes Clavia hear is legal-request.notice-channel-ask: a direct message, a tag of
Clavia, or any new message in a dedicated channel, which Clavia first asks about, as it did in legal's
own channel (legal-request.read-channel-ask.r.legals-own-channel-asks-first).

#### legal-plugin.set-reach.r.dedicated-channels · Dedicated channels shows a picker of any number of channels
**When** Dedicated channels is on, **the system shall** show a channel picker under it, with a chip for each chosen channel and its ×, a checkbox list of channels, and + Add another channel at its foot, saving a typed name with a leading # and spaces turned into dashes; and **when** it is off, **the system shall** hide the picker.

```rule
id: legal-plugin.set-reach.r.dedicated-channels
ears: event
uses: [legal-plugin.f.channels]
cases: [outside-value, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
examples: [legal-plugin.set-reach.x.lena-adds-two-channels]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Turning on Dedicated channels reveals a channel picker under it: chips for chosen channels with ×, checkbox list of channels, + Add another channel at the foot (typed names get a # and spaces become dashes). Turning it off hides the picker."
  - pm:request-2026-12-02-settings-plugins.md "Thread carries on (Recommended)"
```

Any number of channels may be dedicated, or none. This replaces exactly one channel of legal's own
(dec.2026-12-02.three-ways-to-reach-clavia).

#### legal-plugin.set-reach.r.dimmed-while-disconnected · While a plugin is Disconnected its ways in are dimmed and cannot change
**While** a plugin is Disconnected, **the system shall** dim How people reach Clavia on its page and accept no change to it.

```rule
id: legal-plugin.set-reach.r.dimmed-while-disconnected
ears: state
uses: [legal-plugin.f.reach, legal-plugin.f.status]
cases: [scope]
states: [legal-plugin.s.disconnected]
level: edge
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-plugin.set-reach.x.lena-adds-two-channels]
sources:
  - pm:request-2026-12-02-settings-plugins.md "While the plugin is disconnected this section is dimmed and can't be changed."
```

## 3. Examples

```example
id: legal-plugin.set-reach.x.lena-adds-two-channels
rules: [legal-plugin.set-reach.r.three-switches, legal-plugin.set-reach.r.dedicated-channels, legal-plugin.set-reach.r.dimmed-while-disconnected]
case: outside-value
states: [legal-plugin.s.live]
given:
  - Slack is live with Direct messages and @Mentions on
when: Lena turns Dedicated channels on, ticks #legal-requests and types Deal Desk with + Add another channel; she then turns all three off and presses Finish on another Slack setup
then:
  - the picker shows #legal-requests and #Deal-Desk as chips
  - the other setup stays open, saying Pick at least one way people reach Clavia.
  - read back: after Slack is disconnected, its How people reach Clavia is dimmed and its switches do not move
proof: none
```

## 4. Ripple
None: channel names are not records of this app.

## 5. People part way through
None: a change reaches the next new message. A thread already open in a channel that stops being dedicated goes on as any thread does, and only new messages there stop being picked up, as Nishtha Sharma chose (dec.2026-12-02.settings-pending-answers; legal-request.read-channel-ask).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.set-reach.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-reach.k.input-while-busy | input-while-busy | n/a: one press; a second press while it runs starts nothing new |
| legal-plugin.set-reach.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.set-reach.k.outside | outside | legal-plugin.set-reach.r.three-switches |
| legal-plugin.set-reach.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-reach.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-reach.k.time | time | n/a: nothing here waits on a clock |
| legal-plugin.set-reach.k.empty-input | empty-input | legal-plugin.set-reach.r.three-switches |
| legal-plugin.set-reach.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.set-reach.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-plugin.set-reach.k.outside-value | outside-value | legal-plugin.set-reach.r.dedicated-channels |
| legal-plugin.set-reach.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing to people outside the app |
| legal-plugin.set-reach.k.part-done | part-done | n/a: it is one write |
| legal-plugin.set-reach.k.call-fails | call-fails | n/a: it calls no provider |
| legal-plugin.set-reach.k.scope | scope | legal-plugin.set-reach.r.dimmed-while-disconnected |
| legal-plugin.set-reach.k.changed-while-open | changed-while-open | legal-plugin.r.only-a-legal-admin |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-page: How people reach Clavia; Direct messages; People message Clavia one-to-one; @Mentions; Clavia replies when someone tags it in a channel it has been added to; Dedicated channels; Clavia picks up every new message in the channels you choose; + Add another channel; Pick at least one way people reach Clavia..

## 8. Open questions
None: the doc and her answers settle this action.

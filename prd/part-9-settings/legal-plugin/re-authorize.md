---
id: legal-plugin.re-authorize
kind: action
thing: legal-plugin
verb: domain
title: Re-authorize a disconnected plugin, bringing it back as it was
feature: feat.intake-channels.scope.plugin-disconnect-and-re-authorize
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-page-re-authorize]
started_by: []
touches: []
writes_fields: [legal-plugin.f.status, legal-plugin.f.created-by, legal-plugin.f.connection]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Re-authorize a disconnected plugin, bringing it back as it was

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-re-authorize.md](../../answers/legal-plugin-re-authorize.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A Disconnected plugin that was set up before shows Re-authorize.
It asks again for the connection, prefilled, and brings the plugin back Live exactly as it was. Clavia
then starts fresh (dec.2026-12-02.disconnect-stops-and-nothing-is-replayed).

## 2. Rules

#### legal-plugin.re-authorize.r.what-each-kind-asks · Re-authorize asks again for what the kind connects with, prefilled
**When** a legal admin presses Re-authorize on a Disconnected plugin that was set up before, **the system shall** open, for Slack, Re-authorize connection, the connection form with its name and tokens prefilled and the button Re-authorize, greyed until every field is filled; for Teams, the Microsoft sign-in prefilled with the account, then the Azure Bot form prefilled, both reconnected together; and for Gmail or Outlook, the sign-in prefilled with the mailbox.

```rule
id: legal-plugin.re-authorize.r.what-each-kind-asks
ears: event
uses: [legal-plugin.f.connection, legal-plugin.f.mailbox]
cases: [empty-input, outside]
states: [legal-plugin.s.disconnected]
level: main
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-plugin.re-authorize.x.lena-re-authorizes-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Slack: opens"
  - pm:request-2026-12-02-settings-plugins.md "Teams: Microsoft sign-in prefilled with the account, then the Azure Bot form prefilled. Both are reconnected together."
  - pm:request-2026-12-02-settings-plugins.md "Gmail / Outlook: the sign-in prefilled with the mailbox."
```

#### legal-plugin.re-authorize.r.back-as-it-was · Re-authorize brings the plugin back Live as it was, with the same URLs
**When** a re-authorize succeeds, **the system shall** set the plugin Live with its settings, reach, channels and CC list as they were, make the legal admin who re-authorized it its Created by, keep its request URLs and show no page of URLs to paste, bring people's earlier notification choices back on their own, and show the toast {Plugin name} is connected again, or Clavia is listening to {Mailbox} again for Gmail and Outlook.

```rule
id: legal-plugin.re-authorize.r.back-as-it-was
ears: event
uses: [legal-plugin.f.status, legal-plugin.f.created-by, legal-plugin.f.urls]
cases: [outside, outside-value]
states: [legal-plugin.s.live]
level: main
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-plugin.re-authorize.x.lena-re-authorizes-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "On success: plugin Live,"
  - pm:request-2026-12-02-settings-plugins.md "Re-authorize does not show page 2 URLs: the interactivity, events and messaging endpoint URLs stay the same, so nothing has to be re-entered in Slack or Azure."
  - pm:request-2026-12-02-settings-plugins.md "Users' earlier notification choices come back on their own."
```

#### legal-plugin.re-authorize.r.starts-fresh · After Re-authorize Clavia starts fresh, and nothing sent while it was off is picked up
**When** a plugin is re-authorized, **the system shall** hear only messages and mails sent from then on, pick up nothing sent while it was Disconnected, and leave unraised every ask that was waiting on a yes when it was disconnected.

```rule
id: legal-plugin.re-authorize.r.starts-fresh
ears: event
uses: [legal-plugin.f.status]
cases: [part-done, time]
states: []
level: edge
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-plugin.re-authorize.x.lena-re-authorizes-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Stop; nothing replayed (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "after Re-authorize it starts fresh; messages sent while it was off are not picked up, and old asks waiting on a yes stay unraised"
```

## 3. Examples

```example
id: legal-plugin.re-authorize.x.lena-re-authorizes-slack-2
rules: [legal-plugin.re-authorize.r.what-each-kind-asks, legal-plugin.re-authorize.r.back-as-it-was, legal-plugin.re-authorize.r.starts-fresh]
case: outside
states: [legal-plugin.s.disconnected]
given:
  - Slack 2, set up by Mia, was disconnected yesterday with #deal-desk dedicated; before that Priya asked in #deal-desk and Clavia was waiting on her yes; overnight Omar asked in #deal-desk; Ana had the Slack switch of the daily digest on
when: Lena presses Re-authorize on Slack 2, keeps the prefilled name and tokens and presses Re-authorize
then:
  - Slack 2 is Live, with #deal-desk still dedicated and Created by Lena, and the toast Slack 2 is connected again shows
  - no page of URLs shows
  - Omar's overnight ask gets no reply, and Priya's yes, typed after, raises nothing
  - read back: Ana's Notifications shows the Slack row on again, as she left it
proof: none
```

## 4. Ripple
None: the connection is the platform's; Created by is a platform user's name.

## 5. People part way through
None: no stored state of this app holds them. A person whose ask was waiting on a yes when the plugin
was disconnected stays unraised, and a yes typed after Re-authorize raises nothing
(legal-plugin.re-authorize.r.starts-fresh); each person's notification switch of that kind comes
back as they left it (legal-plugin.re-authorize.r.back-as-it-was).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.re-authorize.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-plugin.re-authorize.k.input-while-busy | input-while-busy | n/a: one press; a second press while it runs starts nothing new |
| legal-plugin.re-authorize.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.re-authorize.k.outside | outside | legal-plugin.re-authorize.r.back-as-it-was |
| legal-plugin.re-authorize.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.re-authorize.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.re-authorize.k.time | time | legal-plugin.re-authorize.r.starts-fresh |
| legal-plugin.re-authorize.k.empty-input | empty-input | legal-plugin.re-authorize.r.what-each-kind-asks |
| legal-plugin.re-authorize.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.re-authorize.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-plugin.re-authorize.k.outside-value | outside-value | legal-plugin.re-authorize.r.back-as-it-was |
| legal-plugin.re-authorize.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing to people outside the app |
| legal-plugin.re-authorize.k.part-done | part-done | legal-plugin.re-authorize.r.starts-fresh |
| legal-plugin.re-authorize.k.call-fails | call-fails | legal-plugin.re-authorize.r.what-each-kind-asks |
| legal-plugin.re-authorize.k.changed-while-open | changed-while-open | legal-plugin.r.only-a-legal-admin |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-page: Re-authorize; Re-authorize connection — screen.settings.toast: {Plugin name} is connected again; Clavia is listening to {Mailbox} again.

## 8. Open questions
None: the doc and her answers settle this action.

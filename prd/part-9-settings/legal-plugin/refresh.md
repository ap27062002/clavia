---
id: legal-plugin.refresh
kind: action
thing: legal-plugin
verb: domain
title: Refresh a live plugin's connection
feature: feat.intake-channels.scope.plugin-disconnect-and-re-authorize
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-page-refresh]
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

# Refresh a live plugin's connection

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-refresh.md](../../answers/legal-plugin-refresh.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Refresh connection re-checks a live plugin's tokens with the
provider and renews them. A rejected token turns the plugin Disconnected.

## 2. Rules

#### legal-plugin.refresh.r.re-checks-and-renews · Refresh connection re-checks the tokens and renews them, changing nothing else
**When** a legal admin presses Refresh connection on a live Slack, Teams, Gmail or Outlook plugin, **the system shall** re-check its stored tokens with the provider and renew them, changing no setting or URL, show Refreshing… with a spinner in place of the header's buttons, then the toast {Plugin name} connection refreshed, or Microsoft account and Azure Bot refreshed for Teams.

```rule
id: legal-plugin.refresh.r.re-checks-and-renews
ears: event
uses: [legal-plugin.f.connection]
cases: [input-while-busy]
states: [legal-plugin.s.live]
level: main
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-plugin.refresh.x.lena-refreshes-teams]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Re-checks the stored tokens with the provider and renews them, without changing any setting or URL."
  - pm:request-2026-12-02-settings-plugins.md "Shows"
  - pm:request-2026-12-02-settings-plugins.md "Microsoft account and Azure Bot refreshed"
```

Word has no Refresh connection, and the Re-authorize dialog has none either.

#### legal-plugin.refresh.r.a-rejected-token-disconnects · A token the provider rejects turns the plugin Disconnected
**If** the provider rejects the tokens on a refresh, **then the system shall** turn the plugin Disconnected and show the legal admin Re-authorize.

```rule
id: legal-plugin.refresh.r.a-rejected-token-disconnects
ears: unwanted
uses: [legal-plugin.f.status]
cases: [call-fails]
states: [legal-plugin.s.disconnected]
level: edge
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-plugin.refresh.x.lena-refreshes-teams]
sources:
  - pm:request-2026-12-02-settings-plugins.md "If the provider rejects the tokens, the plugin turns Disconnected and the legal admin sees Re-authorize."
```

What a Disconnected plugin does to people part way is legal-intake-settings.disconnect-channel.

## 3. Examples

```example
id: legal-plugin.refresh.x.lena-refreshes-teams
rules: [legal-plugin.refresh.r.re-checks-and-renews, legal-plugin.refresh.r.a-rejected-token-disconnects]
case: outside
states: [legal-plugin.s.live]
given:
  - Teams and Gmail are live; Gmail's mailbox password was changed outside the app
when: Lena presses Refresh connection on Teams, then on Gmail
then:
  - Teams shows Refreshing… then the toast Microsoft account and Azure Bot refreshed
  - Gmail turns Disconnected and its header shows Re-authorize
  - read back: Teams's reach switches and endpoint are as before
proof: none
```

## 4. Ripple
None: it changes no link.

## 5. People part way through
None: a refresh that works changes nothing for anyone; a rejected one is a Disconnect, legal-intake-settings.disconnect-channel.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.refresh.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-plugin.refresh.k.input-while-busy | input-while-busy | legal-plugin.refresh.r.re-checks-and-renews |
| legal-plugin.refresh.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.refresh.k.outside | outside | n/a: it hands nothing to anyone outside the app; what it shows is on the screen |
| legal-plugin.refresh.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.refresh.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.refresh.k.time | time | n/a: nothing here waits on a clock |
| legal-plugin.refresh.k.empty-input | empty-input | n/a: it takes no typed input |
| legal-plugin.refresh.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.refresh.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-plugin.refresh.k.outside-value | outside-value | n/a: it sends no value outside the app |
| legal-plugin.refresh.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing to people outside the app |
| legal-plugin.refresh.k.part-done | part-done | n/a: it is one write |
| legal-plugin.refresh.k.call-fails | call-fails | legal-plugin.refresh.r.a-rejected-token-disconnects |
| legal-plugin.refresh.k.changed-while-open | changed-while-open | legal-plugin.r.only-a-legal-admin |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-page: Refresh connection; Refreshing… — screen.settings.toast: {Plugin name} connection refreshed; Microsoft account and Azure Bot refreshed.

## 8. Open questions
None: the doc and her answers settle this action.

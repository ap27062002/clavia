---
id: legal-plugin.edit-details
kind: action
thing: legal-plugin
verb: update
title: Change a plugin's display name and description, and reconnect it
feature: feat.intake-channels.scope.plugin-page
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-page-display-name, screen.settings.plugin-page-description, screen.settings.plugin-page-reconnect]
started_by: []
touches: []
writes_fields: [legal-plugin.f.name, legal-plugin.f.description]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Change a plugin's display name and description, and reconnect it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-edit-details.md](../../answers/legal-plugin-edit-details.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). On a plugin's page a legal admin edits its Display name and
Description in place. On a live plugin other than Teams the header then offers Reconnect, which
saves and re-checks the connection, as Nishtha Sharma chose on 2026-12-02
(dec.2026-12-02.reconnect-saves-and-re-checks).

## 2. Rules

#### legal-plugin.edit-details.r.name-and-description-inline · Display name and Description are edited in place, and an empty box keeps the last value
**When** a legal admin edits Display name or Description on a plugin's page, **the system shall** save it, update the page's header as they type, and keep the last value when the box is left empty.

```rule
id: legal-plugin.edit-details.r.name-and-description-inline
ears: event
uses: [legal-plugin.f.name, legal-plugin.f.description]
cases: [empty-input, changed-while-open]
states: []
level: main
status: decided
decision: dec.2026-12-02.reconnect-saves-and-re-checks
questions: []
examples: [legal-plugin.edit-details.x.lena-renames-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Display name and Description, editable inline. The header updates as the legal admin types; an empty field keeps the previous value."
```

#### legal-plugin.edit-details.r.reconnect-after-an-edit · After an edit, a live plugin offers Reconnect, which saves and re-checks the connection
**When** a legal admin edits Display name or Description of a live Slack, Teams, Gmail or Outlook plugin, **the system shall** put Reconnect, primary, in place of the header's actions; and **when** Reconnect is pressed, **the system shall** save the new name and description and re-check the connection as Refresh does, for Teams both the Microsoft account and the Azure Bot, showing Connecting… with a spinner, then the toast {Plugin name} is reconnected, or, for Gmail and Outlook, open the sign-in prefilled with the current mailbox and, once it succeeds, show Now listening to {Mailbox}.

```rule
id: legal-plugin.edit-details.r.reconnect-after-an-edit
ears: event
uses: [legal-plugin.f.name, legal-plugin.f.description, legal-plugin.f.mailbox, legal-plugin.f.status]
cases: [call-fails]
states: [legal-plugin.s.live]
level: main
status: decided
decision: dec.2026-12-02.settings-pending-answers
questions: []
examples: [legal-plugin.edit-details.x.lena-renames-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Editing a live non-Teams plugin swaps the header actions for Reconnect."
  - pm:request-2026-12-02-settings-plugins.md "For email plugins Reconnect opens the sign-in prefilled with the current mailbox, and a toast confirms the mailbox on success."
  - pm:request-2026-12-02-settings-plugins.md "Save and re-check (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "saves the new name and description and re-checks the connection, like Refresh; for email it asks the admin to sign in to the mailbox again; nothing else changes"
  - pm:request-2026-12-02-settings-plugins.md "Reconnect like others"
  - pm:request-2026-12-02-settings-plugins.md "(Teams shows Reconnect too, which re-checks both the Microsoft account and the Azure Bot)"
```

The doc's table said (not Teams); Nishtha Sharma chose on 2026-12-02 that Teams shows Reconnect too
(dec.2026-12-02.settings-pending-answers). A re-check the provider
refuses turns the plugin Disconnected, as legal-plugin.refresh.r.a-rejected-token-disconnects says.
The prototype's fixed wait of about 1.5 seconds is not a rule: Connecting… shows while the re-check runs.

## 3. Examples

```example
id: legal-plugin.edit-details.x.lena-renames-gmail
rules: [legal-plugin.edit-details.r.name-and-description-inline, legal-plugin.edit-details.r.reconnect-after-an-edit]
case: empty-input
states: [legal-plugin.s.live]
given:
  - Gmail is live on legal@lumen.com; Microsoft Teams 2 is a live Teams plugin
when: Lena renames Gmail to Legal inbox, empties Description and leaves the box, then presses Reconnect and signs in as legal@lumen.com
then:
  - the header reads Legal inbox as she types, and Description keeps its last words
  - Reconnect replaces Refresh connection and Disconnect; after the sign-in the toast Now listening to legal@lumen.com shows
  - Lena then renames Microsoft Teams, presses Reconnect, and the toast Microsoft Teams 2 is reconnected shows after both its connections are re-checked
  - read back: Plugins lists Legal inbox, Live
proof: none
```

## 4. Ripple
None: a name and a description are words, not links.

## 5. People part way through
None: an edit holds nobody part way.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.edit-details.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-plugin.edit-details.k.input-while-busy | input-while-busy | n/a: one press; a second press while it runs starts nothing new |
| legal-plugin.edit-details.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.edit-details.k.outside | outside | n/a: it hands nothing to anyone outside the app; what it shows is on the screen |
| legal-plugin.edit-details.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.edit-details.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.edit-details.k.time | time | n/a: nothing here waits on a clock |
| legal-plugin.edit-details.k.empty-input | empty-input | legal-plugin.edit-details.r.name-and-description-inline |
| legal-plugin.edit-details.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.edit-details.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-plugin.edit-details.k.outside-value | outside-value | n/a: it sends no value outside the app |
| legal-plugin.edit-details.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing to people outside the app |
| legal-plugin.edit-details.k.part-done | part-done | n/a: it is one write |
| legal-plugin.edit-details.k.call-fails | call-fails | legal-plugin.edit-details.r.reconnect-after-an-edit |
| legal-plugin.edit-details.k.changed-while-open | changed-while-open | legal-plugin.edit-details.r.name-and-description-inline |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-page: Display name; Description; Reconnect; Connecting… — screen.settings.toast: {Plugin name} is reconnected; Now listening to {Mailbox}.

## 8. Open questions
None: the doc and her answers settle this action.

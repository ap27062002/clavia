---
id: legal-plugin.list
kind: action
thing: legal-plugin
verb: read
title: See every plugin on Settings › Plugins, filter them, and open one
feature: feat.intake-channels.scope.plugins-list
who_may: [actor.legal-admin]
started_from: [screen.settings.plugins]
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

# See every plugin on Settings › Plugins, filter them, and open one

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-list.md](../../answers/legal-plugin-list.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin opens Settings › Plugins and sees every plugin on
the tenant in one table, filters it by kind or name, and opens a plugin's page or adds a new one
(pm:request-2026-12-02-settings-plugins.md "Plugins list").
Nobody else sees Plugins (legal-plugin.r.only-a-legal-admin).

## 2. Rules

#### legal-plugin.list.r.one-table · Every plugin in one table, with its kind, status and Created by
**When** a legal admin opens Plugins, **the system shall** show the title Plugins with one primary button, + New plugin, and every plugin set up on the tenant in one table with the columns Name (its logo and name), Kind (Chat, Email or Document), Status (Live with a green tick, or Disconnected with a grey ring) and Created by (initials and name), rows divided by hairlines with no outer box, no ⋯ menu and no other row action, and no row for a plugin whose setup has not finished.

```rule
id: legal-plugin.list.r.one-table
ears: event
uses: [legal-plugin.f.name, legal-plugin.f.kind, legal-plugin.f.status, legal-plugin.f.created-by]
cases: [empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-plugin.list.x.lena-reads-the-list]
sources:
  - pm:request-2026-12-02-settings-plugins.md "and one primary button, + New plugin, which opens the plugin directory."
  - pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states"
  - pm:request-2026-12-02-settings-plugins.md "Rows have no ⋯ menu or other row actions."
  - pm:request-2026-12-02-settings-plugins.md "Rows are separated by hairlines; there is no outer box."
  - pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)"
```

With no plugin set up yet the table has no rows; + New plugin is the way in. Connectors' own rows (Outlook, SharePoint and the drives) stay on Connectors as they are (dec.2026-12-02.plugins-under-connections).

#### legal-plugin.list.r.tabs-and-search · The All, Chat, Email and Document tabs and the search work together
**When** a legal admin picks a tab or types in Search plugins, **the system shall** show the pill tabs All, Chat, Email and Document, each with the count of plugins of that kind and the picked one solid dark, filter the rows by name as the person types, case and tab together, and show No plugins match. when no row is left.

```rule
id: legal-plugin.list.r.tabs-and-search
ears: event
uses: [legal-plugin.f.kind, legal-plugin.f.name]
cases: [empty-input, scope]
states: []
level: edge
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-plugin.list.x.lena-reads-the-list]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Pill tabs: All, Chat, Email, Document, each with a count of plugins of that kind. The selected tab is solid dark."
  - pm:request-2026-12-02-settings-plugins.md "Search plugins box on the right filters rows by plugin name as the user types. It works together with the selected tab."
  - pm:request-2026-12-02-settings-plugins.md "No matching rows → "
```

#### legal-plugin.list.r.a-row-opens-its-page · A row opens that plugin's page
**When** a legal admin clicks anywhere on a row, or presses Enter on a focused row, **the system shall** open that plugin's page, at #settings/plugins/<id>.

```rule
id: legal-plugin.list.r.a-row-opens-its-page
ears: event
uses: [legal-plugin.f.id]
cases: [scope]
states: []
level: edge
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-plugin.list.x.lena-reads-the-list]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Clicking anywhere on a row (or Enter on a focused row) opens that plugin"
  - pm:request-2026-12-02-settings-plugins.md "#settings/plugins/<id>"
```

## 3. Examples

```example
id: legal-plugin.list.x.lena-reads-the-list
rules: [legal-plugin.list.r.one-table, legal-plugin.list.r.tabs-and-search, legal-plugin.list.r.a-row-opens-its-page]
case: outside
states: []
given:
  - Slack and Gmail are Live, set up by Lena; Slack 2 is Disconnected, set up by Mia; Grace started Teams and closed its setup at step 3
when: Lena, a legal admin, opens Plugins, picks Email, then All, and types sla
then:
  - the table first lists Slack, Slack 2 and Gmail, with Kind, Status and Created by, and no row for Teams
  - Email shows only Gmail, with the count 1 on the tab; sla on All shows Slack and Slack 2; slz shows No plugins match.
  - read back: Lena clicks Slack 2 and its page opens at #settings/plugins/<its id>
proof: none
```

## 4. Ripple
None: reading the list changes no link.

## 5. People part way through
None: reading the list holds nobody part way.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.list.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-plugin.list.k.input-while-busy | input-while-busy | n/a: one press; a second press while it runs starts nothing new |
| legal-plugin.list.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.list.k.outside | outside | n/a: it hands nothing to anyone outside the app; what it shows is on the screen |
| legal-plugin.list.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.list.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.list.k.time | time | n/a: nothing here waits on a clock |
| legal-plugin.list.k.empty-input | empty-input | legal-plugin.list.r.tabs-and-search |
| legal-plugin.list.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.list.k.read-cap | read-cap | n/a: a tenant has a handful of plugins, and every one is listed |
| legal-plugin.list.k.outside-value | outside-value | n/a: it sends no value outside the app |
| legal-plugin.list.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing to people outside the app |
| legal-plugin.list.k.part-done | part-done | n/a: it is one write |
| legal-plugin.list.k.call-fails | call-fails | n/a: it calls no provider |
| legal-plugin.list.k.scope | scope | legal-plugin.list.r.tabs-and-search |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugins: Plugins; + New plugin; All, Chat, Email, Document; Search plugins; Name, Kind, Status, Created by; Live; Disconnected; No plugins match..

## 8. Open questions
None: the doc and her answers settle this action.

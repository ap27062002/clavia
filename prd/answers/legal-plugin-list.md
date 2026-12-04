---
id: book.answer-legal-plugin-list
kind: generated
title: What happens when someone does this: See every plugin on Settings › Plugins, filter them, and open one
status: generated
---

# What happens when: See every plugin on Settings › Plugins, filter them, and open one

Action `legal-plugin.list`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/list.md](../part-9-settings/legal-plugin/list.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Plugins; + New plugin; All, Chat, Email, Document with their counts; Search plugins; Name, Kind, Status and Created by; Live or Disconnected; No plugins match." on Settings (ours: not built yet. Settings › Plugins, for a legal admin only; each row opens its plugin's page).
- **Where the code starts it:** `screen.settings.plugins`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin opens Settings › Plugins and sees every plugin on
the tenant in one table, filters it by kind or name, and opens a plugin's page or adds a new one
(pm:request-2026-12-02-settings-plugins.md "Plugins list").
Nobody else sees Plugins (legal-plugin.r.only-a-legal-admin).

(from [part-9-settings/legal-plugin/list.md](../part-9-settings/legal-plugin/list.md))

## 2. Rules it follows

#### legal-plugin.list.r.one-table · Every plugin in one table, with its kind, status and Created by
**When** a legal admin opens Plugins, **the system shall** show the title Plugins with one primary button, + New plugin, and every plugin set up on the tenant in one table with the columns Name (its logo and name), Kind (Chat, Email or Document), Status (Live with a green tick, or Disconnected with a grey ring) and Created by (initials and name), rows divided by hairlines with no outer box, no ⋯ menu and no other row action, and no row for a plugin whose setup has not finished.
- Status: decided.
- Example legal-plugin.list.x.lena-reads-the-list: Given Slack and Gmail are Live, set up by Lena; Slack 2 is Disconnected, set up by Mia; Grace started Teams and closed its setup at step 3. When Lena, a legal admin, opens Plugins, picks Email, then All, and types sla. Then the table first lists Slack, Slack 2 and Gmail, with Kind, Status and Created by, and no row for Teams; Email shows only Gmail, with the count 1 on the tab; sla on All shows Slack and Slack 2; slz shows No plugins match.; read back: Lena clicks Slack 2 and its page opens at #settings/plugins/<its id>.

#### legal-plugin.list.r.tabs-and-search · The All, Chat, Email and Document tabs and the search work together
**When** a legal admin picks a tab or types in Search plugins, **the system shall** show the pill tabs All, Chat, Email and Document, each with the count of plugins of that kind and the picked one solid dark, filter the rows by name as the person types, case and tab together, and show No plugins match. when no row is left.
- Status: decided.
- Example legal-plugin.list.x.lena-reads-the-list: Given Slack and Gmail are Live, set up by Lena; Slack 2 is Disconnected, set up by Mia; Grace started Teams and closed its setup at step 3. When Lena, a legal admin, opens Plugins, picks Email, then All, and types sla. Then the table first lists Slack, Slack 2 and Gmail, with Kind, Status and Created by, and no row for Teams; Email shows only Gmail, with the count 1 on the tab; sla on All shows Slack and Slack 2; slz shows No plugins match.; read back: Lena clicks Slack 2 and its page opens at #settings/plugins/<its id>.

#### legal-plugin.list.r.a-row-opens-its-page · A row opens that plugin's page
**When** a legal admin clicks anywhere on a row, or presses Enter on a focused row, **the system shall** open that plugin's page, at #settings/plugins/<id>.
- Status: decided.
- Example legal-plugin.list.x.lena-reads-the-list: Given Slack and Gmail are Live, set up by Lena; Slack 2 is Disconnected, set up by Mia; Grace started Teams and closed its setup at step 3. When Lena, a legal admin, opens Plugins, picks Email, then All, and types sla. Then the table first lists Slack, Slack 2 and Gmail, with Kind, Status and Created by, and no row for Teams; Email shows only Gmail, with the count 1 on the tab; sla on All shows Slack and Slack 2; slz shows No plugins match.; read back: Lena clicks Slack 2 and its page opens at #settings/plugins/<its id>.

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
- **copy**: n/a, a plugin is never copied.
- **deleted-link**: n/a, a plugin is never deleted.
- **empty-input**: [legal-plugin.list.r.tabs-and-search](../part-9-settings/legal-plugin/list.md) · The All, Chat, Email and Document tabs and the search work together (decided).
- **input-while-busy**: n/a, one press; a second press while it runs starts nothing new.
- **outside**: n/a, it hands nothing to anyone outside the app; what it shows is on the screen.
- **outside-must-not-hold**: n/a, it sends nothing to people outside the app.
- **outside-value**: n/a, it sends no value outside the app.
- **part-done**: n/a, it is one write.
- **read-cap**: n/a, a tenant has a handful of plugins, and every one is listed.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **scope**: [legal-plugin.list.r.tabs-and-search](../part-9-settings/legal-plugin/list.md) · The All, Chat, Email and Document tabs and the search work together (decided).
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

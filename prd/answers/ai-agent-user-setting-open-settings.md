---
id: book.answer-ai-agent-user-setting-open-settings
kind: generated
title: What happens when someone does this: Open Settings and move between its pages
status: generated
---

# What happens when: Open Settings and move between its pages

Action `ai-agent-user-setting.open-settings`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/ai-agent-user-setting/open-settings.md](../part-9-settings/ai-agent-user-setting/open-settings.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "‹ Back to app; Search settings; Notifications; Connections › Plugins with the count of live plugins; Apps › Get App & Extension; General, Connectors and Skills in their own groups; the person's initials and name at the foot" on Settings (ours: not built yet. Settings' own left menu, in place of the app rail; the open page's item is picked; Connections is left out for anyone who is not a legal admin).
- **Where the code starts it:** `screen.rail.account-settings`, `screen.settings.menu-item`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Settings becomes a full page with its own menu, in place of the
app rail: Notifications, Plugins and Get App & Extension are added to it, and General, Connectors
and Skills come in as menu items, unchanged inside, as Nishtha Sharma chose on 2026-12-02
(pm:request-2026-12-02-settings-plugins.md "New shell, old tabs inside (Recommended)";
dec.2026-12-02.settings-is-a-full-page-menu). Opening Settings writes nothing.

(from [part-9-settings/ai-agent-user-setting/open-settings.md](../part-9-settings/ai-agent-user-setting/open-settings.md))

## 2. Rules it follows

#### ai-agent-user-setting.open-settings.r.settings-takes-the-rails-place · Settings opens in place of the app rail, with its own menu
**When** a person opens Settings, **the system shall** hide the green app rail and show Settings' own menu on the left with the page centred in the space to its right, the menu scrolling on its own when it outgrows the window with its footer fixed, and bring the rail back on Back to app.
- Status: decided.
- Example ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings: Given Lena is a legal admin; Arjun is a lawyer; Slack and Gmail are Live and Slack 2 is Disconnected; Lena is on a request page. When Lena opens Settings from the account menu, types plug in Search settings, clears it, and presses ‹ Back to app; Arjun opens #settings/plugins from a link. Then Lena's Settings opens on Plugins with the rail hidden; Plugins shows 2 at its right; plug leaves only Plugins, under Connections; xyz shows No settings match; clearing shows every item, General, Connectors and Skills included; Back to app returns Lena to the request page, with the rail back; read back: Arjun sees Notifications, and his menu has no Connections group.

#### ai-agent-user-setting.open-settings.r.the-menu · The menu: Back to app, search, Notifications, Connections › Plugins, Apps › Get App & Extension, and the old items
**When** Settings is open, **the system shall** show, top to bottom, ‹ Back to app, Search settings, Notifications with no group label, the label Connections with Plugins and the count of live plugins at its right, the label Apps with Get App & Extension, and General, Connectors and Skills in their own groups and order, unchanged inside, with the open page's item shown as picked and, fixed at the foot above a hairline, the person's initials and name.
- Status: decided.
- Example ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings: Given Lena is a legal admin; Arjun is a lawyer; Slack and Gmail are Live and Slack 2 is Disconnected; Lena is on a request page. When Lena opens Settings from the account menu, types plug in Search settings, clears it, and presses ‹ Back to app; Arjun opens #settings/plugins from a link. Then Lena's Settings opens on Plugins with the rail hidden; Plugins shows 2 at its right; plug leaves only Plugins, under Connections; xyz shows No settings match; clearing shows every item, General, Connectors and Skills included; Back to app returns Lena to the request page, with the rail back; read back: Arjun sees Notifications, and his menu has no Connections group.

#### ai-agent-user-setting.open-settings.r.search-settings · Search settings filters the menu items by name
**When** a person types in Search settings, **the system shall** show only the menu items whose names hold the words, case aside, hide a group with no item left, show No settings match when none is left, and show every item again when the box is cleared; it matches item names only, never words inside pages.
- Status: decided.
- Example ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings: Given Lena is a legal admin; Arjun is a lawyer; Slack and Gmail are Live and Slack 2 is Disconnected; Lena is on a request page. When Lena opens Settings from the account menu, types plug in Search settings, clears it, and presses ‹ Back to app; Arjun opens #settings/plugins from a link. Then Lena's Settings opens on Plugins with the rail hidden; Plugins shows 2 at its right; plug leaves only Plugins, under Connections; xyz shows No settings match; clearing shows every item, General, Connectors and Skills included; Back to app returns Lena to the request page, with the rail back; read back: Arjun sees Notifications, and his menu has no Connections group.

#### ai-agent-user-setting.open-settings.r.back-to-app · Back to app returns to the last app page
**When** a person presses ‹ Back to app, **the system shall** return to the last app page they were on before Settings, or to the app's home when they came by a link.
- Status: decided.
- Example ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings: Given Lena is a legal admin; Arjun is a lawyer; Slack and Gmail are Live and Slack 2 is Disconnected; Lena is on a request page. When Lena opens Settings from the account menu, types plug in Search settings, clears it, and presses ‹ Back to app; Arjun opens #settings/plugins from a link. Then Lena's Settings opens on Plugins with the rail hidden; Plugins shows 2 at its right; plug leaves only Plugins, under Connections; xyz shows No settings match; clearing shows every item, General, Connectors and Skills included; Back to app returns Lena to the request page, with the rail back; read back: Arjun sees Notifications, and his menu has no Connections group.

#### ai-agent-user-setting.open-settings.r.routes-and-ways-in · Settings opens on Plugins for a legal admin and on Notifications for everyone else
**When** a person opens Settings from the account menu, **the system shall** open it on Plugins for a legal admin and on Notifications for anyone else; **when** a link to a Settings route is opened, **the system shall** open that page (#settings/notifications, #settings/plugins, #settings/plugins/<id> or #settings/apps), Notifications in place of a Plugins route for anyone who is not a legal admin, and leave the Connections group out of their menu.
- Status: decided.
- Example ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings: Given Lena is a legal admin; Arjun is a lawyer; Slack and Gmail are Live and Slack 2 is Disconnected; Lena is on a request page. When Lena opens Settings from the account menu, types plug in Search settings, clears it, and presses ‹ Back to app; Arjun opens #settings/plugins from a link. Then Lena's Settings opens on Plugins with the rail hidden; Plugins shows 2 at its right; plug leaves only Plugins, under Connections; xyz shows No settings match; clearing shows every item, General, Connectors and Skills included; Back to app returns Lena to the request page, with the rail back; read back: Arjun sees Notifications, and his menu has no Connections group.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, a page that fails to load says so on that page.
- **copy**: n/a, nothing is copied.
- **deleted-link**: n/a, it names no record.
- **direct-link**: [ai-agent-user-setting.open-settings.r.routes-and-ways-in](../part-9-settings/ai-agent-user-setting/open-settings.md) · Settings opens on Plugins for a legal admin and on Notifications for everyone else (decided).
- **empty-input**: [ai-agent-user-setting.open-settings.r.search-settings](../part-9-settings/ai-agent-user-setting/open-settings.md) · Search settings filters the menu items by name (decided).
- **filter-cleared**: [ai-agent-user-setting.open-settings.r.search-settings](../part-9-settings/ai-agent-user-setting/open-settings.md) · Search settings filters the menu items by name (decided).
- **input-while-busy**: n/a, opening Settings writes nothing; a second press opens the same page.
- **outside**: n/a, it hands nothing to anyone outside the app; what it shows is on the screen.
- **outside-must-not-hold**: n/a, it sends nothing outside.
- **outside-value**: n/a, it sends no value outside the app.
- **part-done**: n/a, it writes nothing.
- **read-cap**: n/a, it reads the person's role and the live plugin count.
- **same-time**: [ai-agent-user-setting.open-settings.r.the-menu](../part-9-settings/ai-agent-user-setting/open-settings.md) · The menu: Back to app, search, Notifications, Connections › Plugins, Apps › Get App & Extension, and the old items (decided).
- **scope**: n/a, the search filters the whole menu by item names only (ai-agent-user-setting.open-settings.r.search-settings), with no other filter or sort, and reads no page.
- **server-check**: n/a, it writes nothing; each page checks its own actions.
- **time**: n/a, nothing waits on a clock.
- **where-items-show**: [ai-agent-user-setting.open-settings.r.the-menu](../part-9-settings/ai-agent-user-setting/open-settings.md) · The menu: Back to app, search, Notifications, Connections › Plugins, Apps › Get App & Extension, and the old items (decided).
- **who-may**: [ai-agent-user-setting.open-settings.r.routes-and-ways-in](../part-9-settings/ai-agent-user-setting/open-settings.md) · Settings opens on Plugins for a legal admin and on Notifications for everyone else (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the ai-agent-user-setting page](../part-9-settings/ai-agent-user-setting/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

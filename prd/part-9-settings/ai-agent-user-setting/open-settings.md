---
id: ai-agent-user-setting.open-settings
kind: action
thing: ai-agent-user-setting
verb: read
title: Open Settings and move between its pages
feature: feat.settings-app.scope.settings-shell
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.rail.account-settings, screen.settings.menu-item]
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

# Open Settings and move between its pages

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/ai-agent-user-setting-open-settings.md](../../answers/ai-agent-user-setting-open-settings.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Settings becomes a full page with its own menu, in place of the
app rail: Notifications, Plugins and Get App & Extension are added to it, and General, Connectors
and Skills come in as menu items, unchanged inside, as Nishtha Sharma chose on 2026-12-02
(pm:request-2026-12-02-settings-plugins.md "New shell, old tabs inside (Recommended)";
dec.2026-12-02.settings-is-a-full-page-menu). Opening Settings writes nothing.

## 2. Rules

#### ai-agent-user-setting.open-settings.r.settings-takes-the-rails-place · Settings opens in place of the app rail, with its own menu
**When** a person opens Settings, **the system shall** hide the green app rail and show Settings' own menu on the left with the page centred in the space to its right, the menu scrolling on its own when it outgrows the window with its footer fixed, and bring the rail back on Back to app.

```rule
id: ai-agent-user-setting.open-settings.r.settings-takes-the-rails-place
ears: event
uses: [ai-agent-user-setting.f.user-id]
cases: [scope]
states: []
level: main
status: decided
decision: dec.2026-12-02.settings-is-a-full-page-menu
questions: []
examples: [ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Settings opens in place of the green app rail, with its own menu on the left and the page centred on the right."
  - pm:request-2026-12-02-settings-plugins.md "The app rail is hidden while Settings is open and returns on Back to app."
  - pm:request-2026-12-02-settings-plugins.md "The menu scrolls on its own if it outgrows the window; the footer stays fixed."
  - pm:request-2026-12-02-settings-plugins.md "New shell, old tabs inside (Recommended)"
```

Until 2026-12-02 Settings was a modal of tabs over the page, as Atlas LB-780 and LB-629 built it. The full
page replaces the modal as the shell; General, Connectors and Skills come into it unchanged inside
(dec.2026-12-02.settings-is-a-full-page-menu).

#### ai-agent-user-setting.open-settings.r.the-menu · The menu: Back to app, search, Notifications, Connections › Plugins, Apps › Get App & Extension, and the old items
**When** Settings is open, **the system shall** show, top to bottom, ‹ Back to app, Search settings, Notifications with no group label, the label Connections with Plugins and the count of live plugins at its right, the label Apps with Get App & Extension, and General, Connectors and Skills in their own groups and order, unchanged inside, with the open page's item shown as picked and, fixed at the foot above a hairline, the person's initials and name.

```rule
id: ai-agent-user-setting.open-settings.r.the-menu
ears: event
uses: [legal-plugin.f.status, ai-agent-user-setting.f.full-name]
cases: [where-items-show]
states: []
level: main
status: decided
decision: dec.2026-12-02.settings-is-a-full-page-menu
questions: []
examples: [ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Notifications — no group label."
  - pm:request-2026-12-02-settings-plugins.md "Connections label → Plugins, with the count of live plugins on the right."
  - pm:request-2026-12-02-settings-plugins.md "Apps label → Get App & Extension."
  - pm:request-2026-12-02-settings-plugins.md "Footer — the user's avatar (initials) and name, fixed to the bottom above a hairline."
  - pm:request-2026-12-02-settings-plugins.md "Existing settings items keep their current groups and order; the items above are added to the menu, not swapped in for what is there."
  - pm:request-2026-12-02-settings-plugins.md "The current page's menu item is shown as selected."
```

Which groups General, Connectors and Skills sit in, and in what order beside the new items, is the
existing Settings' own (feat.settings-app.scope.one-page-of-tabs); nothing inside them changes.

#### ai-agent-user-setting.open-settings.r.search-settings · Search settings filters the menu items by name
**When** a person types in Search settings, **the system shall** show only the menu items whose names hold the words, case aside, hide a group with no item left, show No settings match when none is left, and show every item again when the box is cleared; it matches item names only, never words inside pages.

```rule
id: ai-agent-user-setting.open-settings.r.search-settings
ears: event
uses: [ai-agent-user-setting.f.user-id]
cases: [empty-input, filter-cleared]
states: []
level: edge
status: decided
decision: dec.2026-12-02.settings-is-a-full-page-menu
questions: []
examples: [ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Search settings — filters menu items as the user types (case-insensitive). It matches item names only, not words inside pages."
  - pm:request-2026-12-02-settings-plugins.md "A group with no matching item is hidden."
  - pm:request-2026-12-02-settings-plugins.md "Clearing the box shows everything again."
```

#### ai-agent-user-setting.open-settings.r.back-to-app · Back to app returns to the last app page
**When** a person presses ‹ Back to app, **the system shall** return to the last app page they were on before Settings, or to the app's home when they came by a link.

```rule
id: ai-agent-user-setting.open-settings.r.back-to-app
ears: event
uses: [ai-agent-user-setting.f.user-id]
cases: [direct-link]
states: []
level: edge
status: decided
decision: dec.2026-12-02.settings-is-a-full-page-menu
questions: []
examples: [ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings]
sources:
  - pm:request-2026-12-02-settings-plugins.md "returns to the last app page the user was on before Settings. If they arrived by link, it goes to the app home."
```

#### ai-agent-user-setting.open-settings.r.routes-and-ways-in · Settings opens on Plugins for a legal admin and on Notifications for everyone else
**When** a person opens Settings from the account menu, **the system shall** open it on Plugins for a legal admin and on Notifications for anyone else; **when** a link to a Settings route is opened, **the system shall** open that page (#settings/notifications, #settings/plugins, #settings/plugins/<id> or #settings/apps), Notifications in place of a Plugins route for anyone who is not a legal admin, and leave the Connections group out of their menu.

```rule
id: ai-agent-user-setting.open-settings.r.routes-and-ways-in
ears: event
uses: [ai-agent-user-setting.f.user-id]
cases: [who-may, direct-link]
states: []
level: main
status: decided
decision: dec.2026-12-02.settings-is-a-full-page-menu
questions: []
examples: [ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Account menu (user at the foot of the rail) › Settings → opens Settings on Plugins."
  - pm:request-2026-12-02-settings-plugins.md "Non-admins never see Plugins: the Connections group is left out of their Settings menu, the account menu's Settings item opens Notifications for them, and a direct link to a Plugins route opens Notifications instead."
  - pm:request-2026-12-02-settings-plugins.md "#settings/notifications"
  - pm:request-2026-12-02-settings-plugins.md "#settings/apps"
```

Open Get App & Extension inside a setup opens Get App & Extension, as legal-intake-settings.connect-slack
says. The old /settings address and the modal's opening on General are gone with the modal.

## 3. Examples

```example
id: ai-agent-user-setting.open-settings.x.lena-and-arjun-open-settings
rules: [ai-agent-user-setting.open-settings.r.settings-takes-the-rails-place, ai-agent-user-setting.open-settings.r.the-menu, ai-agent-user-setting.open-settings.r.search-settings, ai-agent-user-setting.open-settings.r.back-to-app, ai-agent-user-setting.open-settings.r.routes-and-ways-in]
case: who-may
states: []
given:
  - Lena is a legal admin; Arjun is a lawyer; Slack and Gmail are Live and Slack 2 is Disconnected
  - Lena is on a request page
when: Lena opens Settings from the account menu, types plug in Search settings, clears it, and presses ‹ Back to app; Arjun opens #settings/plugins from a link
then:
  - Lena's Settings opens on Plugins with the rail hidden; Plugins shows 2 at its right
  - plug leaves only Plugins, under Connections; xyz shows No settings match; clearing shows every item, General, Connectors and Skills included
  - Back to app returns Lena to the request page, with the rail back
  - read back: Arjun sees Notifications, and his menu has no Connections group
proof: none
```

## 4. Ripple
None: opening Settings changes no link.

## 5. People part way through
None: opening Settings holds nobody part way.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| ai-agent-user-setting.open-settings.k.same-time | same-time | ai-agent-user-setting.open-settings.r.the-menu |
| ai-agent-user-setting.open-settings.k.copy | copy | n/a: nothing is copied |
| ai-agent-user-setting.open-settings.k.outside | outside | n/a: it hands nothing to anyone outside the app; what it shows is on the screen |
| ai-agent-user-setting.open-settings.k.who-may | who-may | ai-agent-user-setting.open-settings.r.routes-and-ways-in |
| ai-agent-user-setting.open-settings.k.server-check | server-check | n/a: it writes nothing; each page checks its own actions |
| ai-agent-user-setting.open-settings.k.time | time | n/a: nothing waits on a clock |
| ai-agent-user-setting.open-settings.k.empty-input | empty-input | ai-agent-user-setting.open-settings.r.search-settings |
| ai-agent-user-setting.open-settings.k.deleted-link | deleted-link | n/a: it names no record |
| ai-agent-user-setting.open-settings.k.read-cap | read-cap | n/a: it reads the person's role and the live plugin count |
| ai-agent-user-setting.open-settings.k.outside-value | outside-value | n/a: it sends no value outside the app |
| ai-agent-user-setting.open-settings.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing outside |
| ai-agent-user-setting.open-settings.k.part-done | part-done | n/a: it writes nothing |
| ai-agent-user-setting.open-settings.k.scope | scope | n/a: the search filters the whole menu by item names only (ai-agent-user-setting.open-settings.r.search-settings), with no other filter or sort, and reads no page |
| ai-agent-user-setting.open-settings.k.input-while-busy | input-while-busy | n/a: opening Settings writes nothing; a second press opens the same page |
| ai-agent-user-setting.open-settings.k.call-fails | call-fails | n/a: a page that fails to load says so on that page |
| ai-agent-user-setting.open-settings.k.where-items-show | where-items-show | ai-agent-user-setting.open-settings.r.the-menu |
| ai-agent-user-setting.open-settings.k.filter-cleared | filter-cleared | ai-agent-user-setting.open-settings.r.search-settings |
| ai-agent-user-setting.open-settings.k.direct-link | direct-link | ai-agent-user-setting.open-settings.r.routes-and-ways-in |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings: ‹ Back to app; Search settings; No settings match; Notifications; Connections; Plugins; Apps; Get App & Extension.

## 8. Open questions
None: the doc and her answers settle this action.

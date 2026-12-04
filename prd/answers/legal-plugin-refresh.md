---
id: book.answer-legal-plugin-refresh
kind: generated
title: What happens when someone does this: Refresh a live plugin's connection
status: generated
---

# What happens when: Refresh a live plugin's connection

Action `legal-plugin.refresh`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/refresh.md](../part-9-settings/legal-plugin/refresh.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Refresh connection; Refreshing… while it works" on Settings (ours: not built yet. In the header of a live Slack, Teams, Gmail or Outlook plugin).
- **Where the code starts it:** `screen.settings.plugin-page-refresh`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Refresh connection re-checks a live plugin's tokens with the
provider and renews them. A rejected token turns the plugin Disconnected.

(from [part-9-settings/legal-plugin/refresh.md](../part-9-settings/legal-plugin/refresh.md))

## 2. Rules it follows

#### legal-plugin.refresh.r.re-checks-and-renews · Refresh connection re-checks the tokens and renews them, changing nothing else
**When** a legal admin presses Refresh connection on a live Slack, Teams, Gmail or Outlook plugin, **the system shall** re-check its stored tokens with the provider and renew them, changing no setting or URL, show Refreshing… with a spinner in place of the header's buttons, then the toast {Plugin name} connection refreshed, or Microsoft account and Azure Bot refreshed for Teams.
- Status: decided.
- Example legal-plugin.refresh.x.lena-refreshes-teams: Given Teams and Gmail are live; Gmail's mailbox password was changed outside the app. When Lena presses Refresh connection on Teams, then on Gmail. Then Teams shows Refreshing… then the toast Microsoft account and Azure Bot refreshed; Gmail turns Disconnected and its header shows Re-authorize; read back: Teams's reach switches and endpoint are as before.

#### legal-plugin.refresh.r.a-rejected-token-disconnects · A token the provider rejects turns the plugin Disconnected
**If** the provider rejects the tokens on a refresh, **then the system shall** turn the plugin Disconnected and show the legal admin Re-authorize.
- Status: decided.
- Example legal-plugin.refresh.x.lena-refreshes-teams: Given Teams and Gmail are live; Gmail's mailbox password was changed outside the app. When Lena presses Refresh connection on Teams, then on Gmail. Then Teams shows Refreshing… then the toast Microsoft account and Azure Bot refreshed; Gmail turns Disconnected and its header shows Re-authorize; read back: Teams's reach switches and endpoint are as before.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-plugin.refresh.r.a-rejected-token-disconnects](../part-9-settings/legal-plugin/refresh.md) · A token the provider rejects turns the plugin Disconnected (decided).
- **changed-while-open**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **copy**: n/a, a plugin is never copied.
- **deleted-link**: n/a, a plugin is never deleted.
- **empty-input**: n/a, it takes no typed input.
- **input-while-busy**: [legal-plugin.refresh.r.re-checks-and-renews](../part-9-settings/legal-plugin/refresh.md) · Refresh connection re-checks the tokens and renews them, changing nothing else (decided).
- **outside**: n/a, it hands nothing to anyone outside the app; what it shows is on the screen.
- **outside-must-not-hold**: n/a, it sends nothing to people outside the app.
- **outside-value**: n/a, it sends no value outside the app.
- **part-done**: n/a, it is one write.
- **read-cap**: n/a, it reads one plugin.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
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

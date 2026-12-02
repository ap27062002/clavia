---
id: book.answer-legal-plugin-edit-details
kind: generated
title: What happens when someone does this: Change a plugin's display name and description, and reconnect it
status: generated
---

# What happens when: Change a plugin's display name and description, and reconnect it

Action `legal-plugin.edit-details`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/edit-details.md](../part-9-settings/legal-plugin/edit-details.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Description" on Settings (ours: not built yet. Under Details on screen.settings.plugin-page); "Display name" on Settings (ours: not built yet. Under Details on screen.settings.plugin-page); "Reconnect, primary; Connecting… while it works" on Settings (ours: not built yet. In the header of a live Slack, Teams, Gmail or Outlook plugin after an edit; the doc's (not Teams) was overturned on 2026-12-02).
- **Where the code starts it:** `screen.settings.plugin-page-display-name`, `screen.settings.plugin-page-description`, `screen.settings.plugin-page-reconnect`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). On a plugin's page a legal admin edits its Display name and
Description in place. On a live plugin other than Teams the header then offers Reconnect, which
saves and re-checks the connection, as Nishtha Sharma chose on 2026-12-02
(dec.2026-12-02.reconnect-saves-and-re-checks).

(from [part-9-settings/legal-plugin/edit-details.md](../part-9-settings/legal-plugin/edit-details.md))

## 2. Rules it follows

#### legal-plugin.edit-details.r.name-and-description-inline · Display name and Description are edited in place, and an empty box keeps the last value
**When** a legal admin edits Display name or Description on a plugin's page, **the system shall** save it, update the page's header as they type, and keep the last value when the box is left empty.
- Status: decided.
- Example legal-plugin.edit-details.x.lena-renames-gmail: Given Gmail is live on legal@lumen.com; Microsoft Teams 2 is a live Teams plugin. When Lena renames Gmail to Legal inbox, empties Description and leaves the box, then presses Reconnect and signs in as legal@lumen.com. Then the header reads Legal inbox as she types, and Description keeps its last words; Reconnect replaces Refresh connection and Disconnect; after the sign-in the toast Now listening to legal@lumen.com shows; Lena then renames Microsoft Teams, presses Reconnect, and the toast Microsoft Teams 2 is reconnected shows after both its connections are re-checked; read back: Plugins lists Legal inbox, Live.

#### legal-plugin.edit-details.r.reconnect-after-an-edit · After an edit, a live plugin offers Reconnect, which saves and re-checks the connection
**When** a legal admin edits Display name or Description of a live Slack, Teams, Gmail or Outlook plugin, **the system shall** put Reconnect, primary, in place of the header's actions; and **when** Reconnect is pressed, **the system shall** save the new name and description and re-check the connection as Refresh does, for Teams both the Microsoft account and the Azure Bot, showing Connecting… with a spinner, then the toast {Plugin name} is reconnected, or, for Gmail and Outlook, open the sign-in prefilled with the current mailbox and, once it succeeds, show Now listening to {Mailbox}.
- Status: decided.
- Example legal-plugin.edit-details.x.lena-renames-gmail: Given Gmail is live on legal@lumen.com; Microsoft Teams 2 is a live Teams plugin. When Lena renames Gmail to Legal inbox, empties Description and leaves the box, then presses Reconnect and signs in as legal@lumen.com. Then the header reads Legal inbox as she types, and Description keeps its last words; Reconnect replaces Refresh connection and Disconnect; after the sign-in the toast Now listening to legal@lumen.com shows; Lena then renames Microsoft Teams, presses Reconnect, and the toast Microsoft Teams 2 is reconnected shows after both its connections are re-checked; read back: Plugins lists Legal inbox, Live.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-plugin.edit-details.r.reconnect-after-an-edit](../part-9-settings/legal-plugin/edit-details.md) · After an edit, a live plugin offers Reconnect, which saves and re-checks the connection (decided).
- **changed-while-open**: [legal-plugin.edit-details.r.name-and-description-inline](../part-9-settings/legal-plugin/edit-details.md) · Display name and Description are edited in place, and an empty box keeps the last value (decided).
- **copy**: n/a, a plugin is never copied.
- **deleted-link**: n/a, a plugin is never deleted.
- **empty-input**: [legal-plugin.edit-details.r.name-and-description-inline](../part-9-settings/legal-plugin/edit-details.md) · Display name and Description are edited in place, and an empty box keeps the last value (decided).
- **input-while-busy**: n/a, one press; a second press while it runs starts nothing new.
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

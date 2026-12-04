---
id: book.answer-legal-plugin-add
kind: generated
title: What happens when someone does this: Start a new plugin from the directory of plugins
status: generated
---

# What happens when: Start a new plugin from the directory of plugins

Action `legal-plugin.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/add.md](../part-9-settings/legal-plugin/add.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "+, on each row of the directory" on Settings (ours: not built yet. On screen.settings.plugin-directory).
- **Where the code starts it:** `screen.settings.plugin-directory-add`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). + New plugin on Plugins opens the directory; + on a row starts a
fresh plugin of that kind and opens its setup. It is stored only when setup finishes, by the setup of
its kind (legal-intake-settings.connect-slack, legal-intake-settings.connect-teams,
legal-intake-settings.connect-gmail-mailbox, legal-intake-settings.connect-outlook-mailbox,
legal-plugin.set-up-word). Several of one kind are allowed, as Nishtha Sharma chose on 2026-12-02
(dec.2026-12-02.several-plugins-of-one-kind).

(from [part-9-settings/legal-plugin/add.md](../part-9-settings/legal-plugin/add.md))

## 2. Rules it follows

#### legal-plugin.add.r.the-directory · New plugin opens the directory of five kinds
**When** a legal admin presses + New plugin, **the system shall** open the dialog Directory of plugins, Browse the places Clavia can work, with five rows, Slack, Microsoft Teams, Microsoft Word, Gmail and Outlook, each with its logo, name, one-line description and a + button, and close it on its X or a click outside.
- Status: decided.
- Example legal-plugin.add.x.lena-adds-slack-2: Given Slack is a live plugin; Lena, a legal admin, has the Slack app installed on Get App & Extension. When Lena presses + New plugin, then + on Slack; she closes the setup at step 3 and opens Plugins. Then the toast Slack 2 added shows, and Set up Slack 2 opens on step 2, as the Slack app is installed; after she closes it the list still shows only Slack; read back: she reopens the setup in the same session and step 2 is still ticked with its summary.

#### legal-plugin.add.r.a-fresh-one-with-the-next-number · + starts a fresh plugin named with the next free number, and opens its setup
**When** a legal admin presses + on a row of the directory, **the system shall** start a new plugin of that kind, named after the next free number (Slack, then Slack 2, Slack 3), show the toast {Plugin name} added, and open its setup, and never open a plugin that exists.
- Status: decided.
- Example legal-plugin.add.x.lena-adds-slack-2: Given Slack is a live plugin; Lena, a legal admin, has the Slack app installed on Get App & Extension. When Lena presses + New plugin, then + on Slack; she closes the setup at step 3 and opens Plugins. Then the toast Slack 2 added shows, and Set up Slack 2 opens on step 2, as the Slack app is installed; after she closes it the list still shows only Slack; read back: she reopens the setup in the same session and step 2 is still ticked with its summary.

#### legal-plugin.add.r.nothing-until-setup-finishes · A new plugin has no row until its setup finishes
**While** a new plugin's setup has not finished, **the system shall** keep it out of the list and store nothing for it, keep the steps done if the legal admin closes the setup and opens it again in the same session, and leave no row when it is closed part way.
- Status: decided.
- Example legal-plugin.add.x.lena-adds-slack-2: Given Slack is a live plugin; Lena, a legal admin, has the Slack app installed on Get App & Extension. When Lena presses + New plugin, then + on Slack; she closes the setup at step 3 and opens Plugins. Then the toast Slack 2 added shows, and Set up Slack 2 opens on step 2, as the Slack app is installed; after she closes it the list still shows only Slack; read back: she reopens the setup in the same session and step 2 is still ticked with its summary.

#### legal-plugin.add.r.how-the-steps-behave · Every setup is numbered steps, done ones ticked with a summary, moving forward only by each step's own button
**When** a setup is open, **the system shall** number its steps, show a done step with a tick and a one-line summary of what was chosen, show only the current step's actions, grey out the later steps, move forward only through each step's own button with no Back, and open on step 2 when the Clavia app the first step downloads is already installed for the legal admin.
- Status: decided.
- Example legal-plugin.add.x.lena-adds-slack-2: Given Slack is a live plugin; Lena, a legal admin, has the Slack app installed on Get App & Extension. When Lena presses + New plugin, then + on Slack; she closes the setup at step 3 and opens Plugins. Then the toast Slack 2 added shows, and Set up Slack 2 opens on step 2, as the Slack app is installed; after she closes it the list still shows only Slack; read back: she reopens the setup in the same session and step 2 is still ticked with its summary.

#### legal-plugin.add.r.dialogs-and-toasts · Dialogs close on ×, Cancel or the backdrop, and one toast shows at a time
**When** any Settings dialog or toast shows, **the system shall** close a dialog on its ×, Cancel or a click on the backdrop, put focus in its first text field when it opens, hide a secret field until its eye button is pressed, give every URL shown a copy button, and show one toast at a time at the bottom, a new one replacing the old, a plain one for about 3 seconds and one with an action (Continue setup) for about 6 seconds.
- Status: decided.
- Example legal-plugin.add.x.lena-adds-slack-2: Given Slack is a live plugin; Lena, a legal admin, has the Slack app installed on Get App & Extension. When Lena presses + New plugin, then + on Slack; she closes the setup at step 3 and opens Plugins. Then the toast Slack 2 added shows, and Set up Slack 2 opens on step 2, as the Slack app is installed; after she closes it the list still shows only Slack; read back: she reopens the setup in the same session and step 2 is still ticked with its summary.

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
- **empty-input**: n/a, it takes no typed input.
- **input-while-busy**: n/a, one press; a second press while it runs starts nothing new.
- **outside**: n/a, it hands nothing to anyone outside the app; what it shows is on the screen.
- **outside-must-not-hold**: n/a, it sends nothing to people outside the app.
- **outside-value**: n/a, it sends no value outside the app.
- **part-done**: [legal-plugin.add.r.nothing-until-setup-finishes](../part-9-settings/legal-plugin/add.md) · A new plugin has no row until its setup finishes (decided).
- **read-cap**: n/a, it reads one plugin.
- **same-time**: [legal-plugin.add.r.a-fresh-one-with-the-next-number](../part-9-settings/legal-plugin/add.md) · + starts a fresh plugin named with the next free number, and opens its setup (decided).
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

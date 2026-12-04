---
id: book.answer-ai-agent-user-setting-install-app
kind: generated
title: What happens when someone does this: Install or remove a Clavia app from Get App & Extension
status: generated
---

# What happens when: Install or remove a Clavia app from Get App & Extension

Action `ai-agent-user-setting.install-app`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/ai-agent-user-setting/install-app.md](../part-9-settings/ai-agent-user-setting/install-app.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Install" on Settings (ours: not built yet. On an app of screen.settings.get-app the person has not installed); "Installed with a tick, and Remove" on Settings (ours: not built yet. On an app of screen.settings.get-app the person has installed).
- **Where the code starts it:** `screen.settings.get-app-install`, `screen.settings.get-app-remove`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Get App & Extension lists Clavia's apps, the Slack app, the Teams
app and the Word add-in, for every signed-in person. Install gives the person the app's file, which
they upload to Slack or Teams, or the Word add-in's manifest, and marks it installed for them; Remove
takes the mark off. Nishtha Sharma chose this over the Word card's Download alone on 2026-12-02
(dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin).

(from [part-9-settings/ai-agent-user-setting/install-app.md](../part-9-settings/ai-agent-user-setting/install-app.md))

## 2. Rules it follows

#### ai-agent-user-setting.install-app.r.three-apps · Get App & Extension lists the Slack app, the Teams app and the Word add-in, each with its install state
**When** a person opens Get App & Extension, **the system shall** list the Slack app, the Teams app and the Word add-in, each with its description, and show Install on one they have not installed, or Installed with a tick and a Remove link on one they have, to every signed-in person, a legal admin or not.
- Status: decided.
- Example ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app: Given Arjun is a lawyer; Lena is a legal admin in a Slack setup at step 1. When Arjun opens Get App & Extension and presses Install on the Slack app, then Remove; Lena presses Open Get App & Extension and Install on the Slack app, then Continue setup. Then Arjun gets Clavia's Slack app file, the toast Slack app installed, and Installed with a tick; Remove brings back Install and the toast Slack app removed; Lena's setup closes first; her toast reads Slack app installed with Continue setup, which reopens it on step 2; read back: Lena's next Slack setup opens on step 2.

#### ai-agent-user-setting.install-app.r.install-gives-the-file · Install gives the person Clavia's app file and marks it installed for them
**When** a person presses Install, **the system shall** give them Clavia's app file for that app, to upload to Slack or Teams, or the Word add-in's manifest as office-add-in.download-file makes it, mark that app installed for them, and show the toast {App name} installed.
- Status: decided.
- Example ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app: Given Arjun is a lawyer; Lena is a legal admin in a Slack setup at step 1. When Arjun opens Get App & Extension and presses Install on the Slack app, then Remove; Lena presses Open Get App & Extension and Install on the Slack app, then Continue setup. Then Arjun gets Clavia's Slack app file, the toast Slack app installed, and Installed with a tick; Remove brings back Install and the toast Slack app removed; Lena's setup closes first; her toast reads Slack app installed with Continue setup, which reopens it on step 2; read back: Lena's next Slack setup opens on step 2.

#### ai-agent-user-setting.install-app.r.remove · Remove marks the app not installed for the person
**When** a person presses Remove, **the system shall** mark that app not installed for them and show the toast {App name} removed, and change nothing in Slack, Teams or Word; two presses, or two open pages, end with the mark of the press that lands last.
- Status: decided.
- Example ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app: Given Arjun is a lawyer; Lena is a legal admin in a Slack setup at step 1. When Arjun opens Get App & Extension and presses Install on the Slack app, then Remove; Lena presses Open Get App & Extension and Install on the Slack app, then Continue setup. Then Arjun gets Clavia's Slack app file, the toast Slack app installed, and Installed with a tick; Remove brings back Install and the toast Slack app removed; Lena's setup closes first; her toast reads Slack app installed with Continue setup, which reopens it on step 2; read back: Lena's next Slack setup opens on step 2.

#### ai-agent-user-setting.install-app.r.from-a-setup-flow · Coming from a setup, installing the matching app offers Continue setup
**When** a legal admin comes to Get App & Extension from a setup's Open Get App & Extension, **the system shall** close the setup first, and **when** they install the matching app, add Continue setup to the toast, which reopens that setup on the step after the download; and **the system shall** let a setup skip its download step whenever the matching app is installed for the person.
- Status: decided.
- Example ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app: Given Arjun is a lawyer; Lena is a legal admin in a Slack setup at step 1. When Arjun opens Get App & Extension and presses Install on the Slack app, then Remove; Lena presses Open Get App & Extension and Install on the Slack app, then Continue setup. Then Arjun gets Clavia's Slack app file, the toast Slack app installed, and Installed with a tick; Remove brings back Install and the toast Slack app removed; Lena's setup closes first; her toast reads Slack app installed with Continue setup, which reopens it on step 2; read back: Lena's next Slack setup opens on step 2.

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
- **changed-while-open**: [ai-agent-user-setting.install-app.r.remove](../part-9-settings/ai-agent-user-setting/install-app.md) · Remove marks the app not installed for the person (decided).
- **copy**: n/a, nothing is copied.
- **deleted-link**: n/a, it names no record.
- **empty-input**: [ai-agent-user-setting.install-app.r.remove](../part-9-settings/ai-agent-user-setting/install-app.md) · Remove marks the app not installed for the person (decided).
- **input-while-busy**: [ai-agent-user-setting.install-app.r.install-gives-the-file](../part-9-settings/ai-agent-user-setting/install-app.md) · Install gives the person Clavia's app file and marks it installed for them (decided).
- **outside**: [ai-agent-user-setting.install-app.r.three-apps](../part-9-settings/ai-agent-user-setting/install-app.md) · Get App & Extension lists the Slack app, the Teams app and the Word add-in, each with its install state (decided).
- **outside-must-not-hold**: [ai-agent-user-setting.install-app.r.install-gives-the-file](../part-9-settings/ai-agent-user-setting/install-app.md) · Install gives the person Clavia's app file and marks it installed for them (decided).
- **outside-value**: [ai-agent-user-setting.install-app.r.install-gives-the-file](../part-9-settings/ai-agent-user-setting/install-app.md) · Install gives the person Clavia's app file and marks it installed for them (decided).
- **part-done**: [ai-agent-user-setting.install-app.r.from-a-setup-flow](../part-9-settings/ai-agent-user-setting/install-app.md) · Coming from a setup, installing the matching app offers Continue setup (decided).
- **read-cap**: n/a, it reads the person's role and the live plugin count.
- **same-time**: [ai-agent-user-setting.install-app.r.remove](../part-9-settings/ai-agent-user-setting/install-app.md) · Remove marks the app not installed for the person (decided).
- **server-check**: n/a, a person marks only their own apps.
- **time**: n/a, nothing waits on a clock.
- **who-may**: [ai-agent-user-setting.install-app.r.three-apps](../part-9-settings/ai-agent-user-setting/install-app.md) · Get App & Extension lists the Slack app, the Teams app and the Word add-in, each with its install state (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.ai-agent-user-setting-the-slack-and-teams-app-files](../part-9-settings/ai-agent-user-setting/install-app.md) (two-way door, open): Install on the Slack app and the Teams app gives the person Clavia's app file to upload to Slack or Teams, as Word gets its manifest. Which file is it for each, and is it made for this tenant? If no answer: Slack: the app manifest the person pastes into Slack's Create from manifest, made in the browser for this tenant's request URLs; Teams: the app package, a .zip with manifest.json and two icons, made for this tenant's bot.

See also: [the ai-agent-user-setting page](../part-9-settings/ai-agent-user-setting/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

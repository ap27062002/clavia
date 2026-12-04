---
id: ai-agent-user-setting.install-app
kind: action
thing: ai-agent-user-setting
verb: update
title: Install or remove a Clavia app from Get App & Extension
feature: feat.settings-app.scope.get-the-app
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.get-app-install, screen.settings.get-app-remove]
started_by: []
touches: []
writes_fields: [ai-agent-user-setting.f.installed-apps]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Install or remove a Clavia app from Get App & Extension

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/ai-agent-user-setting-install-app.md](../../answers/ai-agent-user-setting-install-app.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Get App & Extension lists Clavia's apps, the Slack app, the Teams
app and the Word add-in, for every signed-in person. Install gives the person the app's file, which
they upload to Slack or Teams, or the Word add-in's manifest, and marks it installed for them; Remove
takes the mark off. Nishtha Sharma chose this over the Word card's Download alone on 2026-12-02
(dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin).

## 2. Rules

#### ai-agent-user-setting.install-app.r.three-apps · Get App & Extension lists the Slack app, the Teams app and the Word add-in, each with its install state
**When** a person opens Get App & Extension, **the system shall** list the Slack app, the Teams app and the Word add-in, each with its description, and show Install on one they have not installed, or Installed with a tick and a Remove link on one they have, to every signed-in person, a legal admin or not.

```rule
id: ai-agent-user-setting.install-app.r.three-apps
ears: event
uses: [ai-agent-user-setting.f.installed-apps, ai-agent-user-setting.f.id, ai-agent-user-setting.f.user-id]
cases: [outside]
states: []
level: main
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: []
examples: [ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app]
sources:
  - pm:request-2026-12-02-settings-plugins.md "This page lists the Clavia apps a user can install, each with an install state."
  - pm:request-2026-12-02-settings-plugins.md "Installed:"
  - pm:request-2026-12-02-settings-plugins.md "keep word add-in for both non admin and admin"
  - pm:request-2026-12-02-settings-plugins.md "Install and remove for themselves"
```

The descriptions are the doc's: Put Clavia in your workspace, so the business can ask legal in a
channel or a direct message and get the answer in the same thread.; The same as the Slack app, in a
Teams channel or a chat with Clavia.; and Review and redline in Word itself — every change, what it
is against and why, beside the document you are already in.

#### ai-agent-user-setting.install-app.r.install-gives-the-file · Install gives the person Clavia's app file and marks it installed for them
**When** a person presses Install, **the system shall** give them Clavia's app file for that app, to upload to Slack or Teams, or the Word add-in's manifest as office-add-in.download-file makes it, mark that app installed for them, and show the toast {App name} installed.

```rule
id: ai-agent-user-setting.install-app.r.install-gives-the-file
ears: event
uses: [ai-agent-user-setting.f.installed-apps, ai-agent-user-setting.f.id, ai-agent-user-setting.f.user-id]
cases: [outside-value, outside-must-not-hold]
states: []
level: main
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: []
examples: [ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app]
sources:
  - pm:request-2026-12-02-settings-plugins.md "it install our app which they need to upload on slack and teams"
  - pm:request-2026-12-02-settings-plugins.md "Not installed: Install button. Clicking it marks the app installed and shows a toast confirming the install."
```

Which file the Slack app and the Teams app are, and what they hold, is
q.ai-agent-user-setting-the-slack-and-teams-app-files, for engineering. Installed means only that the
person took the file here; the app reads no install from Slack or Teams.

#### ai-agent-user-setting.install-app.r.remove · Remove marks the app not installed for the person
**When** a person presses Remove, **the system shall** mark that app not installed for them and show the toast {App name} removed, and change nothing in Slack, Teams or Word; two presses, or two open pages, end with the mark of the press that lands last.

```rule
id: ai-agent-user-setting.install-app.r.remove
ears: event
uses: [ai-agent-user-setting.f.installed-apps]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: []
examples: [ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Remove marks it not installed and shows a toast confirming the removal."
  - pm:request-2026-12-02-settings-plugins.md "For that admin; Remove works (Recommended)"
```

A Word plugin cannot be disconnected, so for the legal admin who finished Word setup the add-in
stays installed (pm:request-2026-12-02-settings-plugins.md "Disconnecting the Word plugin is not possible, so the Word add-in stays installed once Word setup finishes.").
Remove still works for them, and only the mark changes, as she chose
(dec.2026-12-02.settings-pending-answers).

#### ai-agent-user-setting.install-app.r.from-a-setup-flow · Coming from a setup, installing the matching app offers Continue setup
**When** a legal admin comes to Get App & Extension from a setup's Open Get App & Extension, **the system shall** close the setup first, and **when** they install the matching app, add Continue setup to the toast, which reopens that setup on the step after the download; and **the system shall** let a setup skip its download step whenever the matching app is installed for the person.

```rule
id: ai-agent-user-setting.install-app.r.from-a-setup-flow
ears: event
uses: [ai-agent-user-setting.f.installed-apps]
cases: [part-done]
states: []
level: edge
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: []
examples: [ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Coming from a setup flow's Open Get App & Extension: the setup dialog closes first. Installing the matching app adds Continue setup to the toast, which reopens that setup on the step after download."
  - pm:request-2026-12-02-settings-plugins.md "Install state is what setup checks to skip the download step (Slack, Teams, Word)."
```

## 3. Examples

```example
id: ai-agent-user-setting.install-app.x.arjun-installs-the-slack-app
rules: [ai-agent-user-setting.install-app.r.three-apps, ai-agent-user-setting.install-app.r.install-gives-the-file, ai-agent-user-setting.install-app.r.remove, ai-agent-user-setting.install-app.r.from-a-setup-flow]
case: outside-value
states: []
given:
  - Arjun is a lawyer; Lena is a legal admin in a Slack setup at step 1
when: Arjun opens Get App & Extension and presses Install on the Slack app, then Remove; Lena presses Open Get App & Extension and Install on the Slack app, then Continue setup
then:
  - Arjun gets Clavia's Slack app file, the toast Slack app installed, and Installed with a tick; Remove brings back Install and the toast Slack app removed
  - Lena's setup closes first; her toast reads Slack app installed with Continue setup, which reopens it on step 2
  - read back: Lena's next Slack setup opens on step 2
proof: none
```

## 4. Ripple
None: the install mark is the person's own.

## 5. People part way through
None: a setup that sent the person here waits as it was, and Continue setup reopens it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| ai-agent-user-setting.install-app.k.same-time | same-time | ai-agent-user-setting.install-app.r.remove |
| ai-agent-user-setting.install-app.k.changed-while-open | changed-while-open | ai-agent-user-setting.install-app.r.remove |
| ai-agent-user-setting.install-app.k.input-while-busy | input-while-busy | ai-agent-user-setting.install-app.r.install-gives-the-file |
| ai-agent-user-setting.install-app.k.copy | copy | n/a: nothing is copied |
| ai-agent-user-setting.install-app.k.outside | outside | ai-agent-user-setting.install-app.r.three-apps |
| ai-agent-user-setting.install-app.k.who-may | who-may | ai-agent-user-setting.install-app.r.three-apps |
| ai-agent-user-setting.install-app.k.server-check | server-check | n/a: a person marks only their own apps |
| ai-agent-user-setting.install-app.k.time | time | n/a: nothing waits on a clock |
| ai-agent-user-setting.install-app.k.empty-input | empty-input | ai-agent-user-setting.install-app.r.remove |
| ai-agent-user-setting.install-app.k.deleted-link | deleted-link | n/a: it names no record |
| ai-agent-user-setting.install-app.k.read-cap | read-cap | n/a: it reads the person's role and the live plugin count |
| ai-agent-user-setting.install-app.k.outside-value | outside-value | ai-agent-user-setting.install-app.r.install-gives-the-file |
| ai-agent-user-setting.install-app.k.outside-must-not-hold | outside-must-not-hold | ai-agent-user-setting.install-app.r.install-gives-the-file |
| ai-agent-user-setting.install-app.k.part-done | part-done | ai-agent-user-setting.install-app.r.from-a-setup-flow |
| ai-agent-user-setting.install-app.k.call-fails | call-fails | n/a: a page that fails to load says so on that page |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.get-app: Get App & Extension; Slack app; Teams app; Word add-in; Install; Installed; Remove — screen.settings.toast: {App name} installed; {App name} removed; Continue setup.

## 8. Open questions
```question
id: q.ai-agent-user-setting-the-slack-and-teams-app-files
blocks: [ai-agent-user-setting.install-app.r.install-gives-the-file]
ask: Install on the Slack app and the Teams app gives the person Clavia's app file to upload to Slack or Teams, as Word gets its manifest. Which file is it for each, and is it made for this tenant?
options: [Slack: the app manifest the person pastes into Slack's Create from manifest, made in the browser for this tenant's request URLs; Teams: the app package, a .zip with manifest.json and two icons, made for this tenant's bot | one fixed file each, the same for every tenant | a link to each store page instead of a file]
recommended: Slack: the app manifest the person pastes into Slack's Create from manifest, made in the browser for this tenant's request URLs; Teams: the app package, a .zip with manifest.json and two icons, made for this tenant's bot
default_if_no_answer: Slack: the app manifest the person pastes into Slack's Create from manifest, made in the browser for this tenant's request URLs; Teams: the app package, a .zip with manifest.json and two icons, made for this tenant's bot
door: two-way
level: main
who: engineering
status: open
answer: none
```

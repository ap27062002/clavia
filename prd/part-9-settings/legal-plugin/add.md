---
id: legal-plugin.add
kind: action
thing: legal-plugin
verb: domain
title: Start a new plugin from the directory of plugins
feature: feat.intake-channels.scope.plugin-directory
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-directory-add]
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

# Start a new plugin from the directory of plugins

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-add.md](../../answers/legal-plugin-add.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). + New plugin on Plugins opens the directory; + on a row starts a
fresh plugin of that kind and opens its setup. It is stored only when setup finishes, by the setup of
its kind (legal-intake-settings.connect-slack, legal-intake-settings.connect-teams,
legal-intake-settings.connect-gmail-mailbox, legal-intake-settings.connect-outlook-mailbox,
legal-plugin.set-up-word). Several of one kind are allowed, as Nishtha Sharma chose on 2026-12-02
(dec.2026-12-02.several-plugins-of-one-kind).

## 2. Rules

#### legal-plugin.add.r.the-directory · New plugin opens the directory of five kinds
**When** a legal admin presses + New plugin, **the system shall** open the dialog Directory of plugins, Browse the places Clavia can work, with five rows, Slack, Microsoft Teams, Microsoft Word, Gmail and Outlook, each with its logo, name, one-line description and a + button, and close it on its X or a click outside.

```rule
id: legal-plugin.add.r.the-directory
ears: event
uses: [legal-plugin.f.kind, legal-plugin.f.description]
cases: [scope]
states: []
level: main
status: decided
decision: dec.2026-12-02.several-plugins-of-one-kind
questions: []
examples: [legal-plugin.add.x.lena-adds-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Directory of plugins"
  - pm:request-2026-12-02-settings-plugins.md "Five rows, each with logo, name, one-line description and a + button:"
  - pm:request-2026-12-02-settings-plugins.md "The X or clicking outside closes the directory."
```

The one-line descriptions are the doc's: Let your team send requests to Clavia from Slack.; Let your
team send requests to Clavia from Teams.; Review and redline in Word itself, beside the document.;
Clavia picks up intake requests sent to your team inbox in Gmail.; and the same for Outlook.

#### legal-plugin.add.r.a-fresh-one-with-the-next-number · + starts a fresh plugin named with the next free number, and opens its setup
**When** a legal admin presses + on a row of the directory, **the system shall** start a new plugin of that kind, named after the next free number (Slack, then Slack 2, Slack 3), show the toast {Plugin name} added, and open its setup, and never open a plugin that exists.

```rule
id: legal-plugin.add.r.a-fresh-one-with-the-next-number
ears: event
uses: [legal-plugin.f.name, legal-plugin.f.kind]
cases: [same-time]
states: []
level: main
status: decided
decision: dec.2026-12-02.several-plugins-of-one-kind
questions: []
examples: [legal-plugin.add.x.lena-adds-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "creates a new instance named after the next free number"
  - pm:request-2026-12-02-settings-plugins.md "New plugin is the only way to create a plugin; it always starts a fresh instance and never opens an existing one."
  - pm:request-2026-12-02-settings-plugins.md "a legal admin can add a second Word plugin"
  - pm:request-2026-12-02-settings-plugins.md "Yes, several instances (Recommended)"
```

#### legal-plugin.add.r.nothing-until-setup-finishes · A new plugin has no row until its setup finishes
**While** a new plugin's setup has not finished, **the system shall** keep it out of the list and store nothing for it, keep the steps done if the legal admin closes the setup and opens it again in the same session, and leave no row when it is closed part way.

```rule
id: legal-plugin.add.r.nothing-until-setup-finishes
ears: state
uses: [legal-plugin.f.status]
cases: [part-done]
states: []
level: edge
status: decided
decision: dec.2026-12-02.several-plugins-of-one-kind
questions: []
examples: [legal-plugin.add.x.lena-adds-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "The new instance is Disconnected and does not appear in the list until setup finishes. Closing setup part-way leaves no row behind."
  - pm:request-2026-12-02-settings-plugins.md "Closing a setup dialog keeps progress; the plugin stays unfinished and out of the list."
```

#### legal-plugin.add.r.how-the-steps-behave · Every setup is numbered steps, done ones ticked with a summary, moving forward only by each step's own button
**When** a setup is open, **the system shall** number its steps, show a done step with a tick and a one-line summary of what was chosen, show only the current step's actions, grey out the later steps, move forward only through each step's own button with no Back, and open on step 2 when the Clavia app the first step downloads is already installed for the legal admin.

```rule
id: legal-plugin.add.r.how-the-steps-behave
ears: event
uses: [legal-plugin.f.kind]
cases: [scope]
states: []
level: edge
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-plugin.add.x.lena-adds-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Steps are numbered. Done steps show a tick and a one-line summary of what was chosen; the current step shows its actions; later steps are greyed."
  - pm:request-2026-12-02-settings-plugins.md "Each step moves forward only through its own button. There is no Back between steps; closing the dialog keeps progress for this session."
  - pm:request-2026-12-02-settings-plugins.md "If the Clavia app is already installed, setup opens on step 2."
```

#### legal-plugin.add.r.dialogs-and-toasts · Dialogs close on ×, Cancel or the backdrop, and one toast shows at a time
**When** any Settings dialog or toast shows, **the system shall** close a dialog on its ×, Cancel or a click on the backdrop, put focus in its first text field when it opens, hide a secret field until its eye button is pressed, give every URL shown a copy button, and show one toast at a time at the bottom, a new one replacing the old, a plain one for about 3 seconds and one with an action (Continue setup) for about 6 seconds.

```rule
id: legal-plugin.add.r.dialogs-and-toasts
ears: event
uses: [legal-plugin.f.name]
cases: [scope]
states: []
level: edge
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-plugin.add.x.lena-adds-slack-2]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Close on ×, Cancel, or a click on the backdrop."
  - pm:request-2026-12-02-settings-plugins.md "The first text field in a dialog gets focus when it opens."
  - pm:request-2026-12-02-settings-plugins.md "Secret fields are hidden by default, with an eye button to show them."
  - pm:request-2026-12-02-settings-plugins.md "Every URL shown has a copy button."
  - pm:request-2026-12-02-settings-plugins.md "One toast at a time, at the bottom; a new one replaces the old."
  - pm:request-2026-12-02-settings-plugins.md "Plain toasts last about 3 seconds; a toast with an action (Continue setup) lasts about 6 seconds."
```

A toast's words are the doc's, with {Plugin name} the display name and its number (Slack 2),
{Mailbox} the intake mailbox and {App name} Slack app, Teams app or Word add-in. Each action page
names the toasts it shows.

## 3. Examples

```example
id: legal-plugin.add.x.lena-adds-slack-2
rules: [legal-plugin.add.r.the-directory, legal-plugin.add.r.a-fresh-one-with-the-next-number, legal-plugin.add.r.nothing-until-setup-finishes, legal-plugin.add.r.how-the-steps-behave, legal-plugin.add.r.dialogs-and-toasts]
case: outside
states: []
given:
  - Slack is a live plugin; Lena, a legal admin, has the Slack app installed on Get App & Extension
when: Lena presses + New plugin, then + on Slack; she closes the setup at step 3 and opens Plugins
then:
  - the toast Slack 2 added shows, and Set up Slack 2 opens on step 2, as the Slack app is installed
  - after she closes it the list still shows only Slack
  - read back: she reopens the setup in the same session and step 2 is still ticked with its summary
proof: none
```

## 4. Ripple
None: nothing is stored until setup finishes.

## 5. People part way through
None: nobody is part way through anything when a plugin is started; a setup closed part way leaves nothing.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.add.k.same-time | same-time | legal-plugin.add.r.a-fresh-one-with-the-next-number |
| legal-plugin.add.k.input-while-busy | input-while-busy | n/a: one press; a second press while it runs starts nothing new |
| legal-plugin.add.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.add.k.outside | outside | n/a: it hands nothing to anyone outside the app; what it shows is on the screen |
| legal-plugin.add.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.add.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.add.k.time | time | n/a: nothing here waits on a clock |
| legal-plugin.add.k.empty-input | empty-input | n/a: it takes no typed input |
| legal-plugin.add.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.add.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-plugin.add.k.outside-value | outside-value | n/a: it sends no value outside the app |
| legal-plugin.add.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing to people outside the app |
| legal-plugin.add.k.part-done | part-done | legal-plugin.add.r.nothing-until-setup-finishes |
| legal-plugin.add.k.call-fails | call-fails | n/a: it calls no provider |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-directory: Directory of plugins; Browse the places Clavia can work; Slack; Microsoft Teams; Microsoft Word; Gmail; Outlook — screen.settings.toast: {Plugin name} added.

## 8. Open questions
None: the doc and her answers settle this action.

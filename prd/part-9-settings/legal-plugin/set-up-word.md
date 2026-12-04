---
id: legal-plugin.set-up-word
kind: action
thing: legal-plugin
verb: create
title: Set up the Word add-in as a plugin
feature: feat.intake-channels.scope.plugin-setup
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-setup-word-finish]
started_by: []
touches: []
writes_fields: [legal-plugin.f.status, legal-plugin.f.created-by]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Set up the Word add-in as a plugin

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-plugin-set-up-word.md](../../answers/legal-plugin-set-up-word.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Word has no connection: a Microsoft 365 admin publishes the
Clavia add-in to the organisation, and a legal admin records it as a plugin in three steps. The
add-in also stays on Get App & Extension for everyone, as Nishtha Sharma wrote on 2026-12-02
(pm:request-2026-12-02-settings-plugins.md "keep word add-in for both non admin and admin").

## 2. Rules

#### legal-plugin.set-up-word.r.three-steps · Word setup is three steps, and Finish makes it Live
**When** a legal admin sets up a Microsoft Word plugin, **the system shall** show the steps Download the Clavia add-in (Get the manifest from Settings › Get App & Extension, with Open Get App & Extension and I've got the manifest, skipped when the Word add-in is installed for them), Publish it to your organisation (with Read the admin guide ↗ and It's published), and Open it in Word; and **when** Finish is pressed, **the system shall** mark the Word add-in installed for the legal admin who finished, set the plugin Live, and show the toast Clavia is live in {Plugin name}.

```rule
id: legal-plugin.set-up-word.r.three-steps
ears: event
uses: [legal-plugin.f.status, legal-plugin.f.kind]
cases: [empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: []
examples: [legal-plugin.set-up-word.x.lena-sets-up-word]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Word has no connection: a Microsoft 365 admin publishes the Clavia add-in to the organisation, so setup is three steps and the plugin is never disconnected."
  - pm:request-2026-12-02-settings-plugins.md "Download the Clavia add-in"
  - pm:request-2026-12-02-settings-plugins.md "Publish it to your organisation"
  - pm:request-2026-12-02-settings-plugins.md "Finish marks the Word add-in installed and the plugin Live. A toast confirms Word is live."
  - pm:request-2026-12-02-settings-plugins.md "keep word add-in for both non admin and admin"
  - pm:request-2026-12-02-settings-plugins.md "For that admin; Remove works (Recommended)"
```

#### legal-plugin.set-up-word.r.never-disconnected · A Word plugin is never disconnected, and its page offers Open in Word
**While** a plugin is Microsoft Word, **the system shall** offer no Disconnect, Re-authorize or Refresh connection, show Open in Word ↗ in its page's header, opening Word on the web in a new tab, and leave it off Notifications.

```rule
id: legal-plugin.set-up-word.r.never-disconnected
ears: state
uses: [legal-plugin.f.kind]
cases: [scope]
states: [legal-plugin.s.live]
level: edge
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: []
examples: [legal-plugin.set-up-word.x.lena-sets-up-word]
sources:
  - pm:request-2026-12-02-settings-plugins.md "No Disconnect, Re-authorize or Refresh connection anywhere for Word."
  - pm:request-2026-12-02-settings-plugins.md "The plugin page header shows Open in Word ↗, which opens Word on the web (office.com/launch/word) in a new tab."
  - pm:request-2026-12-02-settings-plugins.md "Word does not appear on the Notifications page."
```

## 3. Examples

```example
id: legal-plugin.set-up-word.x.lena-sets-up-word
rules: [legal-plugin.set-up-word.r.three-steps, legal-plugin.set-up-word.r.never-disconnected]
case: outside
states: []
given:
  - Lena, a legal admin, has not installed the Word add-in on Get App & Extension
when: Lena adds Microsoft Word, presses Open Get App & Extension and Install on the Word add-in, then Continue setup, It's published and Finish
then:
  - setup reopens on step 2 after Continue setup
  - the toast Clavia is live in Microsoft Word shows, and Plugins lists Microsoft Word, Live, kind Document
  - read back: the page shows Open in Word ↗ and no Disconnect, and Word is not a row on Notifications
proof: none
```

## 4. Ripple
None: it stores no link.

## 5. People part way through
None: nobody is part way through anything when Word is set up.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-plugin.set-up-word.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-up-word.k.input-while-busy | input-while-busy | n/a: one press; a second press while it runs starts nothing new |
| legal-plugin.set-up-word.k.copy | copy | n/a: a plugin is never copied |
| legal-plugin.set-up-word.k.outside | outside | n/a: it hands nothing to anyone outside the app; what it shows is on the screen |
| legal-plugin.set-up-word.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-up-word.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-plugin.set-up-word.k.time | time | n/a: nothing here waits on a clock |
| legal-plugin.set-up-word.k.empty-input | empty-input | legal-plugin.set-up-word.r.three-steps |
| legal-plugin.set-up-word.k.deleted-link | deleted-link | n/a: a plugin is never deleted |
| legal-plugin.set-up-word.k.read-cap | read-cap | n/a: it reads one plugin |
| legal-plugin.set-up-word.k.outside-value | outside-value | n/a: it sends no value outside the app |
| legal-plugin.set-up-word.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing to people outside the app |
| legal-plugin.set-up-word.k.part-done | part-done | n/a: it is one write |
| legal-plugin.set-up-word.k.call-fails | call-fails | n/a: it calls no provider |
| legal-plugin.set-up-word.k.scope | scope | legal-plugin.set-up-word.r.never-disconnected |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-setup: Download the Clavia add-in; Open Get App & Extension; I've got the manifest; Publish it to your organisation; Read the admin guide ↗; It's published; Open it in Word; Finish — screen.settings.plugin-page: Open in Word ↗ — screen.settings.toast: Clavia is live in {Plugin name}.

## 8. Open questions
None: the doc and her answers settle this action.

---
id: book.answer-legal-plugin-set-up-word
kind: generated
title: What happens when someone does this: Set up the Word add-in as a plugin
status: generated
---

# What happens when: Set up the Word add-in as a plugin

Action `legal-plugin.set-up-word`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-plugin/set-up-word.md](../part-9-settings/legal-plugin/set-up-word.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Finish, at Open it in Word" on Settings (ours: not built yet. The last step of a Word setup).
- **Where the code starts it:** `screen.settings.plugin-setup-word-finish`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Word has no connection: a Microsoft 365 admin publishes the
Clavia add-in to the organisation, and a legal admin records it as a plugin in three steps. The
add-in also stays on Get App & Extension for everyone, as Nishtha Sharma wrote on 2026-12-02
(pm:request-2026-12-02-settings-plugins.md "keep word add-in for both non admin and admin").

(from [part-9-settings/legal-plugin/set-up-word.md](../part-9-settings/legal-plugin/set-up-word.md))

## 2. Rules it follows

#### legal-plugin.set-up-word.r.three-steps · Word setup is three steps, and Finish makes it Live
**When** a legal admin sets up a Microsoft Word plugin, **the system shall** show the steps Download the Clavia add-in (Get the manifest from Settings › Get App & Extension, with Open Get App & Extension and I've got the manifest, skipped when the Word add-in is installed for them), Publish it to your organisation (with Read the admin guide ↗ and It's published), and Open it in Word; and **when** Finish is pressed, **the system shall** mark the Word add-in installed for the legal admin who finished, set the plugin Live, and show the toast Clavia is live in {Plugin name}.
- Status: decided.
- Example legal-plugin.set-up-word.x.lena-sets-up-word: Given Lena, a legal admin, has not installed the Word add-in on Get App & Extension. When Lena adds Microsoft Word, presses Open Get App & Extension and Install on the Word add-in, then Continue setup, It's published and Finish. Then setup reopens on step 2 after Continue setup; the toast Clavia is live in Microsoft Word shows, and Plugins lists Microsoft Word, Live, kind Document; read back: the page shows Open in Word ↗ and no Disconnect, and Word is not a row on Notifications.

#### legal-plugin.set-up-word.r.never-disconnected · A Word plugin is never disconnected, and its page offers Open in Word
**While** a plugin is Microsoft Word, **the system shall** offer no Disconnect, Re-authorize or Refresh connection, show Open in Word ↗ in its page's header, opening Word on the web in a new tab, and leave it off Notifications.
- Status: decided.
- Example legal-plugin.set-up-word.x.lena-sets-up-word: Given Lena, a legal admin, has not installed the Word add-in on Get App & Extension. When Lena adds Microsoft Word, presses Open Get App & Extension and Install on the Word add-in, then Continue setup, It's published and Finish. Then setup reopens on step 2 after Continue setup; the toast Clavia is live in Microsoft Word shows, and Plugins lists Microsoft Word, Live, kind Document; read back: the page shows Open in Word ↗ and no Disconnect, and Word is not a row on Notifications.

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
- **empty-input**: [legal-plugin.set-up-word.r.three-steps](../part-9-settings/legal-plugin/set-up-word.md) · Word setup is three steps, and Finish makes it Live (decided).
- **input-while-busy**: n/a, one press; a second press while it runs starts nothing new.
- **outside**: n/a, it hands nothing to anyone outside the app; what it shows is on the screen.
- **outside-must-not-hold**: n/a, it sends nothing to people outside the app.
- **outside-value**: n/a, it sends no value outside the app.
- **part-done**: n/a, it is one write.
- **read-cap**: n/a, it reads one plugin.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **scope**: [legal-plugin.set-up-word.r.never-disconnected](../part-9-settings/legal-plugin/set-up-word.md) · A Word plugin is never disconnected, and its page offers Open in Word (decided).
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

---
id: book.answer-office-add-in-download-file
kind: generated
title: What happens when someone does this: Download the Word add-in file
status: generated
---

# What happens when: Download the Word add-in file

Action `office-add-in.download-file`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/office-add-in/download-file.md](../part-9-settings/office-add-in/download-file.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Download, on the Add-In card" on Settings (Get App & Extension, the only card since Atlas LB-629. It saves clavia-word-add-in.xml, the Word add-in's Office manifest made for this app's own address; on a page that is not https it is turned off (screen.settings.get-app-add-in-not-https). Until 2026-11-16 it read Install and did nothing. Since 2026-12-02 it reads Install, and Get App & Extension also lists the Slack app and the Teams app (screen.settings.get-app-install; dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin)).
- **Where the code starts it:** `screen.settings.get-app-add-in`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since 2026-12-02 the button reads Install and marks the add-in installed for the person, as Nishtha
Sharma chose (dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin); the code still shows
Download. The file it saves is unchanged.

Download, on the Add-In card of Settings › Get App & Extension, saves the Word add-in's Office
manifest to the person's computer as `clavia-word-add-in.xml`. The file is made in the browser for
the address of the app it was pressed in, the domain plus the base path when the app is
path-hosted, so Word's pane opens that same app's `/word` pages. The person then installs the
add-in in Word with the file. Nothing is read from or written to the backend.

Office loads add-ins over https only. On a page that is not https, such as a developer's own
machine, the button is off and a line under it says the file can only be made from the deployed
app; nothing is saved.

(from [part-9-settings/office-add-in/download-file.md](../part-9-settings/office-add-in/download-file.md))

## 2. Rules it follows

#### office-add-in.download-file.r.anyone-signed-in-downloads · Anyone signed in may take the add-in file, by Install since 2026-12-02
**When** anyone signed in, a legal admin or not, opens Settings › Get App & Extension, **the system shall** show Install on the Word add-in card, which saves the add-in file as Download did and marks it installed for them (ai-agent-user-setting.install-app); the file holds nothing that needs a server's check.
- Status: decided; answered: q.office-add-in-who-may-download.
- Example office-add-in.download-file.x.ana-downloads-on-qa: Given Ana, a lawyer, is signed in to Clavia at https://qa.unifyapps.com/c/app-7d0745e1e831. When Ana opens Settings › Get App & Extension and presses Download on the Add-In card. Then her browser saves one file, clavia-word-add-in.xml; read back: the file's pane address is https://qa.unifyapps.com/c/app-7d0745e1e831/word, and its domain list names https://qa.unifyapps.com.

#### office-add-in.download-file.r.the-file-points-at-this-app · Download saves clavia-word-add-in.xml, made for the app it was pressed in
**When** someone presses Download on a page served over https, **the system shall** save one file named `clavia-word-add-in.xml` holding the add-in's Office manifest whose pane address is the page's origin, then the app's base path with no trailing slash, then `/word`, and whose domain list names that origin.
- Status: decided; answered: q.office-add-in-who-may-download.
- Example office-add-in.download-file.x.ana-downloads-on-qa: Given Ana, a lawyer, is signed in to Clavia at https://qa.unifyapps.com/c/app-7d0745e1e831. When Ana opens Settings › Get App & Extension and presses Download on the Add-In card. Then her browser saves one file, clavia-word-add-in.xml; read back: the file's pane address is https://qa.unifyapps.com/c/app-7d0745e1e831/word, and its domain list names https://qa.unifyapps.com.
- Example office-add-in.download-file.x.at-its-own-domain: Given Clavia is served at the root of its own domain, https://legal.example.com. When Ben presses Download on the Add-In card. Then the saved file's pane address is https://legal.example.com/word, with no base path.

#### office-add-in.download-file.r.not-https-makes-no-file · Off https the button is off and says why
**If** the page is not served over https, **then the system shall** show Download turned off, with "The add-in file can only be made from the deployed app." under it, and save no file.
- Status: decided.
- Example office-add-in.download-file.x.on-a-developers-machine: Given a developer runs Clavia at http://localhost:5173. When they open Settings › Get App & Extension. Then Download is turned off, and under it reads The add-in file can only be made from the deployed app.; pressing it saves nothing.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [office-add-in.history.none](../part-9-settings/office-add-in/00-about.md): none: the download writes no history, audit, log or activity row anywhere; it calls no backend. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **bad-input**: [office-add-in.download-file.r.not-https-makes-no-file](../part-9-settings/office-add-in/download-file.md) · Off https the button is off and says why (decided).
- **call-fails**: n/a, no call is made, so none can fail.
- **changed-while-open**: n/a, the file is made from the page's own address at the press, which cannot change while the page is open.
- **copy**: n/a, no control copies the file.
- **deleted-link**: n/a, the file names no record, so nothing it names can be deleted.
- **empty-input**: n/a, the download takes no input; the address is the page's own.
- **outside**: n/a, nothing is sent to any server or person; the file goes only to the presser's own computer.
- **same-time**: n/a, each press makes its own file in that person's browser; two people pressing at once share nothing.
- **server-check**: n/a, no server is called; the file holds only public addresses and the add-in's Id, which anyone may read.
- **time**: n/a, the file is made at once; nothing runs on a clock.
- **who-may**: [office-add-in.download-file.r.anyone-signed-in-downloads](../part-9-settings/office-add-in/download-file.md) · Anyone signed in may take the add-in file, by Install since 2026-12-02 (decided; answered: q.office-add-in-who-may-download).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.office-add-in-who-may-download](../part-9-settings/feature-settings-app.md) (one-way door, answered): What does the button on the Add-In card of Get App & Extension do, and who may press it? Today it reads Install and does nothing. q.settings-app-who-may-change-each-tab asks who may see and change the tab as a whole; this asks only about this button. If no answer: wait.

See also: [the office-add-in page](../part-9-settings/office-add-in/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

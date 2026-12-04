---
id: office-add-in.download-file
kind: action
thing: office-add-in
verb: domain
title: Download the Word add-in file
feature: feat.settings-app.scope.get-the-app
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.settings.get-app-add-in]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Download the Word add-in file

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/office-add-in-download-file.md](../../answers/office-add-in-download-file.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### office-add-in.download-file.r.anyone-signed-in-downloads · Anyone signed in may take the add-in file, by Install since 2026-12-02
**When** anyone signed in, a legal admin or not, opens Settings › Get App & Extension, **the system shall** show Install on the Word add-in card, which saves the add-in file as Download did and marks it installed for them (ai-agent-user-setting.install-app); the file holds nothing that needs a server's check.

```rule
id: office-add-in.download-file.r.anyone-signed-in-downloads
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: [q.office-add-in-who-may-download]
examples: [office-add-in.download-file.x.ana-downloads-on-qa]
proofs: [proof.office-add-in-a-lawyer-downloads-the-file-for-the-app-she-is-in]
sources:
  - pm:answers.md "anyone signed in may download the add-in file from the Add-In card"
  - pm:answers.md "Who may press it is his own pick"
  - fe:clavia/settings/addInDownload.ts "download: 'Download',"
  - pm:request-2026-12-02-settings-plugins.md "keep word add-in for both non admin and admin"
```

#### office-add-in.download-file.r.the-file-points-at-this-app · Download saves clavia-word-add-in.xml, made for the app it was pressed in
**When** someone presses Download on a page served over https, **the system shall** save one file named `clavia-word-add-in.xml` holding the add-in's Office manifest whose pane address is the page's origin, then the app's base path with no trailing slash, then `/word`, and whose domain list names that origin.

```rule
id: office-add-in.download-file.r.the-file-points-at-this-app
ears: event
uses: [office-add-in.f.pane-url, office-add-in.f.app-domains, office-add-in.f.id, office-add-in.f.version]
cases: []
states: []
status: decided
decision: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
questions: [q.office-add-in-who-may-download]
examples: [office-add-in.download-file.x.ana-downloads-on-qa, office-add-in.download-file.x.at-its-own-domain]
proofs: [proof.office-add-in-a-lawyer-downloads-the-file-for-the-app-she-is-in]
sources:
  - pm:request-2026-11-16-addin-download.md "when I hit the download button, an XML file pointing to the extension should get called"
  - fe:clavia/settings/addInDownload.ts "export const ADD_IN_FILE_NAME = 'clavia-word-add-in.xml'"
```

#### office-add-in.download-file.r.not-https-makes-no-file · Off https the button is off and says why
**If** the page is not served over https, **then the system shall** show Download turned off, with "The add-in file can only be made from the deployed app." under it, and save no file.

```rule
id: office-add-in.download-file.r.not-https-makes-no-file
ears: unwanted
uses: [office-add-in.f.pane-url]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-11-16.the-add-in-file-is-made-only-over-https
questions: []
examples: [office-add-in.download-file.x.on-a-developers-machine]
proofs: [proof.office-add-in-off-https-the-button-is-off-and-says-why]
sources:
  - fe:clavia/settings/addInDownload.ts "notHttps: 'The add-in file can only be made from the deployed app.',"
  - fe:word/wordManifest.js "if (url.protocol !== 'https:') return { ok: false, reason: NOT_HTTPS }"
```

## 3. Examples

```example
id: office-add-in.download-file.x.ana-downloads-on-qa
rules: [office-add-in.download-file.r.anyone-signed-in-downloads, office-add-in.download-file.r.the-file-points-at-this-app]
case: happy
states: []
given:
  - Ana, a lawyer, is signed in to Clavia at https://qa.unifyapps.com/c/app-7d0745e1e831
when: Ana opens Settings › Get App & Extension and presses Download on the Add-In card
then:
  - her browser saves one file, clavia-word-add-in.xml
  - read back: the file's pane address is https://qa.unifyapps.com/c/app-7d0745e1e831/word, and its domain list names https://qa.unifyapps.com
proof: proof.office-add-in-a-lawyer-downloads-the-file-for-the-app-she-is-in
```

```example
id: office-add-in.download-file.x.at-its-own-domain
rules: [office-add-in.download-file.r.the-file-points-at-this-app]
case: happy
states: []
given:
  - Clavia is served at the root of its own domain, https://legal.example.com
when: Ben presses Download on the Add-In card
then:
  - the saved file's pane address is https://legal.example.com/word, with no base path
proof: none
```

```example
id: office-add-in.download-file.x.on-a-developers-machine
rules: [office-add-in.download-file.r.not-https-makes-no-file]
case: bad-input
states: []
given:
  - a developer runs Clavia at http://localhost:5173
when: they open Settings › Get App & Extension
then:
  - Download is turned off, and under it reads The add-in file can only be made from the deployed app.
  - pressing it saves nothing
proof: proof.office-add-in-off-https-the-button-is-off-and-says-why
```

## 4. Ripple
None: the download touches no link. It reads and writes no record.

## 5. People part way through
None: the download holds nobody part way through anything. A person who installed the add-in from
an older file keeps it; a newer file has the same add-in Id, so installing it replaces the old one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| office-add-in.download-file.k.same-time | same-time | n/a: each press makes its own file in that person's browser; two people pressing at once share nothing |
| office-add-in.download-file.k.copy | copy | n/a: no control copies the file |
| office-add-in.download-file.k.outside | outside | n/a: nothing is sent to any server or person; the file goes only to the presser's own computer |
| office-add-in.download-file.k.who-may | who-may | office-add-in.download-file.r.anyone-signed-in-downloads |
| office-add-in.download-file.k.time | time | n/a: the file is made at once; nothing runs on a clock |
| office-add-in.download-file.k.changed-while-open | changed-while-open | n/a: the file is made from the page's own address at the press, which cannot change while the page is open |
| office-add-in.download-file.k.empty-input | empty-input | n/a: the download takes no input; the address is the page's own |
| office-add-in.download-file.k.deleted-link | deleted-link | n/a: the file names no record, so nothing it names can be deleted |
| office-add-in.download-file.k.server-check | server-check | n/a: no server is called; the file holds only public addresses and the add-in's Id, which anyone may read |
| office-add-in.download-file.k.call-fails | call-fails | n/a: no call is made, so none can fail |
| office-add-in.download-file.k.bad-input | bad-input | office-add-in.download-file.r.not-https-makes-no-file |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| office-add-in.download-file.t.download | screen.settings.get-app-add-in | Download | saves clavia-word-add-in.xml, the add-in's manifest for this app | office-add-in.download-file.r.the-file-points-at-this-app | yes |
| office-add-in.download-file.t.not-https | screen.settings.get-app-add-in-not-https | The add-in file can only be made from the deployed app. | off https the button is off and no file is saved | office-add-in.download-file.r.not-https-makes-no-file | yes |

## 8. Open questions
None on this page: q.office-add-in-who-may-download is answered. The tab as a whole waits on
q.settings-app-who-may-change-each-tab.

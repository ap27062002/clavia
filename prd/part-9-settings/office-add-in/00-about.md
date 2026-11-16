---
id: office-add-in
kind: thing
title: The Word add-in file (its Office manifest)
part: part-9-settings
features: [feat.settings-app]
stored_as: "n/a: nothing stores it; the file is made in the browser each time Download is pressed, and by app/scripts/word-manifest.mjs for a developer"
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# The Word add-in file (its Office manifest)

## 1. What it is
The file a person gives Word to install Clavia's Word add-in: an Office manifest, in XML, that
names the add-in, says it runs in Word only, and points Word's side pane at the app's own `/word`
pages (prd-work/word-addin/scope.md). Office installs an add-in from this file, and loads its pages
over https only.

**Nothing stores it.** It is made from one template, `app/src/word/wordManifest.js`, for one
address: the domain the app is served at, plus its base path when it is path-hosted
(fe:word/wordManifest.js "export function buildWordManifest(appUrl) {"). Settings › Get App &
Extension makes it for the app's own address when Download is pressed
(office-add-in.download-file), and `app/scripts/word-manifest.mjs` prints the same file for any
address a developer names. The two share the one template, so they cannot drift apart.

**It names the same add-in for every deployment.** Its Id stays the same, so installing a newer
file replaces the add-in already installed instead of adding a second; it is not the old no-code
add-in's Id, so the two can sit side by side. Opening a Clavia document in Word opens the pane by
itself through the manifest's `TaskpaneId` (legal-document.edit-in-place).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| office-add-in.f.id | add-in Id | `<Id>` in the file | text | yes | no | n/a: the add-in's own Office id, not a thing of this book | the same for every deployment, 3f6c2d8e-5b1a-4c7e-9d2f-8a4b6e1c0d97 | fe:word/wordManifest.js "export const ADDIN_ID = '3f6c2d8e-5b1a-4c7e-9d2f-8a4b6e1c0d97'" |
| office-add-in.f.version | version | `<Version>` in the file | text | yes | no | n/a: a version number | 1.0.1.0 since Atlas LB-535 | fe:word/wordManifest.js "export const VERSION = '1.0.1.0'" |
| office-add-in.f.pane-url | pane address | `<SourceLocation>` and the `LegalBrain.PaneUrl` resource in the file | text | yes | no | n/a: an address, not an id | the app's address with any trailing slash taken off, then `/word`: `https://legal.example.com/word`, or `https://qa.unifyapps.com/c/app-7d0745e1e831/word` for a path-hosted app | fe:word/wordManifest.js "const paneUrl = `${base}/word`" |
| office-add-in.f.app-domains | domains the pane may open | `<AppDomains>` in the file | list | yes | no | n/a: addresses, not ids | the app's own origin (its sign-in dialog opens the app's /login page), the assets host and Office's own host | fe:word/wordManifest.js "<AppDomain>${escape(url.origin)}</AppDomain>" |

## 3. States
None: the file has no status. It is made whole each time and is not kept.

## 4. Part-way states
None: nobody moves through the file over time, and nothing about it runs on a clock.

## 5. Part-way things that reach it
None: this thing has no part-way state, so nothing reaches one through it.

## 6. Links it stores
None: the file holds addresses and the add-in's own Office id, and none of them is a thing of this book.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Download the Word add-in file](../../answers/office-add-in-download-file.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| office-add-in.c.made-over-https | the address can make the file | the address the file is made for starts with `https://`; Office loads add-ins over https only | fe:word/wordManifest.js "if (url.protocol !== 'https:') return { ok: false, reason: NOT_HTTPS }" |

## 9. Always-true rules

#### office-add-in.r.one-template · The Settings download and the developer's script make the same file
**The system shall** make the add-in file from one template only, so that Download on Settings › Get App & Extension and `app/scripts/word-manifest.mjs` give the same bytes for the same address.

```rule
id: office-add-in.r.one-template
ears: ubiquitous
uses: [office-add-in.f.id, office-add-in.f.version, office-add-in.f.pane-url, office-add-in.f.app-domains]
cases: []
states: []
status: today
decision: none
questions: []
examples: [office-add-in.x.script-and-download-agree]
proofs: [proof.office-add-in-the-script-and-the-download-agree]
sources:
  - fe:word/wordManifest.js "The Office manifest of the Word add-in, the one copy."
```

```example
id: office-add-in.x.script-and-download-agree
rules: [office-add-in.r.one-template]
case: happy
states: []
given:
  - Clavia is served at https://qa.unifyapps.com/c/app-7d0745e1e831
when: Ana presses Download on the Add-In card there, and a developer runs `node scripts/word-manifest.mjs https://qa.unifyapps.com/c/app-7d0745e1e831`
then:
  - the two files are the same, byte for byte
proof: proof.office-add-in-the-script-and-the-download-agree
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: nothing creates a stored add-in file; it is made whole each time Download is pressed (office-add-in.download-file) | fe:clavia/settings/addInDownload.ts "export function downloadAddInFile(" |
| update | n/a: the file is never changed; a new one is made each time | fe:word/wordManifest.js "export function buildWordManifest(appUrl) {" |
| delete | n/a: the app keeps no file to delete; the downloaded copy is the person's, on their own computer | fe:clavia/settings/addInDownload.ts "a.download = ADD_IN_FILE_NAME" |
| archive | n/a: there is no stored file to archive | fe:word/wordManifest.js "export function buildWordManifest(appUrl) {" |
| restore | n/a: there is no stored file, so nothing is archived or restored | fe:word/wordManifest.js "export function buildWordManifest(appUrl) {" |
| move | n/a: the file belongs to no parent and is kept nowhere | fe:word/wordManifest.js "export function buildWordManifest(appUrl) {" |
| copy | n/a: no control copies the file; each Download makes a new one | fe:clavia/settings/addInDownload.ts "export function downloadAddInFile(" |
| merge | n/a: there is only ever one file per press, and nothing to merge it with | fe:clavia/settings/addInDownload.ts "export function downloadAddInFile(" |
| domain | office-add-in.download-file | fe:clavia/settings/addInDownload.ts "export function downloadAddInFile(" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| office-add-in.history.none | office-add-in.download-file | none: the download writes no history, audit, log or activity row anywhere; it calls no backend | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | fe:clavia/settings/addInDownload.ts "Nothing is read from or written to the backend" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| office-add-in.keep.not-kept | The app keeps no add-in file. Each Download makes a new one in the browser and hands it to the person's computer; it holds only public addresses and the add-in's own Id, nothing personal, so there is nothing to erase | n/a: no duty in goals-duties-cost.md names the add-in file | fe:clavia/settings/addInDownload.ts "Nothing is read from or written to the backend" |

## 13. Conflicts
None: the script and the Settings download build the file from the same template, and the request
names no other file.

## 14. Open questions
None on this page. The file itself raises no question; the tab's actors are asked on feat.settings-app.

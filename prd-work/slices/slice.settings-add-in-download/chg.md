---
id: chg.2026-11-16.settings-add-in-download
kind: change
title: The Add-In card's Download saves the Word add-in file
slice: slice.settings-add-in-download
status: open
---

# The Add-In card's Download saves the Word add-in file

## 1. Why
Harshal Kotti asked on 2026-11-16 (prd-work/pm/request-2026-11-16-addin-download.md) that the Install
button on the Add-In card become Download, getting the XML file pointing to the add-in. The browser now
makes the Word add-in's Office manifest for the app's own address (origin plus base path) from
`src/word/wordManifest.js`, the template moved out of `scripts/word-manifest.mjs`, which now imports it,
and saves it as `clavia-word-add-in.xml`. Off https the button is off and a line says why. No backend.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| office-add-in | added | part-9-settings/office-add-in/00-about.md | target text kept from chg.2026-11-16.add-in-download-book; nothing stores it; why: request |
| office-add-in.download-file | added | part-9-settings/office-add-in/download-file.md | the code must follow it; why: missing-action:office-add-in.download-file, d.01 |
| screen.settings.get-app-add-in | changed | screens/part-9-settings.md | the code must follow it; why: d.01 |
| screen.settings.get-app-add-in-not-https | added | screens/part-9-settings.md | the code must follow it; why: missing-screen-control:screen.settings.get-app-add-in-not-https, d.02 |
| feat.settings-app.scope.get-the-app | changed | part-9-settings/feature-settings-app.md | target text kept; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.settings-add-in-download
why: the Add-In card's Install did nothing; Download now saves the Word add-in's file for this app
decisions: [dec.2026-11-16.the-add-in-card-downloads-the-add-in-file, dec.2026-11-16.the-add-in-file-is-made-only-over-https]
added: [office-add-in, office-add-in.download-file, screen.settings.get-app-add-in-not-https]
changed: [feat.settings-app.scope.get-the-app, screen.settings.get-app-add-in]
removed: []
```

The rows keep the text chg.2026-11-16.add-in-download-book gave them; the code follows it.

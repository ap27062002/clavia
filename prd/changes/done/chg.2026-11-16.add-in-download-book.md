---
id: chg.2026-11-16.add-in-download-book
kind: change
title: The Add-In card's Download saves the Word add-in file (the book)
status: done
---

# The Add-In card's Download saves the Word add-in file (the book)

## 1. Why
Harshal Kotti, on the PM team, asked on 2026-11-16 that the Install button on the Add-In card of Settings › Get App & Extension become a Download button that gets the XML file pointing to the add-in (pm:request-2026-11-16-addin-download.md). It answers q.office-add-in-who-may-download (anyone signed in may press Download). The file is the Word add-in's Office manifest, now a thing of the book, office-add-in, with one action, office-add-in.download-file. What the page does off https was decided by the agent as a two-way door (dec.2026-11-16.the-add-in-file-is-made-only-over-https). The shared q.settings-app-who-may-change-each-tab stays open for the tab as a whole. The build is slice.settings-add-in-download.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| office-add-in | added | part-9-settings/office-add-in/00-about.md | the add-in file, which nothing stores; why: request |
| office-add-in.download-file | added | part-9-settings/office-add-in/download-file.md | Download saves clavia-word-add-in.xml for this app; why: request, q.office-add-in-who-may-download |
| feat.settings-app.scope.get-the-app | changed | part-9-settings/feature-settings-app.md | the card's Download and who may press it; why: request |
| feat.settings-app.step.download-the-add-in | added | part-9-settings/feature-settings-app.md | the user step; why: request |
| screen.settings.get-app-add-in | changed | screens/part-9-settings.md | Install becomes Download and starts office-add-in.download-file; why: request |
| screen.settings.get-app-add-in-not-https | added | screens/part-9-settings.md | the line under the button off https; why: dec.2026-11-16.the-add-in-file-is-made-only-over-https |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.add-in-download-book
why: Harshal Kotti asked on 2026-11-16 that the Add-In card's Install become Download, getting the add-in's XML file
decisions: [dec.2026-11-16.the-add-in-card-downloads-the-add-in-file, dec.2026-11-16.the-add-in-file-is-made-only-over-https]
added: [office-add-in, office-add-in.download-file, feat.settings-app.step.download-the-add-in, screen.settings.get-app-add-in-not-https]
changed: [feat.settings-app.scope.get-the-app, screen.settings.get-app-add-in]
removed: []
```

The rows are written in the book as this change gave them.

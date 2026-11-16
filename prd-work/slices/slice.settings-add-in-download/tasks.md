---
id: tasks.settings-add-in-download
kind: tasks
slice: slice.settings-add-in-download
change: chg.2026-11-16.settings-add-in-download
planned_by: lb-addin-download-builder
status: done
---

# Tasks: slice.settings-add-in-download

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.settings-app | the action's feature: feat.settings-app.scope.get-the-app |
| rows to cover | 8 | cases.md section 7 |
| proofs | 3 | prd/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page (browser only) |
| data moves | 0 | nothing is stored |

## 2. Build items
| task | what | side | rows | proofs | order |
|---|---|---|---|---|---|
| T1 | Move the manifest template to src/word/wordManifest.js (+ .d.ts); scripts/word-manifest.mjs imports it and prints the same bytes | UI | office-add-in.r.one-template, c.05, c.08 | proof.office-add-in-the-script-and-the-download-agree | 1 |
| T2 | addInDownload.ts: the app's address (origin + appBase()), save clavia-word-add-in.xml through a Blob and a temporary link; refuse off https | UI | office-add-in.download-file.r.the-file-points-at-this-app, c.02, c.03, c.04 | proof.office-add-in-a-lawyer-downloads-the-file-for-the-app-she-is-in | 2 |
| T3 | GetAppTab: the button reads Download and calls it; off https it is off and the line shows under it | UI | screen.settings.get-app-add-in, screen.settings.get-app-add-in-not-https, office-add-in.download-file.r.anyone-signed-in-downloads, office-add-in.download-file.r.not-https-makes-no-file | proof.office-add-in-off-https-the-button-is-off-and-says-why | 3 |
| T4 | Unit tests: builder (escaping, base path, https refusal, script parity) and the download (file name, address, nothing saved off https) | UI | all of the above | n/a: unit tests beside the proofs | 4 |

All four are done in this slice's PR. No backend entity is made or changed.

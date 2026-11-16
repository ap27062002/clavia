---
slice: slice.settings-add-in-download
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-settings-add-in-download
made_at: 2026-11-16T16:10:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-16.add-in-download-book
---

# Today: the Add-In card's button reads Install and does nothing

The tab was read on origin/main 354a49ad (LB-903 merged), before this PR.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:office-add-in.download-file | missing-action | office-add-in.download-file | the button reads Install and has no click handler |
| missing-screen-control:screen.settings.get-app-add-in-not-https | missing-screen-control | screen.settings.get-app-add-in-not-https | the same button on every page, nothing about https |

> Currently, for here in Get App & Extension, I have an install button. Instead of install button, make it download button. And when I hit the download button, an XML file pointing to the extension should get called.

The request is Harshal Kotti's of 2026-11-16, prd-work/pm/request-2026-11-16-addin-download.md. The book
rows were written first in this PR (office-add-in, office-add-in.download-file,
q.office-add-in-who-may-download, chg.2026-11-16.add-in-download-book).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.settings.get-app-add-in | screens/part-9-settings.md | changes | seed and gap row: Install becomes Download | t.01 |
| screen.settings.get-app-add-in-not-https | screens/part-9-settings.md | adds | gap row: the line off https | t.03 |
| office-add-in.download-file | part-9-settings/office-add-in/download-file.md | adds | the action the button starts | t.01, t.02 |
| feat.settings-app.scope.get-the-app | part-9-settings/feature-settings-app.md | changes | the scope row the request rewrites | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | GetAppTab: one Add-In card with a button labelled Install and no handler |
| app/scripts/word-manifest.mjs | n/a | n/a | yes | prints the Office manifest for an https address typed by hand; refuses http |
| fe:lib/appBase.ts | n/a | n/a | yes | the base path the app is mounted at, '' at a domain root |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Add-In card's button reads Install and has no click handler. | screen.settings.get-app-add-in | fe:clavia/settings/SettingsTabs.tsx "action: 'Install'," | no |
| t.02 | The manifest is made only by the developer's script, for an address typed by hand; its template lives inside the script. | office-add-in.download-file | app/scripts/word-manifest.mjs "const arg = process.argv[2]" | no |
| t.03 | The script refuses any address that is not https: "Office loads add-ins over https only". | screen.settings.get-app-add-in-not-https | app/scripts/word-manifest.mjs "if (appUrl.protocol !== 'https:') {" | yes |
| t.04 | The app's own address is the origin plus appBase(), as a playbook's Copy link builds it. | office-add-in.download-file | fe:data/playbookAccess.ts "export const appUrl = (path: string) => `${location.origin}${appBase()}${path}`" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the manifest stores nothing; no record is read or written | 0 |
| used-by | grep for `word-manifest` in app/ and prd-work/: the script and prd-work/word-addin/scope.md | 1 |
| history | the download writes no history row | 0 |
| timer | none | 0 |
| shared-code | the template is moved out of the script into src/word/wordManifest.js, which the script and the page share | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the script | the page | src/word/wordManifest.js | the script's output must stay byte for byte the same, or files people already made differ from new ones | office-add-in.r.one-template | app/scripts/word-manifest.mjs "process.stdout.write(`<?xml version" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | office-add-in.download-file | Download saves clavia-word-add-in.xml for this app | Install does nothing | missing |
| d.02 | t.03 | screen.settings.get-app-add-in-not-https | off https the button is off and says why | no such line | missing |

## 7. Already true?
Answer: no
- The button does nothing (t.01). The manifest and the https refusal already exist in the script (t.02, t.03) and are reused through one shared module.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open that blocks the build. Who may see the tab as a whole stays q.settings-app-who-may-change-each-tab.

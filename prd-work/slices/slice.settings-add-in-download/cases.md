---
id: cases.settings-add-in-download
kind: cases
slice: slice.settings-add-in-download
change: chg.2026-11-16.settings-add-in-download
status: draft
---

# Cases: slice.settings-add-in-download

## 1. What changes
The Add-In card's Install becomes Download, which saves clavia-word-add-in.xml, the Word add-in's Office manifest made in the browser for the app's own address; off https the button is off with a line saying why.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| office-add-in.download-file | office-add-in | domain | the new action the button starts | yes |

## 3. Ripple rows
None: the action stores no link and touches no record.

## 4. Part-way rows
None: nobody is part way through the add-in file. A person who installed an older file keeps it; a new file has the same add-in Id and replaces it on install.

## 5. Step kind rows
None: no list of kinds is edited.

## 6. History rows
None: the download writes no history row (office-add-in.history.none).

## 7. Other cases
| id | case | answer | rule or reason |
|---|---|---|---|
| c.01 | who-may | anyone signed in may press Download | office-add-in.download-file.r.anyone-signed-in-downloads (person: Harshal Kotti) |
| c.02 | bad-input: page not https | button off, the line, no file | office-add-in.download-file.r.not-https-makes-no-file (agent, two-way) |
| c.03 | path-hosted app | the base path is kept, no trailing slash | office-add-in.download-file.r.the-file-points-at-this-app |
| c.04 | app at its own domain root | pane is `<origin>/word` | office-add-in.download-file.r.the-file-points-at-this-app |
| c.05 | an address holding `&` or `"` | escaped in the XML | code.4 |
| c.06 | same-time | n/a: each press makes its own file in that browser | download-file.md section 6 |
| c.07 | outside | n/a: the file goes only to the presser's computer, holding public addresses only | download-file.md section 6 |
| c.08 | script and page agree | the same bytes for the same address | office-add-in.r.one-template |

## 8. Screen states
| screen | state | answer |
|---|---|---|
| screen.settings (Get App & Extension) | normal | Download on, no line |
| screen.settings (Get App & Extension) | empty | n/a: the tab always has its one card |
| screen.settings (Get App & Extension) | error | off https: Download off and The add-in file can only be made from the deployed app. |
| screen.settings (Get App & Extension) | deleted-item | n/a: the card names no record |

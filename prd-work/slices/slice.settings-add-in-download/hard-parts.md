---
id: hard-parts.slice.settings-add-in-download
kind: hard-parts
slice: slice.settings-add-in-download
change: chg.2026-11-16.settings-add-in-download
status: done
---

# Hard parts: slice.settings-add-in-download

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | n/a: the pages were written in this PR; their cases are in cases.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 4 |
| reference | the reference product docs | n/a: Legal Brain copies no product | 0 |
| findings | the findings file of bugs already written down | n/a: no finding names the add-in file or Get App & Extension | 0 |
| scale | read limits and sizes | n/a: one file of a few kilobytes, made once per press | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-template | two copies of the manifest would drift | the script and the page must give the same bytes | code.1 | app/scripts/word-manifest.mjs | c.08; proof: proof.office-add-in-the-script-and-the-download-agree | kept |
| hp.base-path | path-hosted and root-hosted addresses | a lost base path points Word at the wrong app | code.2 | fe:lib/appBase.ts | c.03; c.04; proof: proof.office-add-in-a-lawyer-downloads-the-file-for-the-app-she-is-in | kept |
| hp.not-https | a file Word cannot load | local dev serves http | code.3 | fe:word/wordManifest.js | c.02; proof: proof.office-add-in-off-https-the-button-is-off-and-says-why | kept |
| hp.escaping | an address with XML characters | a broken file installs nothing | code.4 | fe:word/wordManifest.js | c.05 | kept |

## 3. Prompts
| prompt | hard parts |
|---|---|
| who may act | does not apply beyond c.01: the file holds only public addresses, and the person decided who may press it |
| what is stored | does not apply: nothing is stored |
| people part way | does not apply: an installed add-in is replaced by the same Id on a new install |

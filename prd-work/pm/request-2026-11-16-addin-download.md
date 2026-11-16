---
who: Harshal Kotti
date: 2026-11-16
kind: request
part: part-9-settings
source: said in a Claude Code session on 2026-11-16, for Settings › Get App & Extension
---

# Request: the Add-In card's button downloads the add-in file

Harshal Kotti, on the PM team, said on 2026-11-16 what the button on the Add-In card of Settings ›
Get App & Extension must do. His words, as given:

Currently, for here in Get App & Extension, I have an install button. Instead of install button, make it download button. And when I hit the download button, an XML file pointing to the extension should get called.

## How the words were read

- "an XML file pointing to the extension" is the Word add-in's Office manifest, the file
  `app/scripts/word-manifest.mjs` already prints for one deployment (prd-work/word-addin/scope.md):
  Office installs an add-in from that file, and it points Word at the app's own `/word` pages.
- "should get called" was read as: the browser saves that file, made for the address of the app
  it was pressed in (its domain plus the base path when the app is path-hosted). Nothing is read
  from or written to the backend.
- The file is named `clavia-word-add-in.xml` (chosen by the agent; a two-way door).
- Who may press it: his sentence above does not say, so it was put to him; he chose anyone signed
  in (see the follow-up below). Who may see and change the rest of Get App & Extension, and
  Connectors, stays with q.settings-app-who-may-change-each-tab.
- Office loads add-ins over https only, and the script refuses any other address. On a page that
  is not https (a developer's own machine), the button is off and a line under it says the file
  can only be made from the deployed app (chosen by the agent, to match the script's refusal).

## Follow-up, 2026-11-16: who may press Download

Asked by the agent in the same session, "PR #738 (Add-in Download): who may press Download?",
Harshal Kotti chose, word for word, the option "Anyone signed in", whose text read: "Every
signed-in person can download the add-in file; then merge #738." Saved in prd-work/pm/answers.md
under q.office-add-in-who-may-download. This closes decision review rv1.01.

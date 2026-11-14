---
id: chg.2026-11-14.preview-opens-styled
kind: change
title: A version opens on its styled Word page, without its plain words first
slice: slice.request-page-preview-opens-styled
status: open
skill_version: git:none files:e3b0c442
---

# A version opens on its styled Word page, without its plain words first

## 1. Why
A reader saw a version's plain words first and the styled page seconds later. A book error: the screen row said a
version with no Word file yet shows its stored text, written before LB-506 made that file on its own after opening.
The fix touches `fe:clavia/intake/versionDocx.ts`, `fe:clavia/intake/VersionDocxView.tsx`,
`fe:clavia/shared/docxView/DocxView.tsx`, `fe:clavia/shared/docxView/useFitToWidth.ts` and a new
`fe:clavia/shared/docxView/frameReveal.ts`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.version-docx | changed | screens/part-4-requests.md | while a Word file is made the pane says Opening the document…; the page appears once, styled and fitted; the stored text when none can be made, or after 15 s under a line; why: rule-differs:screen.request-page.version-docx.plain-words-before-the-page, t.01, t.03 |
| screen.request-page.version-docx-behind | changed | screens/part-4-requests.md | the Updating line shows over a file on show only; t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.preview-opens-styled
why: a version showed its plain words first, then the styled Word page
decisions: []
added: []
changed: []
removed: []
```

Two screen rows change their words (above); no rule, action, field or thing changes. The 15 s wait is the agent's
choice (f.2026-11-14-preview-waits-15-seconds-agent-choice).

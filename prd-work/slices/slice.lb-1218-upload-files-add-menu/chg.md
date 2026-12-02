---
id: chg.2026-11-29.add-menu-upload-files
kind: change
title: The Add menu's first row reads Upload files and names the action the menu runs
slice: slice.lb-1218-upload-files-add-menu
status: open
---

# The Add menu's first row reads Upload files and names the action the menu runs

## 1. Why
Atlas LB-1218 (found by the QA run of 2026-11-28, closed by the PM's own PRD of 2026-11-28): New
Chat's Add menu drew a first row reading "Add photos & files", and the book's row for it said "Upload
file" and called it a stub. The PM's PRD of 2026-11-28 gives the Add menu's rows in her own words,
with "Upload files" first. The code's words follow hers, and the row now names the action the menu
runs, chat-thread.attach-context, as the menu's first item does.

Two of the four rows the ticket names need nothing here: screen.composer.apps is already marked gone
with the old composer (LB-1434's book work on main), and screen.composer.skills was narrowed to the
Projects ask box by chg.2026-11-15.new-chat-skill-library. The Create section and the cloud rows are
LB-1434's, as the ticket says.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.composer.upload-file | changed | screens/part-1-chat.md | reads Upload files and names chat-thread.attach-context, the action the Add menu runs; why: rule-differs:screen.composer.upload-file.lb-1218, t.01, t.02, d.01, d.02; decided: dec.2026-11-29.the-add-menu-holds-the-pms-list: the PM's own list, and the row names chat-thread.attach-context as the action the menu runs |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.add-menu-upload-files
why: the PM's Add-menu list of 2026-11-28 gives the first row as Upload files, and the row names the action the menu runs
decisions: [dec.2026-11-29.the-add-menu-holds-the-pms-list]
added: []
changed: [screen.composer.upload-file]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.upload-file | Upload files | first item of the add menu | chat-thread.attach-context | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-28-chat-composer-and-prompts.md "Items: Upload files, Upload folder, Add from Repository, then SharePoint, Google Drive, OneDrive, Dropbox, then a Create section with Document, Presentation, Sheet and App." |

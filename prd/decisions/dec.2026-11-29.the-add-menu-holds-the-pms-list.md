---
id: dec.2026-11-29.the-add-menu-holds-the-pms-list
kind: decision
title: The Add menu's rows are the PM's list, and its first row reads Upload files
status: agreed
---

# The Add menu's rows are the PM's list, and its first row reads Upload files

## 1. Question
New Chat's Add menu draws rows the book does not name ("Add photos & files", and a first item reading "Upload file"), and the book's Add-menu rows (screen.composer.upload-file, screen.composer.apps, screen.composer.create-document, screen.composer.skills) point at no action. The PM's PRD of 2026-11-28 already lists the menu's rows. Which rows does the menu hold, and what do the book's rows for them name?

## 2. Choice

```decision
id: dec.2026-11-29.the-add-menu-holds-the-pms-list
slice: slice.lb-1218-upload-files-add-menu
question: New Chat's Add menu lists other rows than the book names, and the book's Add-menu rows name no action. Which rows does the menu hold, and what do those rows name?
options: [the PM's own list, and every one of the four Add-menu rows names chat-thread.attach-context as the action the menu runs | the old rows the code draws, with the book following the code | wait for a new PM answer on the menu's rows]
chosen: the PM's own list, and every one of the four Add-menu rows names chat-thread.attach-context as the action the menu runs
reason: the PM answered this in her own PRD of 2026-11-28, pm:request-2026-11-28-chat-composer-and-prompts.md "Items: Upload files, Upload folder, Add from Repository, then SharePoint, Google Drive, OneDrive, Dropbox, then a Create section with Document, Presentation, Sheet and App." Her list is the menu, and chat-thread.attach-context is the action the Add menu runs, so its rows name it rather than no action. The cloud services and the Create section follow under Atlas LB-1434.
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [screen.composer.upload-file]
may_change_if: the PM answers q.chat-thread-attach-context-projects-box or q.chat-composer-who-may-use-the-bar-controls, which decides which boxes draw the menu and therefore which of these rows are reached there
```

## 3. Why
The PM's PRD of 2026-11-28 gives the Add menu's rows as a written list, so nothing here is a guess: the menu holds Upload files, Upload folder, Add from Repository, then SharePoint, Google Drive, OneDrive and Dropbox, then a Create section with Document, Presentation, Sheet and App. The code's first row read "Add photos & files" over that same file picker, which is the code disagreeing with her words, and the four screens rows that describe the Add menu's rows named no action at all — so no grid tied them to the one action the menu runs, chat-thread.attach-context.

Fixing the code's words and naming the action on those rows is a two-way change: nothing stored changes, nothing is sent, no permission moves, and the pages keep their own ids and their own words. Whether the requester's boxes and the Projects ask box draw this menu stays with q.chat-composer-who-may-use-the-bar-controls and q.chat-thread-attach-context-projects-box, which this page does not answer.

Only screen.composer.upload-file is in this page's `changes:` and only it changed here (Atlas LB-1218). The other three rows the question named — screen.composer.apps, screen.composer.create-document and screen.composer.skills — are named here as the menu's own rows, not as this ticket's change set: screen.composer.apps is already gone with the old composer, and the Create section and the cloud rows the other two describe follow under Atlas LB-1434.

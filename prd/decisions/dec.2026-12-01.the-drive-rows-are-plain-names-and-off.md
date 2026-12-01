---
id: dec.2026-12-01.the-drive-rows-are-plain-names-and-off
kind: decision
title: The Add menu's four drive rows read only their names and are disabled for now
status: agreed
---

# The Add menu's four drive rows read only their names and are disabled for now

## 1. Question
New Chat's Add files (+) menu offers SharePoint, Google Drive, OneDrive and Dropbox, and the drives
were built as the organization's connections for now, with Connect and a Recent/Browse submenu
(dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse,
dec.2026-12-01.the-drives-are-the-organizations-connections). We do not support these connectors
yet. What do their rows do until we do?

## 2. Choice

```decision
id: dec.2026-12-01.the-drive-rows-are-plain-names-and-off
question: What do the Add menu's four drive rows do until the connectors are supported?
options: [all four rows read only their own names, SharePoint, Google Drive, OneDrive and Dropbox, in the same order and place, and are all disabled for now: not choosable, no submenu, no picker and no Settings jump | keep them built as they are: Connect where a drive is not connected, and a Recent/Browse submenu where it is]
chosen: all four rows read only their own names, SharePoint, Google Drive, OneDrive and Dropbox, in the same order and place, and are all disabled for now: not choosable, no submenu, no picker and no Settings jump
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1735): we do not support these connectors yet, so the four drive rows read only their names and are disabled until they are supported
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: []
changes: [chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse, chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections, chat-thread.attach-context.x.grace-sees-the-four-drive-rows-plain-and-off, screen.composer.drive-row, screen.composer.drive-recent-file, screen.composer.drive-browse]
may_change_if: a drive connector is supported, when its row goes back to opening its picker or its submenu
```

## 3. Why
**Not a one-way door.** Nothing is stored, sent or deleted: the four rows show less than they showed
before and a supported connector puts their behaviour back. It supersedes the drives' decided rows
(dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse,
dec.2026-12-01.the-drives-are-the-organizations-connections) on what the Add menu's four drive rows
do, and leaves everything those two settled outside the menu — the settings row's four connections
and Settings › Connectors — as it is.

**What changes.** SharePoint, Google Drive, OneDrive and Dropbox stay in the Add menu in the same
order and place, each reading only its own name: no Connect and the drive's name, and no
Recent/Browse submenu, picker or Settings jump. All four are disabled, so nothing in the menu can be
chosen on them. The four organization connections, the settings rows and the pickers' own reads are
untouched and are not reached from the menu for now.

**What does not change.** Where the four rows stand, and in what order, is as it was; the drives'
connection-level rule keeps its own decision outside the menu.

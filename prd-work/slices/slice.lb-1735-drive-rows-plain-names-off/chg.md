---
id: chg.2026-12-01.lb-1735-drive-rows-plain-names-off
kind: change
title: The chat input's four drive rows read only their names and are disabled
slice: slice.lb-1735-drive-rows-plain-names-off
status: open
---

# The chat input's four drive rows read only their names and are disabled

## 1. Why
Harshal Kotti (2026-12-01, Atlas LB-1735): we do not support these connectors yet, so in the chat
input's Add (+) menu the four drive rows read only their names and are all disabled. The book pages
already carry the change (dec.2026-12-01.the-drive-rows-are-plain-names-and-off); this slice makes
the code follow them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: rule-differs:chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse.lb-1735, t.01, d.01, d.03 |
| chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: rule-differs:chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections.lb-1735, t.02, d.02 |
| chat-thread.attach-context.x.grace-sees-the-four-drive-rows-plain-and-off | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: t.01 |
| chat-thread.attach-context.x.grace-the-drives-go-through-the-organizations-connection | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: t.02 |
| screen.composer.drive-row | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: t.01, d.01, d.03 |
| screen.composer.drive-recent-file | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: t.01 |
| screen.composer.drive-browse | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: t.01 |
| screen.settings.connectors-not-connected | changed | screens/part-9-settings.md | its where cell no longer points at the Add menu's Connect rows; why: t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1735-drive-rows-plain-names-off
why: the Add menu's four drive rows read only their names and are disabled, as Harshal Kotti decided on 2026-12-01
decisions: [dec.2026-12-01.the-drive-rows-are-plain-names-and-off]
added: []
changed: [chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse, chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections, chat-thread.attach-context.x.grace-sees-the-four-drive-rows-plain-and-off, chat-thread.attach-context.x.grace-the-drives-go-through-the-organizations-connection, screen.composer.drive-row, screen.composer.drive-recent-file, screen.composer.drive-browse, screen.settings.connectors-not-connected]
removed: []
```

### part-1-chat/chat-thread/attach-context.md, 2. Rules

#### chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse · The Add menu's four drive rows read only their names and are disabled until the connectors are supported
**Where** the box is the one Clavia's agent answers in, **the system shall** draw the four drive rows in the Add menu, SharePoint, Google Drive, OneDrive and Dropbox, in that order and in that place, each reading only its own name, **and shall** disable all four while the connectors are not supported: not choosable, with no submenu, no picker and no jump to Settings, so pressing one of them does nothing.

#### chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections · Google Drive, OneDrive and Dropbox are read through the organization's one connection each
**Where** the box is the one Clavia's agent answers in, **the system shall** read Google Drive, OneDrive and Dropbox only through the organization's one connection for each, the one the settings row names (legal-intake-settings.f.google-drive, legal-intake-settings.f.one-drive, legal-intake-settings.f.dropbox), as SharePoint is read through the organization's one SharePoint connection: a read of that account's files and the copy of every picked file into the chat **shall** both go through it, for every signed-in person alike, **and shall not** use a connection of the person's own or any connection the browser names. **The system shall** count a drive as connected only when that connection is named and is active, as Settings › Connectors shows it. **The system shall not** offer a connect page for any of the three anywhere in the app. **If** a list or a copy is asked for while the drive has no organization connection, **then the system shall** refuse it with that drive is not connected and copy nothing. **The system shall not** draw any of the four rows in the Add menu as connected, unavailable or Connect while the connectors are not supported: all four read only their names and are disabled (chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse).

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.drive-row | SharePoint, Google Drive, OneDrive or Dropbox, each reading only its own name, with no other words | the add menu, after Web search and Deep research, one row per drive | no action: all four are disabled while the connectors are not supported (chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse): hovering one, pressing Enter on it or pressing the Right arrow on it opens nothing, and no picker, submenu or Settings window opens, and the row shows no other words | actor.lawyer, actor.legal-admin | proto:chat-input-v1/chat-input.html "['lsp','SharePoint','svc:sp']" · fe:clavia/chat/CloudFilePicker.tsx "One Add menu row per service, after SharePoint, in the SharePoint row's states." |
| screen.composer.drive-recent-file | removed 2026-12-01 with the drive submenu; it was the submenu beside a drive's row, headed RECENT IN and the drive's name, listing up to 3 files | removed 2026-12-01: the four drive rows are disabled while the connectors are not supported, so no submenu opens (dec.2026-12-01.the-drive-rows-are-plain-names-and-off) | no action: it opened nothing of its own; choosing a file added it to the chat | actor.lawyer, actor.legal-admin | pm:answers.md "we do not support these connectors yet" |
| screen.composer.drive-browse | removed 2026-12-01 with the drive submenu; it was Browse and the drive's name, under a divider | removed 2026-12-01: the four drive rows are disabled while the connectors are not supported, so no submenu and no picker open (dec.2026-12-01.the-drive-rows-are-plain-names-and-off) | no action: it opened that drive's picker | actor.lawyer, actor.legal-admin | pm:answers.md "we do not support these connectors yet" |

### screens/part-9-settings.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.connectors-not-connected | Not connected, and Ask your admin to set this up. under the name | Connectors, on the row SharePoint, Google Drive, OneDrive, Dropbox or DocuSign when the organization's connection is missing or not active, for a legal admin as for everyone. No button: nobody connects these from the app (q.settings-app-connector-levels, q.settings-app-connectors-what-an-admin-sees, q.settings-app-cloud-drives-are-the-organizations). The row is pointed at, shaded, when Settings was opened from a Connect SharePoint elsewhere (screen.playbook-create-screen.add-from-sharepoint, screen.repository-upload-menu.sharepoint) | no action: words only | actor.lawyer, actor.legal-admin, actor.requester | fe:data/connectors.ts "askAdmin: 'Ask your admin to set this up.'," · fe:clavia/settings/SettingsTabs.tsx "aria-current={isPointed ? 'true' : undefined}" |

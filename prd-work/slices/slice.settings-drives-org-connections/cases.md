---
id: cases.settings-drives-org-connections
kind: cases
slice: slice.settings-drives-org-connections
change: chg.2026-12-01.settings-drives-org-connections
status: draft
---

# Cases: slice.settings-drives-org-connections

## 1. What changes
Settings › Connectors lists Google Drive, OneDrive and Dropbox as organization rows, shown as
SharePoint's is. New Chat's + menu reads each drive's state from the same status read, and Connect
<drive> opens Connectors on that drive's row. `LB | Cloud List Files` and `LB | Cloud Copy File` use
the organization's connection the settings row names and ignore any id the browser sends.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| chat-thread.attach-context | chat-thread | domain | the drive rows, recent files, picker and copy go through the organization's connection | yes |

## 3. Ripple rows
None new: no action stores a new link. The settings row's new fields are set by an admin by hand on
the platform and only read by the app. A connection an admin removes or turns off turns that drive's
row back to Connect <drive> (status reads false); a list or copy then refuses CONNECTION_NOT_FOUND or
fails as the connector answers.

## 4. Part-way rows
| id | who is part way | what happens | answer |
|---|---|---|---|
| c.01 | a person who used their own Google Drive in the + menu before this change | the + menu now reads the organization's; with none named it reads Connect Google Drive | decided: dec.2026-12-01.the-drives-are-the-organizations-connections |
| c.02 | a person with the picker open while the change deploys | their next list or copy goes through the organization's connection, or refuses CONNECTION_NOT_FOUND with none | decided: chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections |
| c.03 | files already attached from a person's own drive | stay in their messages as copies; nothing re-reads the drive | decided: nothing re-reads a sent chip |

## 5. Step kind rows
None: no list of kinds is edited.

## 6. History rows
None: no read writes history.

## 7. Rows to cover
| id | row | case |
|---|---|---|
| c.04 | screen.settings.connectors-not-connected | a drive not named on the settings row: Not connected, Ask your admin, for every person |
| c.05 | screen.settings.connectors-connected | a drive named and active: the tick |
| c.06 | screen.settings.connectors-checking | the status read fails: Couldn't check, on all five organization rows |
| c.07 | screen.composer.drive-row | not connected: Connect <drive>, opening Settings on that row; connected: the submenu |
| c.08 | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | status unreadable: the drive rows greyed as not available |
| c.09 | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | a list or copy with a browser-named connection id: ignored; the organization's used; none named: CONNECTION_NOT_FOUND |
| c.10 | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | an anonymous caller: refused |

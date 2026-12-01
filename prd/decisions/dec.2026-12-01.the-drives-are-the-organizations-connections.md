---
id: dec.2026-12-01.the-drives-are-the-organizations-connections
kind: decision
title: Google Drive, OneDrive and Dropbox are listed in Settings › Connectors and are the organization's connections, as SharePoint is
status: agreed
---

# Google Drive, OneDrive and Dropbox are listed in Settings › Connectors and are the organization's connections, as SharePoint is

## 1. Question
New Chat's Add files (+) menu offers Google Drive, OneDrive and Dropbox, and until now read each
through the signed-in person's own connection, while Settings › Connectors listed none of them.
Should Connectors list them, and whose connection does the + menu read and copy through? It is a
one-way door: it sets whose account files are read through, what every person can see and attach,
who may connect what, and a new stored field on the settings row.

## 2. Choice

```decision
id: dec.2026-12-01.the-drives-are-the-organizations-connections
question: Should Settings › Connectors list Google Drive, OneDrive and Dropbox, and whose connection does the + menu read and copy through?
options: [list them in Connectors as the organization's connections for now, one each, exactly as SharePoint is: an admin sets each on the platform and the settings row names it, nobody connects them from the app, every Connect for them opens Settings › Connectors on that drive's row, and the + menu's recent files, Browse and the copy of a picked file all go through the organization's connection; list them as each person's own, with Connect in Connectors, as Outlook is]
chosen: list them in Connectors as the organization's connections for now, one each, exactly as SharePoint is: an admin sets each on the platform and the settings row names it, nobody connects them from the app, every Connect for them opens Settings › Connectors on that drive's row, and the + menu's recent files, Browse and the copy of a picked file all go through the organization's connection
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1562), pm:answers.md "all of this will be org level connections for now"; who may connect is copied from SharePoint's row, pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own"
door: one-way
decided_by: person: Harshal Kotti, 2026-12-01
date: 2026-12-01
answers: [q.settings-app-cloud-drives-are-the-organizations]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules, fields and screen rows
reference: pm:request-2026-12-01-org-drive-connectors.md "all of this will be org level connections for now"
reference_option: list them in Connectors as the organization's connections for now, one each, exactly as SharePoint is: an admin sets each on the platform and the settings row names it, nobody connects them from the app, every Connect for them opens Settings › Connectors on that drive's row, and the + menu's recent files, Browse and the copy of a picked file all go through the organization's connection
door_tests:
- stored data: yes, the settings row gains three optional fields, googleDrive, oneDrive and dropbox, each holding a connectionId, as sharepoint does (legal-intake-settings.f.google-drive, legal-intake-settings.f.one-drive, legal-intake-settings.f.dropbox); nothing else changes shape
- people part way: yes, a person who used their own Google Drive in the + menu earlier on 2026-12-01 now reads the organization's; files they already attached stay in their messages as copies
- deletes data: no, nothing is deleted; a person's own drive connection stays on the platform and is simply no longer used by Clavia
- sends to real people: no
- money: no
- law or privacy: yes, every signed-in person sees the organization account's three newest files in each drive's submenu and may attach any file that account can open; Apoorva Ankit is asked to confirm in prd-work/findings/part-1-chat.md
- permissions: yes, nobody may connect Google Drive, OneDrive or Dropbox from the app, an admin included, as for SharePoint and DocuSign
changes: [feat.settings-app.scope.connectors, feat.settings-app.step.connect-my-outlook, screen.settings.connectors-connected, screen.settings.connectors-not-connected, screen.settings.connectors-connect, screen.composer.drive-row, chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse, chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections, legal-intake-settings.f.google-drive, legal-intake-settings.f.one-drive, legal-intake-settings.f.dropbox]
may_change_if: the organization wants each person to read only their own drives ("for now" in his words), or the PM finds the shared account shows people files they should not see
```

## 3. Why
Harshal Kotti asked on 2026-12-01 for the drives New Chat's + menu offers to be listed in Settings ›
Connectors too, all as organization connections for now (prd-work/pm/request-2026-12-01-org-drive-connectors.md).
SharePoint has been one organization connection since 2026-11-16 (dec.2026-11-16.connector-levels),
so the three drives copy its whole rule rather than a new one: one connection id each on the settings
row, set by an admin on the platform; Connectors shows Connected or Not connected with Ask your admin
to set this up., the same for a legal admin; no Connect anywhere in the app; and Connect <drive> in the
+ menu opens Connectors on that drive's row. Whether each connection exists and is active is read by
`LB | Organization connection status`, which answers yes or no only; `LB | Cloud List Files` and
`LB | Cloud Copy File` find the organization's connection themselves and ignore any id the browser
sends, so the browser never names a connection. The privacy effect, one account's files for every
signed-in person, is his decision; it is written for Apoorva Ankit to confirm in
prd-work/findings/part-1-chat.md.

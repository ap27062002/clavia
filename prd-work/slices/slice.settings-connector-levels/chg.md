---
id: chg.2026-11-16.settings-connector-levels
kind: change
title: SharePoint and DocuSign are the organization's connections, and Outlook is each person's own
slice: slice.settings-connector-levels
status: open
---

# SharePoint and DocuSign are the organization's connections, and Outlook is each person's own

## 1. Why
Harshal Kotti, on the PM team, said on 2026-11-16 that the connector levels written earlier that day
were the wrong way round (pm:request-2026-11-16-connector-levels.md), and answered four questions in a
dialog: q.settings-app-connector-levels, q.settings-app-sharepoint-whose-connection,
q.legal-email-whose-mailbox and q.legal-email-no-own-outlook-connection, and the open
q.settings-app-connectors-what-an-admin-sees ("Same for everyone"). dec.2026-11-16.connector-levels
carries them. The build is slice.settings-connector-levels (Atlas LB-902). Four questions the backend
work raised stay open: q.legal-email-wrong-account, q.legal-email-old-drafts-watch-through-the-org-connection,
q.legal-email-reply-read-through-the-senders-connection and q.settings-app-which-sharepoint-is-the-organizations.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.settings-app.scope.connectors | changed | part-9-settings/feature-settings-app.md | SharePoint and DocuSign the organization's, Outlook the person's; why: request |
| feat.settings-app.step.connect-my-outlook | added | part-9-settings/feature-settings-app.md | the user step, Connect on Outlook; why: request |
| feat.settings-app.step.connect-my-sharepoint | changed | part-9-settings/feature-settings-app.md | gone: nobody connects SharePoint from the app; why: request |
| screen.settings.connectors-connected | changed | screens/part-9-settings.md | the tick for SharePoint and DocuSign from the organization, for Outlook from the person; why: request |
| screen.settings.connectors-not-connected | changed | screens/part-9-settings.md | SharePoint and DocuSign, the same words for an admin, and the pointed row; why: request |
| screen.settings.connectors-connect | changed | screens/part-9-settings.md | Connect on Outlook only; why: request |
| screen.playbook-create-screen.add-from-sharepoint | changed | screens/part-2-playbooks.md | the organization's connection; Connect SharePoint opens Settings; why: request |
| screen.repository-upload-menu.sharepoint | changed | screens/part-6-vault.md | always on the menu; with none, opens Settings; why: request |
| screen.request-page.email-outlook | changed | screens/part-4-requests.md | greyed with a tooltip without an own Outlook; why: request |
| screen.request-document-artifact.email-outlook | changed | screens/part-4-requests.md | greyed with a tooltip without an own Outlook; why: request |
| legal-repository-import.r.files-come-through-the-one-company-connection | changed | part-6-vault/legal-repository-import/00-about.md | SharePoint always offered, opening Settings when not connected; why: request |
| legal-email.create.r.off-without-an-own-outlook-connection | added | part-4-requests/legal-email/create.md | the button is off until the person has their own Outlook; why: request |
| legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox | added | part-4-requests/legal-email/create.md | the draft goes through the person's own connection; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.settings-connector-levels
why: Harshal Kotti said on 2026-11-16 that SharePoint and DocuSign are the organization's connections and Outlook each person's own
decisions: [dec.2026-11-16.connector-levels]
added: [feat.settings-app.step.connect-my-outlook, legal-email.create.r.off-without-an-own-outlook-connection, legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox]
changed: [feat.settings-app.scope.connectors, feat.settings-app.step.connect-my-sharepoint, screen.settings.connectors-connected, screen.settings.connectors-not-connected, screen.settings.connectors-connect, screen.playbook-create-screen.add-from-sharepoint, screen.repository-upload-menu.sharepoint, screen.request-page.email-outlook, screen.request-document-artifact.email-outlook, legal-repository-import.r.files-come-through-the-one-company-connection]
removed: []
```

The rows are written in the book by chg.2026-11-16.connector-levels, in this PR; the code follows them.

## 4. Follow-up, 2026-11-17: Email with Outlook offers Connect in a snackbar

Harshal Kotti asked on 2026-11-17 for Email with Outlook to stay clickable without an Outlook
connection of the person's own (pm:request-2026-11-17-outlook-not-connected-snackbar.md,
q.legal-email-not-connected-offers-connect). chg.2026-11-17.outlook-not-connected-snackbar writes it
in the book, carried by dec.2026-11-17.outlook-not-connected-snackbar.

```change
id: chg.2026-11-17.outlook-not-connected-snackbar
why: Harshal Kotti said on 2026-11-17 that Email with Outlook stays clickable without an Outlook connection and a click offers Connect in a snackbar
decisions: [dec.2026-11-17.outlook-not-connected-snackbar]
added: []
changed: [legal-email.create.r.off-without-an-own-outlook-connection, legal-email.create.t.connect-outlook-first, screen.request-page.email-outlook, screen.request-document-artifact.email-outlook]
removed: []
```

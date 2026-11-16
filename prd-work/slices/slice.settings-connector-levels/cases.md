---
id: cases.settings-connector-levels
kind: cases
slice: slice.settings-connector-levels
change: chg.2026-11-16.settings-connector-levels
status: draft
---

# Cases: slice.settings-connector-levels

## 1. What changes
SharePoint and DocuSign become the organization's connections: Settings shows them with no button,
and every Connect SharePoint opens Settings › Connectors on the SharePoint row; the chat's + menu and
the Repository pick through the organization's one SharePoint connection. Outlook becomes each
person's own: Connect on Settings, Email with Outlook off until they have one, and the draft made
in their own mailbox.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-email.create | legal-email | create | the draft goes through the person's own Outlook; the button is off without it | yes |
| legal-repository-import.add-from-connection | legal-repository-import | domain | the picker opens on the organization's connection | yes |

## 3. Ripple rows
None new: no action stores a new link. The settings row is read, never written.

## 4. Part-way rows
| id | who is part way | what happens | answer |
|---|---|---|---|
| c.01 | emails drafted before 2026-11-16, in the organization's test mailbox | still watched through the organization's Outlook for 30 days | open: q.legal-email-old-drafts-watch-through-the-org-connection |
| c.02 | a person with their own SharePoint connection, made before 2026-11-16 | it stays on the platform and is no longer used; the picker uses the organization's | decided: dec.2026-11-16.connector-levels |
| c.03 | a person with Email with Outlook open when their connection goes away | Create refuses with Connect Outlook in Settings first. Nothing was sent. | decided: legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox |

## 5. Step kind rows
None: no list of kinds is edited.

## 6. History rows
None new: the Draft created line is as before (legal-email.create.r.writes-the-draft-created-line).

## 7. Rows to cover
| id | row | case |
|---|---|---|
| c.04 | screen.settings.connectors-not-connected | SharePoint or DocuSign not connected, for a lawyer and for a legal admin |
| c.05 | screen.settings.connectors-connect | Outlook with none of the person's own; a lookup that failed offers no Connect |
| c.06 | screen.playbook-create-screen.add-from-sharepoint | organization not connected: Settings opens on SharePoint; connected: the picker |
| c.07 | screen.repository-upload-menu.sharepoint | the same in the Repository |
| c.08 | legal-email.create.r.off-without-an-own-outlook-connection | none, loading, failed, found |
| c.09 | legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox | own mailbox; refused when the connection went away |

## Follow-up, 2026-11-17 (chg.2026-11-17.outlook-not-connected-snackbar)

| id | case | answer |
|---|---|---|
| c.10 | the lookup answered the person has no own Outlook; they click Email with Outlook | the button is on; no modal; one snackbar, Outlook isn't connected., with Connect (a fixed toast id, so repeat clicks never pile up) |
| c.11 | Connect in the snackbar | Settings opens on Connectors with the Outlook row pointed at (settingsStore open('connectors', 'outlook')) |
| c.12 | the person connects in Settings, closes it, and clicks again | the connection made in Settings is shared through the own-connection query, and kept until reload in case the lookup lags, so the click opens the modal with no reload |
| c.13 | the connection is still being read, or could not be read | unchanged: greyed with its tooltip; a recommended default the PM did not speak to |
| c.14 | the connection goes away after the button opened the modal | unchanged: Create refuses outlook-not-connected with Connect Outlook in Settings first. Nothing was sent. |

---
id: dec.2026-11-16.connector-levels
kind: decision
title: SharePoint and DocuSign are the organization's connections, and Outlook is each person's own
status: agreed
---

# SharePoint and DocuSign are the organization's connections, and Outlook is each person's own

## 1. Question
Which of the three connectors Clavia uses is connected once for the organization, and which by each
person? Earlier on 2026-11-16 the book had Outlook and DocuSign as the organization's and SharePoint as
each person's own, with a Connect for SharePoint in Settings, in the chat's + menu and on the
Repository's Upload menu. It is a one-way door: it sets whose account files are read through, whose
mailbox a draft goes to, and who may connect what.

## 2. Choice

```decision
id: dec.2026-11-16.connector-levels
question: Which connectors are the organization's, and which each person's own?
options: [SharePoint and DocuSign are the organization's, set by an admin, with no Connect anywhere in the app and every Connect SharePoint opening Settings › Connectors; Outlook is each person's own, connected from Settings › Connectors, and Email with Outlook is off until they have one; keep Outlook and DocuSign the organization's and SharePoint each person's]
chosen: SharePoint and DocuSign are the organization's, set by an admin, with no Connect anywhere in the app and every Connect SharePoint opening Settings › Connectors; Outlook is each person's own, connected from Settings › Connectors, and Email with Outlook is off until they have one
reason: the person's answers, pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own", pm:answers.md "One org connection: everyone browses and imports from SharePoint", pm:answers.md "Own mailbox: a draft is made, read and attached through the signed-in person's own Outlook connection" and pm:answers.md "Disable + tooltip: with no active Outlook connection of the person's own, Email with Outlook is greyed and does nothing"
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.settings-app-connector-levels, q.settings-app-sharepoint-whose-connection, q.legal-email-whose-mailbox, q.legal-email-no-own-outlook-connection, q.settings-app-connectors-what-an-admin-sees]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules and screen rows
reference: pm:request-2026-11-16-connector-levels.md "the SharePoint and DocuSign connector will be orged over"
reference_option: SharePoint and DocuSign are the organization's, set by an admin, with no Connect anywhere in the app and every Connect SharePoint opening Settings › Connectors; Outlook is each person's own, connected from Settings › Connectors, and Email with Outlook is off until they have one
door_tests:
- stored data: no, no field changes shape; the organization's SharePoint stays the one the settings row already names (`repository.connections.sharepoint`, dec.2026-11-12.one-company-connection), and the settings row's Outlook mode reads person
- people part way: yes, emails drafted before the change went to the organization's test mailbox and are still watched through it; what happens to them is q.legal-email-old-drafts-watch-through-the-org-connection
- deletes data: no, nothing is deleted; a person's own SharePoint connection, if they made one, stays on the platform and is simply no longer used
- sends to real people: yes, drafts are now made in each person's own mailbox; Clavia still never sends (legal-email.r.never-sends-only-drafts)
- money: no
- law or privacy: yes, every Legal user picks SharePoint files through the organization's account, so sees what that account can open, in the chat as in the Repository
- permissions: yes, nobody may connect SharePoint or DocuSign from the app, an admin included; each person connects only their own Outlook
changes: [feat.settings-app.scope.connectors, feat.settings-app.step.connect-my-outlook, feat.settings-app.step.connect-my-sharepoint, screen.settings.connectors-connected, screen.settings.connectors-not-connected, screen.settings.connectors-connect, screen.playbook-create-screen.add-from-sharepoint, screen.repository-upload-menu.sharepoint, screen.request-page.email-outlook, screen.request-document-artifact.email-outlook, legal-repository-import.r.files-come-through-the-one-company-connection, legal-email.create.r.off-without-an-own-outlook-connection, legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox, legal-email.create.t.connect-outlook-first, legal-repository-import.add-from-connection.t.sharepoint, legal-repository-import.add-from-connection.t.google-drive]
rule_text:
- legal-email.create.r.off-without-an-own-outlook-connection: **While** the signed-in person has no active Outlook connection of their own, **the system shall** show the Email with Outlook button greyed and doing nothing, with the tooltip Connect Outlook in Settings first. on hover; **while** that connection is being read, or could not be read, it **shall** keep the button off with a tooltip saying so, and **shall** turn it on when the person's own active connection is found.
- legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox: **When** a person presses Open in Outlook, **the system shall** make, read and attach the draft through that person's own active Outlook connection, in their own mailbox, and never through the organization's or anyone else's; **if** the person has no such connection at that moment, **then the system shall** refuse with Connect Outlook in Settings first. Nothing was sent. and write nothing.
may_change_if: the organization wants each lawyer to pick only the SharePoint files they can open themselves, or drafts to come from one shared mailbox again
```

## 3. Why
Harshal Kotti said on 2026-11-16, for Atlas LB-902, that the connector levels written earlier that day
were the wrong way round (prd-work/pm/request-2026-11-16-connector-levels.md), and answered four
questions in a dialog the same day. SharePoint now matches what the Repository already decided on
2026-11-12, one company connection set up outside the app (dec.2026-11-12.one-company-connection), so
the chat and the Repository pick through the same account. The organization's state is read by
`LB | Organization connection status`, which answers only yes or no, and the SharePoint token by
`LB | SharePoint connection token`, which finds the organization's connection itself, so the browser
never names a connection (fe:clavia/shared/useSharePointToken.ts "the browser never names a connection").
Outlook uses the connect page Atlas LB-478 built for SharePoint, now for Outlook
(fe:clavia/shared/useOwnConnection.ts "const popup = window.open(connectUrl(appRoot(), appName), '_blank', 'width=800,height=800')").

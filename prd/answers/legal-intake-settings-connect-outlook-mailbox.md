---
id: book.answer-legal-intake-settings-connect-outlook-mailbox
kind: generated
title: What happens when someone does this: Connect an Outlook mailbox so Clavia can hear asks there
status: generated
---

# What happens when: Connect an Outlook mailbox so Clavia can hear asks there

Action `legal-intake-settings.connect-outlook-mailbox`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-outlook-mailbox.md](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `actor.legal-admin`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin connects legal's own Outlook mailbox, and mail sent or copied to it becomes an ask. It is not the Outlook row of Email with Outlook, which is each person's own (dec.2026-11-16.connector-levels). Which mailbox it is: q.legal-request-channel-which-mailbox-listens.

(from [part-9-settings/legal-intake-settings/connect-outlook-mailbox.md](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md))

## 2. Rules it follows

#### legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected · It listens only while an Outlook mailbox is connected, and says so on Settings when it is not
**While** legal's Outlook mailbox is unconnected, **the system shall** read no mail there; its Connectors row says Not connected.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.not-connected: Given nobody has connected an Outlook mailbox. When Priya asks legal through an Outlook mailbox. Then nothing is noticed and nothing comes back; Settings › Connectors shows an Outlook mailbox as Not connected, with Ask your admin to set this up.; read back: after an admin connects an Outlook mailbox, Priya's next ask is noticed; the old one is not.

#### legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read · Connecting an Outlook mailbox gives the app only what the doorways need
**When** Outlook grants access, **the system shall** take that one Outlook mailbox's new mail and the right to reply from it only.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.what-is-granted: Given Lena, a legal admin, connects an Outlook mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: Settings › Connectors shows an Outlook mailbox as Connected.

#### legal-intake-settings.connect-outlook-mailbox.r.which-mailbox · One legal mailbox on Outlook is connected
**When** a legal admin connects Outlook for Intake, **the system shall** listen on legal's one shared mailbox, never on a person's own.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.what-is-granted: Given Lena, a legal admin, connects an Outlook mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: Settings › Connectors shows an Outlook mailbox as Connected.

#### legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails · A legal admin sets the team name emails sign off with, on the mailbox connection
**When** a legal admin fills in Team name for emails on the Outlook mailbox connection in Settings and saves it, **the system shall** keep it as legal-intake-settings.f.email-team-name, the name every email from legal's mailbox signs off with; **while** it is empty, emails sign off with the company name plus Legal.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.lena-names-the-team: Given the company name is Acme, and legal's Outlook mailbox is connected with Team name for emails empty. When Lena, a legal admin, sets Team name for emails to Acme Legal and Commercial, and saves. Then emails Clavia sends from then on sign off Kind regards, Acme Legal and Commercial; before the save they signed off Kind regards, Acme Legal; read back: after a reload the field still reads Acme Legal and Commercial.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, a failed connect on the platform leaves Not connected, and listens-only-where-connected holds.
- **changed-while-open**: n/a, Team name for emails is one value; the save that lands last is the one kept.
- **copy**: n/a, a connection is never copied.
- **deleted-link**: [legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · It listens only while an Outlook mailbox is connected, and says so on Settings when it is not (decided).
- **empty-input**: n/a, the admin picks the workspace on the platform's own page.
- **outside**: [legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · Connecting an Outlook mailbox gives the app only what the doorways need (decided).
- **outside-must-not-hold**: n/a, connecting sends nothing to people.
- **outside-value**: [legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · Connecting an Outlook mailbox gives the app only what the doorways need (decided).
- **part-done**: n/a, it writes nothing of the app's.
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md). Answered question: Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named.
- **server-check**: [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md). Answered question: Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named.
- **time**: n/a, a connection holds until an admin removes it on the platform.
- **who-may**: [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md). Answered question: Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named. If no answer: wait.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

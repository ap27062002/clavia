---
id: book.answer-legal-intake-settings-connect-gmail-mailbox
kind: generated
title: What happens when someone does this: Connect a Gmail mailbox so Clavia can hear asks there
status: generated
---

# What happens when: Connect a Gmail mailbox so Clavia can hear asks there

Action `legal-intake-settings.connect-gmail-mailbox`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-gmail-mailbox.md](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** Legal admin (team × role: Legal team, Admin).
- **Where the code starts it:** `actor.legal-admin`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Legal's Gmail mailbox, connected once by a legal admin. Gmail is marked gated on kinds-legal-request-source.md, and the PM named it for Intake part 2.

(from [part-9-settings/legal-intake-settings/connect-gmail-mailbox.md](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md))

## 2. Rules it follows

#### legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected · It listens only while a Gmail mailbox is connected, and says so on Settings when it is not
**While** no Gmail mailbox is connected, **the system shall** let Gmail asks reach nobody, and Settings shows Gmail as Not connected.
- Status: unknown; open: q.legal-request-channel-where-each-channel-is-connected.
- Example legal-intake-settings.connect-gmail-mailbox.x.not-connected: Given nobody has connected a Gmail mailbox. When Priya asks legal through a Gmail mailbox. Then nothing is noticed and nothing comes back; Settings › Connectors shows a Gmail mailbox as Not connected, with Ask your admin to set this up.; read back: after an admin connects a Gmail mailbox, Priya's next ask is noticed; the old one is not.

#### legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read · Connecting a Gmail mailbox gives the app only what the doorways need
**When** Gmail is linked, **the system shall** hold that one Gmail mailbox's new mail and the right to reply from it, nothing else.
- Status: unknown; open: q.legal-request-channel-where-each-channel-is-connected.
- Example legal-intake-settings.connect-gmail-mailbox.x.what-is-granted: Given Lena, a legal admin, connects a Gmail mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: Settings › Connectors shows a Gmail mailbox as Connected.

#### legal-intake-settings.connect-gmail-mailbox.r.which-mailbox · One legal mailbox on Gmail is connected
**When** Gmail is linked, **the system shall** read the single legal address named, and no person's inbox.
- Status: unknown; open: q.legal-request-channel-which-mailbox-listens.
- Example legal-intake-settings.connect-gmail-mailbox.x.what-is-granted: Given Lena, a legal admin, connects a Gmail mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: Settings › Connectors shows a Gmail mailbox as Connected.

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
- **copy**: n/a, a connection is never copied.
- **deleted-link**: [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · It listens only while a Gmail mailbox is connected, and says so on Settings when it is not (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- **empty-input**: n/a, the admin picks the workspace on the platform's own page.
- **outside**: [legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting a Gmail mailbox gives the app only what the doorways need (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- **outside-must-not-hold**: n/a, connecting sends nothing to people.
- **outside-value**: [legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting a Gmail mailbox gives the app only what the doorways need (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- **part-done**: n/a, it writes nothing of the app's.
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md). Open question: Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named.
- **server-check**: [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md). Open question: Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named.
- **time**: n/a, a connection holds until an admin removes it on the platform.
- **who-may**: [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md). Open question: Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named. If no answer: wait.
- [q.legal-request-channel-which-mailbox-listens](../part-4-requests/legal-request/notice-channel-ask.md) (one-way door, open): Which mailbox does mail come in on? Outlook today is each person's own connection, for sending from Email with Outlook. A mail ask needs a mailbox that is legal's. The platform can read one mailbox for the whole company, on Outlook or on Gmail. If no answer: wait.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

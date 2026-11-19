---
id: book.answer-legal-intake-settings-connect-slack
kind: generated
title: What happens when someone does this: Connect Slack so Clavia can hear asks there
status: generated
---

# What happens when: Connect Slack so Clavia can hear asks there

Action `legal-intake-settings.connect-slack`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-slack.md](../part-9-settings/legal-intake-settings/connect-slack.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** Legal admin (team × role: Legal team, Admin).
- **Where the code starts it:** `actor.legal-admin`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin connects the company's Slack workspace, so the app is in the workspace and can hear its three doorways: a mention, legal's own channel, and a direct message to the app. Where it is connected and who may do it is q.legal-request-channel-where-each-channel-is-connected. Legal's own channel is named here.

(from [part-9-settings/legal-intake-settings/connect-slack.md](../part-9-settings/legal-intake-settings/connect-slack.md))

## 2. Rules it follows

#### legal-intake-settings.connect-slack.r.listens-only-where-connected · It listens only on a connected workspace or mailbox, and says so on Settings when one is not
**While** a channel has no active connection, **the system shall** notice nothing on it, and Settings › Connectors **shall** show that channel's row as Not connected, with Ask your admin to set this up., as it does for SharePoint and DocuSign.
- Status: unknown; open: q.legal-request-channel-where-each-channel-is-connected.
- Example legal-intake-settings.connect-slack.x.slack-not-connected: Given nobody has connected Slack. When Priya tags the app in #deal-acme. Then nothing is noticed and nothing comes back in Slack; Settings › Connectors shows Slack as Not connected, with Ask your admin to set this up.; read back: after an admin connects Slack, Priya's next tag is noticed; the old one is not.

#### legal-intake-settings.connect-slack.r.what-the-app-may-read · Connecting Slack gives the app only what the doorways need
**When** Slack is connected, **the system shall** ask the workspace for the messages that tag it or legal's group, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and for nothing more.
- Status: unknown; open: q.legal-request-channel-where-each-channel-is-connected.
- Example legal-intake-settings.connect-slack.x.what-is-granted: Given Lena, a legal admin, connects Slack on the platform. When the platform shows what the app asks to read. Then it lists the messages that tag it or legal's group, the messages of legal's own channel, its own direct messages, the member list of a channel, and a member's profile email, and nothing else; read back: Settings › Connectors shows Slack as Connected.

#### legal-intake-settings.connect-slack.r.which-channel-is-legals-own · Legal's own channel is named in one place
**The system shall** know legal's own channel from one setting, so every run reads the same channel as legal's.
- Status: unknown; open: q.legal-request-channel-which-is-legals-own.
- Example legal-intake-settings.connect-slack.x.lena-names-ask-legal: Given Slack is connected; Lena is a legal admin. When Lena names #ask-legal as legal's own channel. Then #ask-legal is the one channel every run reads as legal's; read back: a line written in #ask-legal with no tag gets "Was this for legal?".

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
- **deleted-link**: [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- **empty-input**: n/a, the admin picks the workspace on the platform's own page.
- **outside**: [legal-intake-settings.connect-slack.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack gives the app only what the doorways need (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
- **outside-must-not-hold**: n/a, connecting sends nothing to people.
- **outside-value**: [legal-intake-settings.connect-slack.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack gives the app only what the doorways need (unknown; open: q.legal-request-channel-where-each-channel-is-connected).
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
- [q.legal-request-channel-which-is-legals-own](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Which Slack channel is legal's own, who names it, and how many may there be? Settings is open to anyone signed in, and every line in that channel gets a reply from Clavia. If no answer: wait.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

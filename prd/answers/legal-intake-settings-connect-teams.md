---
id: book.answer-legal-intake-settings-connect-teams
kind: generated
title: What happens when someone does this: Connect Teams so Clavia can hear asks there
status: generated
---

# What happens when: Connect Teams so Clavia can hear asks there

Action `legal-intake-settings.connect-teams`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-teams.md](../part-9-settings/legal-intake-settings/connect-teams.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `actor.legal-admin`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin connects the company's Microsoft Teams, so the app hears its three ways in: a mention of Clavia in a channel or chat, legal's own Teams channel, and a person's 1:1 chat with Clavia (feat.intake-channels.scope.the-three-in-teams, settled on 2026-11-25). What more the connection asks for was settled on 2026-11-25
(dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed). The same day Nishtha Sharma put
Teams' channel of legal's own on Slack's rules, and took the Request legal tab and its pinned post
out, as Slack has none (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab). Clavia posts and pins no post, and makes and names no channel.

(from [part-9-settings/legal-intake-settings/connect-teams.md](../part-9-settings/legal-intake-settings/connect-teams.md))

## 2. Rules it follows

#### legal-intake-settings.connect-teams.r.listens-only-where-connected · It listens only while Teams is connected, and says so on Settings when it is not
**While** Teams is unconnected, **the system shall** hear nothing from it, and its Connectors row reads Not connected.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.not-connected: Given nobody has connected Teams. When Priya asks legal through Teams. Then nothing is noticed and nothing comes back; Settings › Connectors shows Teams as Not connected, with Ask your admin to set this up.; read back: after an admin connects Teams, Priya's next ask is noticed; the old one is not.

#### legal-intake-settings.connect-teams.r.what-the-app-may-read · Connecting Teams gives the app only what the doorways need
**When** Teams is connected, **the system shall** be granted the channel and chat messages it is put in, each channel's members and their emails, and no more.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.what-is-granted: Given Lena, a legal admin, connects Teams on the platform. When the platform shows what the app asks to read. Then it lists the messages of channels and chats it is in, the member list of a channel, and a member's email, and nothing else; read back: Settings › Connectors shows Teams as Connected.

#### legal-intake-settings.connect-teams.r.the-grant-for-the-chat-tab-and-feed · What more connecting Teams asks for: the 1:1 chat, legal's own channel, the form, files and the Activity feed, and no tab
**When** Teams is connected, **the system shall** also be granted the 1:1 chat with Clavia and its prompt starters, reading every message of legal's own Teams channel and replying there, the request form Clavia opens from its two options, reading files in its conversations, and sending Activity feed items, and **shall not** be granted a tab, pinning, or anything more.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.the-wider-teams-grant: Given Lena, a legal admin, connects Teams on the platform. When the platform shows what Clavia's Teams app asks for. Then it lists the 1:1 chat, the messages of legal's own channel and replying there, the request form, reading files in its conversations, and sending Activity feed items, and nothing more; it lists no tab and no pinning; read back: Settings › Connectors shows Teams as Connected, and no Teams channel shows a Request legal tab.

#### legal-intake-settings.connect-teams.r.which-channel-gets-the-tab · The app offers no Request legal tab
**When** Teams is connected, **the system shall not** offer a Request legal tab or put one in any Teams channel; the request form inside Teams opens from Clavia's two options (legal-request.open-teams-form).
- Status: decided.
- Example legal-intake-settings.connect-teams.x.the-wider-teams-grant: Given Lena, a legal admin, connects Teams on the platform. When the platform shows what Clavia's Teams app asks for. Then it lists the 1:1 chat, the messages of legal's own channel and replying there, the request form, reading files in its conversations, and sending Activity feed items, and nothing more; it lists no tab and no pinning; read back: Settings › Connectors shows Teams as Connected, and no Teams channel shows a Request legal tab.

#### legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post · Exactly one channel of legal's own in Teams, and Clavia posts and pins no post
**When** Teams is connected, **the system shall** hold exactly one channel of legal's own for the Teams organisation, as for Slack, and **shall not** write, post or pin any post about asking legal in a Teams channel.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.the-pinned-post-and-how-many: Given Lena, a legal admin, connects Teams. When she names legal's own Teams channel. Then she names exactly one channel, Contracts desk, and no second one is held; Clavia posts nothing in Contracts desk and pins nothing; read back: Contracts desk has no post and no pin from Clavia, and no Request legal tab.

#### legal-intake-settings.connect-teams.r.which-channel-is-legals-own · A Legal Admin names legal's own Teams channel when Teams is connected
**When** Teams is connected, **the system shall** know legal's own Teams channel from the one channel a Legal Admin names then, so every run reads the same channel as legal's, and **shall not** make or name a channel itself.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.naming-legals-own-teams-channel: Given Lena, a legal admin, connects Teams; the organisation already has a channel named Contracts desk. When Lena names Contracts desk as legal's own Teams channel. Then Contracts desk is the one channel every run reads as legal's, and Clavia made no channel and renamed none; read back: Omar's line "thanks all" in Contracts desk gets one reply from Clavia, "Was this for legal?", and a line with no tag of Clavia in any other channel gets none.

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
- **deleted-link**: [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only while Teams is connected, and says so on Settings when it is not (decided).
- **empty-input**: n/a, the admin picks the workspace on the platform's own page.
- **outside**: [legal-intake-settings.connect-teams.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-teams.md) · Connecting Teams gives the app only what the doorways need (decided).
- **outside-must-not-hold**: n/a, connecting sends nothing to people.
- **outside-value**: [legal-intake-settings.connect-teams.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-teams.md) · Connecting Teams gives the app only what the doorways need (decided).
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

- [q.legal-intake-settings-how-many-teams-channels-and-the-pinned-post](../part-9-settings/legal-intake-settings/connect-teams.md) (one-way door, answered): You said a Legal Admin decides legal's own Teams channel and its name, and the app gives the means to add the Request legal tab to it. How many such channels may there be, and does Clavia post and pin the post that links to the form when the tab is added? If no answer: wait.
- [q.legal-intake-settings-the-teams-grant-for-the-chat-tab-and-feed](../part-9-settings/legal-intake-settings/connect-teams.md) (one-way door, answered): Connecting Teams today asks only for what a mention needs. The 1:1 chat with its prompt starters, the Request legal tab and its form, the pinned post, files in replies and the Activity feed need more. May connecting Teams ask for it? If no answer: wait.
- [q.legal-intake-settings-which-teams-channel-is-legals-own](../part-9-settings/legal-intake-settings/connect-teams.md) (one-way door, answered): On 2026-11-25 you made Teams' Legal requests channel a channel of legal's own, where every message gets a reply from Clavia asking whether it was for legal. For Slack there is exactly one such channel, named by a Legal Admin when Slack is connected. Which Teams channel is it, who names it, and how many may there be? If no answer: wait.
- [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named. If no answer: wait.
- [q.legal-intake-settings-which-channel-gets-the-request-legal-tab](../part-9-settings/legal-intake-settings/connect-teams.md) (two-way door, answered): Her Teams request puts the Request legal tab and a pinned post in "the Legal requests channel". Which channel is that, and who sets the tab and the post up? If no answer: a legal admin picks the channel when connecting Teams, and Clavia adds the tab and pins its post there.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

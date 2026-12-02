---
id: book.answer-legal-intake-settings-connect-teams
kind: generated
title: What happens when someone does this: Set up a Teams plugin so Clavia can hear asks there
status: generated
---

# What happens when: Set up a Teams plugin so Clavia can hear asks there

Action `legal-intake-settings.connect-teams`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-teams.md](../part-9-settings/legal-intake-settings/connect-teams.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Finish, at Choose how people reach Clavia" on Settings (ours: not built yet. The last step of a Teams setup); Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `screen.settings.plugin-setup-teams-finish`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin sets up a Microsoft Teams plugin from Settings ›
Plugins. Teams needs two connections, a Microsoft account and an Azure Bot, and setup walks through
both in six steps, in the order her Settings PRD of that day sets out. Finish makes the plugin
Live; it hears only what its admin's switches allow (dec.2026-12-02.three-ways-to-reach-clavia).
What the connection asks for was settled on 2026-11-25
(dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed). The Request legal tab and the
pinned post stay out, and Clavia makes and names no channel. Exactly one channel of legal's own gave
way on 2026-12-02 to any number of dedicated channels, or none.

(from [part-9-settings/legal-intake-settings/connect-teams.md](../part-9-settings/legal-intake-settings/connect-teams.md))

## 2. Rules it follows

#### legal-intake-settings.connect-teams.r.listens-only-where-connected · It listens only where a Teams plugin is Live
**While** no Teams plugin is Live, **the system shall** hear nothing from Teams; its stopped plugins read Disconnected on the list, which never shows a Teams setup left unfinished.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.not-connected: Given no Teams plugin was ever set up. When Omar tags Clavia in a Teams channel, and Lena opens Plugins. Then nothing is heard and Omar gets no reply; Plugins has no Teams row; read back: + New plugin offers Microsoft Teams.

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

#### legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post · Any number of dedicated Teams channels, or none, and Clavia posts and pins no post
**When** a Teams plugin is Live, **the system shall** hear the dedicated channels its legal admin picked, any number of them or none, and **shall not** write, post or pin any post about asking legal in a Teams channel.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.the-pinned-post-and-how-many: Given Teams is Live with Dedicated channels off. When Omar writes in Legal requests without a tag. Then nothing is heard, as no channel is dedicated; Clavia posts and pins nothing in any Teams channel; read back: Lena turns Dedicated channels on with Legal requests, and the next line there is asked about.

#### legal-intake-settings.connect-teams.r.which-channel-is-legals-own · A legal admin picks the dedicated Teams channels, and Clavia makes none
**When** a legal admin turns Dedicated channels on for a Teams plugin, **the system shall** hear the channels they pick in its picker as legal's own Teams channels, and **shall not** make or name a channel itself.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.naming-legals-own-teams-channel: Given Teams is Live. When Lena turns Dedicated channels on and picks Legal requests and Contracts desk. Then a line in either channel without a tag gets Clavia's ask whether it was for legal; Clavia creates no channel; read back: the plugin page lists both channels as chips.

#### legal-intake-settings.connect-teams.r.the-six-steps · Teams setup is six steps, signing in with Microsoft and adding an Azure Bot
**When** a legal admin sets up Teams, **the system shall** show six steps: Download the Clavia app, as for Slack, for the Teams app; Register an app for Microsoft Teams, with Read the setup guide ↗ and I've registered the app; Sign in with Microsoft, Use the Microsoft 365 admin account for your organisation., which completes on its own once the sign-in succeeds; Add your app credentials, with Open Azure portal, opening the Azure Bot create page in a new tab, and Add app credentials, opening the Azure Bot form; Add the messaging endpoint, with the endpoint read-only and a copy button and I've added the endpoint; and Choose how people reach Clavia, with the three switches and Finish, as for Slack.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.lena-sets-up-teams: Given Lena is a legal admin; the Teams app is installed for her on Get App & Extension. When Lena adds Microsoft Teams; setup opens on step 2; she presses I've registered the app, signs in as grace@lumen.law after first typing grace@, adds the Azure Bot with Single tenant and its Tenant ID, copies the endpoint, presses I've added the endpoint, and Finish. Then grace@ is refused with Enter a valid email address; step 3 sums up Signed in as grace@lumen.law; Save stays greyed until Tenant ID is filled; read back: Plugins lists Microsoft Teams, Live, and the toast Clavia is live in Microsoft Teams showed.

#### legal-intake-settings.connect-teams.r.the-microsoft-sign-in · The Microsoft sign-in takes the admin's email
**When** a legal admin presses Sign in with Microsoft, **the system shall** open Sign in with your Microsoft 365 admin account, Clavia asks to read and send messages in Teams for your organisation., with an Email box, refuse an invalid address with Enter a valid email address, return to the steps on Cancel, and sum the step up as Signed in as and the address once it succeeds.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.lena-sets-up-teams: Given Lena is a legal admin; the Teams app is installed for her on Get App & Extension. When Lena adds Microsoft Teams; setup opens on step 2; she presses I've registered the app, signs in as grace@lumen.law after first typing grace@, adds the Azure Bot with Single tenant and its Tenant ID, copies the endpoint, presses I've added the endpoint, and Finish. Then grace@ is refused with Enter a valid email address; step 3 sums up Signed in as grace@lumen.law; Save stays greyed until Tenant ID is filled; read back: Plugins lists Microsoft Teams, Live, and the toast Clavia is live in Microsoft Teams showed.

#### legal-intake-settings.connect-teams.r.the-azure-bot-form · The Azure Bot form takes a name, the app type, the App ID, a client secret and, for Single tenant, the Tenant ID
**When** a legal admin presses Add app credentials, **the system shall** show New Azure Bot connection with Connection name, App type (Single tenant, picked first, or Multi tenant), Microsoft App ID, Client secret (hidden, with show and hide) and, for Single tenant only, Tenant ID, each with its help line, keep Save greyed until every field shown is filled, and after Save show Add this URL to your Azure bot with the messaging endpoint, a copy button, ‹ Back to details and Done, which returns to setup on step 5.
- Status: decided.
- Example legal-intake-settings.connect-teams.x.lena-sets-up-teams: Given Lena is a legal admin; the Teams app is installed for her on Get App & Extension. When Lena adds Microsoft Teams; setup opens on step 2; she presses I've registered the app, signs in as grace@lumen.law after first typing grace@, adds the Azure Bot with Single tenant and its Tenant ID, copies the endpoint, presses I've added the endpoint, and Finish. Then grace@ is refused with Enter a valid email address; step 3 sums up Signed in as grace@lumen.law; Save stays greyed until Tenant ID is filled; read back: Plugins lists Microsoft Teams, Live, and the toast Clavia is live in Microsoft Teams showed.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so](../part-9-settings/legal-intake-settings/connect-slack.md) · A plugin is Live or Disconnected, with Connecting… or Refreshing… while it works (decided).
- **copy**: n/a, a connection is never copied.
- **deleted-link**: [legal-intake-settings.connect-teams.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-teams.md) · It listens only where a Teams plugin is Live (decided).
- **empty-input**: [legal-intake-settings.connect-teams.r.the-azure-bot-form](../part-9-settings/legal-intake-settings/connect-teams.md) · The Azure Bot form takes a name, the app type, the App ID, a client secret and, for Single tenant, the Tenant ID (decided).
- **input-while-busy**: [legal-plugin.add.r.how-the-steps-behave](../part-9-settings/legal-plugin/add.md) · Every setup is numbered steps, done ones ticked with a summary, moving forward only by each step's own button (decided).
- **outside**: [legal-intake-settings.connect-teams.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-teams.md) · Connecting Teams gives the app only what the doorways need (decided).
- **outside-must-not-hold**: [legal-intake-settings.connect-teams.r.the-azure-bot-form](../part-9-settings/legal-intake-settings/connect-teams.md) · The Azure Bot form takes a name, the app type, the App ID, a client secret and, for Single tenant, the Tenant ID (decided).
- **outside-value**: [legal-intake-settings.connect-teams.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-teams.md) · Connecting Teams gives the app only what the doorways need (decided).
- **part-done**: n/a, it writes nothing of the app's.
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **server-check**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **time**: n/a, a plugin holds until a legal admin disconnects it.
- **who-may**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so](../part-9-settings/legal-intake-settings/connect-slack.md) · A plugin is Live or Disconnected, with Connecting… or Refreshing… while it works (decided).
- [legal-plugin.add.r.how-the-steps-behave](../part-9-settings/legal-plugin/add.md) · Every setup is numbered steps, done ones ticked with a summary, moving forward only by each step's own button (decided).
- [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 10. Open questions on the way

- [q.legal-intake-settings-how-many-teams-channels-and-the-pinned-post](../part-9-settings/legal-intake-settings/connect-teams.md) (one-way door, answered): You said a Legal Admin decides legal's own Teams channel and its name, and the app gives the means to add the Request legal tab to it. How many such channels may there be, and does Clavia post and pin the post that links to the form when the tab is added? If no answer: wait.
- [q.legal-intake-settings-the-teams-grant-for-the-chat-tab-and-feed](../part-9-settings/legal-intake-settings/connect-teams.md) (one-way door, answered): Connecting Teams today asks only for what a mention needs. The 1:1 chat with its prompt starters, the Request legal tab and its form, the pinned post, files in replies and the Activity feed need more. May connecting Teams ask for it? If no answer: wait.
- [q.legal-intake-settings-which-teams-channel-is-legals-own](../part-9-settings/legal-intake-settings/connect-teams.md) (one-way door, answered): On 2026-11-25 you made Teams' Legal requests channel a channel of legal's own, where every message gets a reply from Clavia asking whether it was for legal. For Slack there is exactly one such channel, named by a Legal Admin when Slack is connected. Which Teams channel is it, who names it, and how many may there be? If no answer: wait.
- [q.legal-intake-settings-which-channel-gets-the-request-legal-tab](../part-9-settings/legal-intake-settings/connect-teams.md) (two-way door, answered): Her Teams request puts the Request legal tab and a pinned post in "the Legal requests channel". Which channel is that, and who sets the tab and the post up? If no answer: a legal admin picks the channel when connecting Teams, and Clavia adds the tab and pins its post there.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

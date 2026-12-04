---
id: book.answer-legal-intake-settings-connect-slack
kind: generated
title: What happens when someone does this: Set up a Slack plugin so Clavia can hear asks there
status: generated
---

# What happens when: Set up a Slack plugin so Clavia can hear asks there

Action `legal-intake-settings.connect-slack`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-slack.md](../part-9-settings/legal-intake-settings/connect-slack.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Finish, at Choose how people reach Clavia" on Settings (ours: not built yet. The last step of a Slack setup); Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `screen.settings.plugin-setup-slack-finish`.
- **Its own rules:** 17 (14 decided, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin sets up a Slack plugin from Settings › Plugins
(legal-plugin.add): Set up Slack 2, four steps in one dialog, as Nishtha Sharma's Settings PRD of
2026-12-02 gives them. Finish makes the plugin Live. There may be several Slack plugins
(dec.2026-12-02.several-plugins-of-one-kind), each hearing the ways in its legal admin switched on
(dec.2026-12-02.three-ways-to-reach-clavia). Until 2026-12-02 one Slack workspace was connected
from a Channels tab or a Deployments screen; Plugins replaces both (dec.2026-12-02.plugins-under-connections).

(from [part-9-settings/legal-intake-settings/connect-slack.md](../part-9-settings/legal-intake-settings/connect-slack.md))

## 2. Rules it follows

#### legal-intake-settings.connect-slack.r.listens-only-where-connected · It listens only where a Slack plugin is Live
**While** no Slack plugin is Live on a workspace, **the system shall** notice nothing there; Plugins shows a Disconnected plugin as Disconnected, and has no row for one whose setup never finished.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.slack-not-connected: Given no Slack plugin was ever set up; Grace closed a Slack setup at step 2. When Omar tags Clavia in a Slack channel, and Lena opens Plugins. Then nothing is noticed and Omar gets no reply; Plugins has no Slack row; read back: + New plugin still offers Slack.

#### legal-intake-settings.connect-slack.r.what-the-app-may-read · Connecting Slack gives the app what the doorways, the form and files need, and nothing more
**When** Slack is connected, **the system shall** ask the workspace for the messages that tag it, its dedicated channels, its own direct messages, a channel's member list and a member's profile email, and the four grants of legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant, and for nothing more.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.what-is-granted: Given Lena, a legal admin, connects Slack on the platform. When the platform shows what the app asks to read. Then it lists the messages that tag it, the messages of legal's own channel, its own direct messages, the member list of a channel, and a member's profile email, and nothing else; read back: the place where channels are connected shows Slack as Connected.

#### legal-intake-settings.connect-slack.r.which-channel-is-legals-own · Legal's own channels are the dedicated channels of a live plugin
**The system shall** treat as legal's own channels the dedicated channels of every live Slack or Teams plugin whose Dedicated channels switch is on, any number of them or none, so every run reads the same channels as legal's.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.lena-names-ask-legal: Given Slack is Live with Dedicated channels on and #ask-legal and #deal-desk picked; Slack 2 is Live with Dedicated channels off. When Omar writes in #deal-desk without tagging Clavia. Then Clavia asks in a thread whether it was for legal, as in any dedicated channel; read back: a line in a channel of Slack 2 with no tag gets nothing.

#### legal-intake-settings.connect-slack.r.where-it-is-connected · Slack is set up from Settings › Plugins, by a legal admin only
**The system shall** offer the setting up of Slack only from New plugin on Settings › Plugins, under Connections, shown to legal admins only, and refuse it on the server for anyone else (legal-plugin.r.only-a-legal-admin).
- Status: decided.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin presses Finish on a Slack setup, **the system shall** deploy Clavia to the picked connection, save the deployment record that joins Clavia, the connection and the listener, and show the plugin Live only once the listener reads as live. A second press while it runs starts nothing new.
- Status: unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste · After Create, the connection form gives the two request URLs to paste in Slack
**When** a legal admin presses Create on a new Slack connection, **the system shall** show, in the same dialog, Add these URLs to your Slack app, Paste them under Interactivity & Shortcuts and Event Subscriptions., the Interactivity request URL and the Event subscriptions request URL, each read-only with a copy button, ‹ Back to details, which returns to the details with their values kept and saves the same connection again rather than a second one, and Done, which returns to setup on step 4 with the new connection picked.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks · The last step chooses how people reach Clavia, and Finish makes the plugin Live
**When** a legal admin reaches step 4, Choose how people reach Clavia, Pick one or more ways your team can send requests in Slack., **the system shall** offer the three switches of legal-plugin.set-reach.r.three-switches; and **when** Finish is pressed with at least one on, **the system shall** close setup, store the plugin Live with that legal admin as Created by, add it to the list, and show the toast Clavia is live in {Plugin name}.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.the-connection-form · A new Slack connection takes a name and four secrets, and Create waits for all five
**When** a legal admin presses + Create new connection, **the system shall** show Connection name, prefilled Clavia — Slack connection, and Bot Token, User Token, Client Secret and Signing Secret, each secret hidden with show and hide and each with its help line, keep Create greyed until every field has a value, and return to the steps on Cancel; and **when** Create is pressed, **the system shall** make the Slack connection from them and hold the Signing Secret on it.
- Status: decided; open: q.legal-intake-settings-slack-the-shortcut-callback-ids.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.the-reply-switches · The four reply switches are fixed on and not shown
**When** Clavia is deployed to a Slack plugin, **the system shall** set its four reply switches on (reply within thread, thinking shown as emoji, chain of thought deleted, citations shown) and show them to nobody.
- Status: decided; answered: q.legal-intake-settings-slack-reply-switches.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.which-version-runs · Clavia's newest version answers in Slack, Teams and email
**The system shall** run, in every live Slack, Teams, Gmail and Outlook plugin, Clavia's newest version, the same one the app's chat runs.
- Status: decided; answered: q.legal-intake-settings-which-agent-version-a-channel-runs.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so · A plugin is Live or Disconnected, with Connecting… or Refreshing… while it works
**While** a plugin is being connected or refreshed, **the system shall** show Connecting… or Refreshing… with a spinner in place of the header's buttons; and **the system shall** show every plugin as Live or Disconnected only, a Disconnected one with one quiet line under its header saying Clavia isn't working there and to Re-authorize to turn it back on with the same settings, and no coloured banner.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.the-bot-token-is-refused: Given Slack is Live; its bot token was revoked in Slack. When Lena presses Refresh connection on Slack. Then the header shows Refreshing… with a spinner, then Slack turns Disconnected with Re-authorize and its quiet line; read back: Plugins shows Slack as Disconnected, with no Paused or Failed word.

#### legal-intake-settings.connect-slack.r.the-first-step · Slack setup is four steps: the Clavia app, the Slack app, a connection, and the ways in
**When** a legal admin sets up Slack, **the system shall** show Set up Slack 2 with four steps: Download the Clavia app (Install it from Settings › Get App & Extension., with Open Get App & Extension, which closes the dialog and opens that page, and I've installed it), Create an app in your Slack workspace (with Read the setup guide ↗, opening the guide in a new tab once it exists, and I've created the app), Choose a Slack connection, and Choose how people reach Clavia.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret · The request URL given to paste in Slack holds no secret and no internal address
**The system shall** give, as Slack's request URL, only the address the platform's webhook-url call returns for the connection, as q.legal-intake-settings-slack-request-url-what-it-holds settles, and never a token or an address Slack cannot reach.
- Status: unknown; open: q.legal-intake-settings-slack-request-url-what-it-holds.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused · A call on a Slack request URL is checked against the connection's Signing Secret, and an unsigned one is refused
**When** a call arrives on a Slack plugin's Interactivity or Event subscriptions request URL, **the system shall** check its signature against the Signing Secret held on that connection, carry the call out only when the signature holds, and refuse it otherwise, raising nothing and changing nothing on any request.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.an-unsigned-press-is-refused: Given Lena connected Slack and pasted its Interactivity request URL into Slack; the connection holds the workspace's Signing Secret. When somebody who is not Slack posts to that URL a payload shaped like a press on Clavia's Send to legal button, carrying no signature. Then the call is refused on the server, nothing is raised and no request is changed; a press that does carry Slack's signature is carried out as before; read back: the Intake list holds no new request, and the request named in the payload is as it was.

#### legal-intake-settings.connect-slack.r.one-deployment-per-channel · Step 3 offers every Slack connection on the tenant, one already in use too
**When** a legal admin reaches step 3, Choose a Slack connection, Use one of your existing Slack connections, or create a new one., **the system shall** list the tenant's Slack connections as a radio list with the first picked, with Use this connection and + Create new connection, a connection another live plugin uses included (legal-plugin.r.a-connection-may-serve-several), summing the step up as Using and the connection's name; and with none, say You don't have any Slack connections yet. Create one to continue. with + Create new connection.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her. When Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish. Then Create stays greyed until the fifth field is filled; page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons; after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena; read back: Slack's page shows its ways in as she left them.

#### legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant · Connecting Slack also gives the app the create shortcut, the form, and posting files
**When** Slack is connected, **the system shall** also ask the workspace for the create shortcut, for presses on the app's messages, for reading files in its joined threads, and for posting files, and for nothing more.
- Status: decided; answered: q.legal-intake-settings-the-slack-grant-for-the-form-and-files.
- Example legal-intake-settings.connect-slack.x.the-wider-grant: Given Lena, a Legal Admin, connects the company's Slack workspace. When Slack shows the list of what the app asks for. Then the list holds, beside what the doorways need, the create shortcut for the request form, presses on the app's messages, reading files in its threads, and posting files; read back: in Slack, Priya finds Clavia's request form under the create shortcut.

#### legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted · Hearing an edit of a message asks the workspace for nothing more
**When** Slack is connected, **the system shall** hear an edit of a message that raised a request through the message events already asked for, and ask the workspace for nothing more, as the open question confirms.
- Status: unknown; open: q.legal-intake-settings-slack-edits-on-the-granted-events.
- Example legal-intake-settings.connect-slack.x.an-edit-needs-no-more: Given Lena connected Slack with the four bot events, and RQ-2310 was raised from Dev's message in #sales-deals. When Dev edits that message. Then Clavia hears the edit and sends Dev the edit note (q.legal-intake-settings-slack-edits-on-the-granted-events, recommended - with no further grant); read back: Slack's list of what the app asks for is the same as before.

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
- **deleted-link**: [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only where a Slack plugin is Live (decided).
- **empty-input**: [legal-intake-settings.connect-slack.r.the-first-step](../part-9-settings/legal-intake-settings/connect-slack.md) · Slack setup is four steps: the Clavia app, the Slack app, a connection, and the ways in (decided).
- **input-while-busy**: [legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made).
- **outside**: [legal-intake-settings.connect-slack.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack gives the app what the doorways, the form and files need, and nothing more (decided).
- **outside-must-not-hold**: [legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret](../part-9-settings/legal-intake-settings/connect-slack.md) · The request URL given to paste in Slack holds no secret and no internal address (unknown; open: q.legal-intake-settings-slack-request-url-what-it-holds).
- **outside-value**: [legal-intake-settings.connect-slack.r.the-reply-switches](../part-9-settings/legal-intake-settings/connect-slack.md) · The four reply switches are fixed on and not shown (decided; answered: q.legal-intake-settings-slack-reply-switches).
- **part-done**: [legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made).
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [legal-intake-settings.connect-slack.r.one-deployment-per-channel](../part-9-settings/legal-intake-settings/connect-slack.md) · Step 3 offers every Slack connection on the tenant, one already in use too (decided).
- **server-check**: [legal-intake-settings.connect-slack.r.where-it-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · Slack is set up from Settings › Plugins, by a legal admin only (decided).
- **time**: n/a, a plugin holds until a legal admin disconnects it.
- **who-may**: [legal-intake-settings.connect-slack.r.where-it-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · Slack is set up from Settings › Plugins, by a legal admin only (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-intake-settings-one-deployment-per-channel](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): What happens when a channel already has a deployment of Clavia? Two legal admins may finish Connect in two tabs, a lost answer may be retried, and QA already has a Clavia Slack deployment made on the platform. Two listeners on one workspace or mailbox answer every ask twice, to real people. If no answer: wait.
- [q.legal-intake-settings-resume-or-retry](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): What can a legal admin do from a paused or a failed channel, in the app? No source draws a button for it. Turning a paused channel back on restarts Clavia answering real people, and who may do it is a permission. If no answer: wait.
- [q.legal-intake-settings-slack-doorways-switchable](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): May a legal admin turn Slack's doorways on and off? On 2026-11-20 you settled five doorways and exactly one channel of legal's own. The design adds a step, Choose how people reach Clavia, with Direct messages, @Mentions and Dedicated channels as boxes to tick, and any number of dedicated channels. Nothing on the platform switches a doorway today: which messages arrive is set by the events the admin adds in Slack. If no answer: wait.
- [q.legal-intake-settings-slack-reply-switches](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): The platform's Slack deployment has four switches, and each one changes what Clavia posts to real people in Slack - reply within thread, show thinking as emoji reactions, delete chain of thought messages, show citations. All four are on in QA today. Does the admin see them? If no answer: wait.
- [q.legal-intake-settings-slack-request-url-what-it-holds](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): The request URL the admin pastes into Slack is the platform's webhook address with the trigger automation's id (/api/slack/workflow/connections/data/<automation id>/1, seen on QA 2026-11-21), so every new deploy gives a new URL to paste again. Is that address the one Slack must reach on every environment, never an internal or test host, and does it carry nothing that lets someone else post as the connection? If no answer: wait.
- [q.legal-intake-settings-slack-the-connection-holds-the-signing-secret](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): The request URLs a legal admin pastes into Slack are reachable addresses that hold no secret (legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret), and nothing in the book checks that a call arriving on one really came from Slack. The connection form takes a Client Secret, which is Slack's OAuth credential and cannot verify a request signature. Does the form also take the workspace's Signing Secret? If no answer: wait.
- [q.legal-intake-settings-slack-what-clavia-may-read](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): What may Clavia read in a Slack workspace? This page said the messages that tag it or legal's group, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and nothing more. On 2026-11-20 you narrowed the doorways to a mention of Clavia only. The backend note's Slack app asks for more - files:read, reactions:write, the full history of public and private channels and direct messages, and channels:join - so Clavia could read files and every message of every channel it is in. If no answer: wait.
- [q.legal-intake-settings-the-slack-grant-for-the-form-and-files](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Connecting Slack asks the workspace for what the doorways need and nothing more. The Slack request form, Clavia's buttons, files coming in from replies and files posted with updates each need a further grant from the workspace (a shortcut, presses on the app's messages, reading files, posting files). Does connecting Slack ask for them? If no answer: wait.
- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-intake-settings-where-slack-tokens-are-held](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): The design's step Add your tokens has Save tokens, and the connection is made only at Finish setup. What does Save tokens do, and where are the bot token and the user token held until then? They are secrets that let anyone act as the Slack app. If no answer: wait.
- [q.legal-intake-settings-which-agent-version-a-channel-runs](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Which version of Clavia answers people in Slack and Gmail? QA's Clavia Slack runs Clavia's newest draft (agent version -1), so a change to Clavia's instructions reaches the channels at once. The platform can instead pin one published version. If no answer: wait.
- [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named. If no answer: wait.
- [q.legal-request-channel-which-is-legals-own](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Which Slack channel is legal's own, who names it, and how many may there be? Settings is open to anyone signed in, and every line in that channel gets a reply from Clavia. If no answer: wait.
- [q.legal-intake-settings-a-paused-or-failed-channel](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, answered): What words does a channel show while it is being connected, when it is paused, and when it failed? The design draws only not connected and live. The platform leaves a new listener paused until its record turns it on, and a token can be refused. This asks the words only; what a legal admin can do from a paused or failed channel is q.legal-intake-settings-resume-or-retry. If no answer: Connecting… while it runs, Paused, and Failed with the reason.
- [q.legal-intake-settings-how-a-channel-connection-is-made](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): How does the app make the Slack and Gmail connections? The backend note opens the platform's connect page in a popup (/runtime-auth/new/slack) and takes the connection's id from its message. The design asks for the bot and user tokens on the app's own screen, which needs a call that makes a connection from them, and the note names none. Where the tokens are held meanwhile is q.legal-intake-settings-where-slack-tokens-are-held, a one-way door of its own; this one stays two-way because its default, the popup, never puts a token in the app. If no answer: the platform's popup, opened from the set-up, for both channels.
- [q.legal-intake-settings-slack-edits-on-the-granted-events](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): To answer an edit of a Slack message that raised a request, the app must hear the edit. Does Slack send it on the message events already asked for (for channels, private channels and direct messages), in every place a request can be raised, and can the private note be sent with the grants already asked for? If no answer: yes: the edit comes on the events already asked for, and nothing more is asked.
- [q.legal-intake-settings-slack-first-step](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, answered): The design's Slack set-up starts with Download the Clavia app, from Settings › Get App & Extension. That tab holds only the Word add-in since Atlas LB-629, and Slack needs nothing installed from the app. What is this step? If no answer: drop it: the set-up starts with making the Slack app.
- [q.legal-intake-settings-slack-request-url-step](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, answered): Where does the step that gives Slack's request URL go? Slack sends nothing until the admin pastes it under Event Subscriptions and adds the four bot events. The design has no such step. If no answer: a step after the tokens, with the URL, a copy button and the paste steps, and I've pasted it.
- [q.legal-intake-settings-slack-the-shortcut-callback-ids](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): To register Clavia's two Slack shortcuts, the Create request shortcut and the Send to legal message shortcut, a legal admin types a Callback ID for each into Slack's own app console. Nothing in the book shows those two ids. Where are they shown? If no answer: on page 2, beside the two request URLs, each read-only with a copy button, under the same Add these URLs to your Slack app step.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

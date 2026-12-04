---
id: legal-intake-settings.connect-teams
kind: action
thing: legal-intake-settings
verb: domain
title: Set up a Teams plugin so Clavia can hear asks there
feature: feat.intake-channels.scope.plugin-setup
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-setup-teams-finish]
started_by: []
touches: []
writes_fields: [legal-plugin.f.status, legal-plugin.f.connection, legal-plugin.f.reach, legal-plugin.f.channels, legal-plugin.f.created-by, legal-plugin.f.set-up-at, legal-plugin.f.urls]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Set up a Teams plugin so Clavia can hear asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-teams.md](../../answers/legal-intake-settings-connect-teams.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin sets up a Microsoft Teams plugin from Settings ›
Plugins. Teams needs two connections, a Microsoft account and an Azure Bot, and setup walks through
both in six steps, in the order her Settings PRD of that day sets out. Finish makes the plugin
Live; it hears only what its admin's switches allow (dec.2026-12-02.three-ways-to-reach-clavia).
What the connection asks for was settled on 2026-11-25
(dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed). The Request legal tab and the
pinned post stay out, and Clavia makes and names no channel. Exactly one channel of legal's own gave
way on 2026-12-02 to any number of dedicated channels, or none.

## 2. Rules

#### legal-intake-settings.connect-teams.r.listens-only-where-connected · It listens only where a Teams plugin is Live
**While** no Teams plugin is Live, **the system shall** hear nothing from Teams; its stopped plugins read Disconnected on the list, which never shows a Teams setup left unfinished.

```rule
id: legal-intake-settings.connect-teams.r.listens-only-where-connected
ears: state
uses: [legal-plugin.f.status]
cases: [deleted-link]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-intake-settings.connect-teams.x.not-connected]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states"
  - pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)"
```

Until 2026-12-02 its Connectors row read Not connected; Teams is now a plugin on Settings › Plugins.

#### legal-intake-settings.connect-teams.r.what-the-app-may-read · Connecting Teams gives the app only what the doorways need
**When** Teams is connected, **the system shall** be granted the channel and chat messages it is put in, each channel's members and their emails, and no more.

```rule
id: legal-intake-settings.connect-teams.r.what-the-app-may-read
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-teams.x.what-is-granted]
proofs: []
sources:
  - pm:answers.md "Clavia must be able to see every channel where legal might be named, which is a wider connection than any other option needed"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
```

### Added on 2026-11-25: what the other Teams ways in need

#### legal-intake-settings.connect-teams.r.the-grant-for-the-chat-tab-and-feed · What more connecting Teams asks for: the 1:1 chat, legal's own channel, the form, files and the Activity feed, and no tab
**When** Teams is connected, **the system shall** also be granted the 1:1 chat with Clavia and its prompt starters, reading every message of legal's own Teams channel and replying there, the request form Clavia opens from its two options, reading files in its conversations, and sending Activity feed items, and **shall not** be granted a tab, pinning, or anything more.

```rule
id: legal-intake-settings.connect-teams.r.the-grant-for-the-chat-tab-and-feed
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-intake-settings.connect-teams.x.the-wider-teams-grant]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "A 1:1 chat with Clavia."
  - pm:request-2026-11-25-teams-intake.md "Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge."
  - pm:answers.md "connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more"
  - pm:request-2026-11-25-teams-intake.md "maybe just remove the teams tab workflow for creating request. It is getting confusing."
  - pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"
```

legal-intake-settings.connect-teams.r.what-the-app-may-read asked for what a mention needs and
nothing more. The 2026-11-25 request needs more, as the Slack form did
(dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant), and Nishtha Sharma allowed it on
2026-11-25 (dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed). The same day she took
the Request legal tab and its pinned post out (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab), so the tab and pinning, which that grant named,
are not asked for; reading and replying in legal's own Teams channel stay.

#### legal-intake-settings.connect-teams.r.which-channel-gets-the-tab · The app offers no Request legal tab
**When** Teams is connected, **the system shall not** offer a Request legal tab or put one in any Teams channel; the request form inside Teams opens from Clavia's two options (legal-request.open-teams-form).

```rule
id: legal-intake-settings.connect-teams.r.which-channel-gets-the-tab
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-intake-settings.connect-teams.x.the-wider-teams-grant]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "maybe just remove the teams tab workflow for creating request. It is getting confusing."
  - pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"
```

Her Teams request put a Request legal tab in a channel. On 2026-11-25 she took it out; Slack has no
tab either (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab).

#### legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post · Any number of dedicated Teams channels, or none, and Clavia posts and pins no post
**When** a Teams plugin is Live, **the system shall** hear the dedicated channels its legal admin picked, any number of them or none, and **shall not** write, post or pin any post about asking legal in a Teams channel.

```rule
id: legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post
ears: event
uses: [legal-request.f.where]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-intake-settings.connect-teams.x.the-pinned-post-and-how-many]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "Choose how people reach Clavia"
```

On 2026-11-25 she put Teams on Slack's rules: exactly one channel of legal's own
(dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab). Slack's rule changed on
2026-12-02 to any number of dedicated channels, and Teams follows it. No pinned post stays as she
ruled (dec.2026-11-28.teams-keeps-no-pinned-need-legal).

#### legal-intake-settings.connect-teams.r.which-channel-is-legals-own · A legal admin picks the dedicated Teams channels, and Clavia makes none
**When** a legal admin turns Dedicated channels on for a Teams plugin, **the system shall** hear the channels they pick in its picker as legal's own Teams channels, and **shall not** make or name a channel itself.

```rule
id: legal-intake-settings.connect-teams.r.which-channel-is-legals-own
ears: event
uses: [legal-request.f.where]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-intake-settings.connect-teams.x.naming-legals-own-teams-channel]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Clavia picks up every new message in the channels you choose"
  - pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)"
```

As for Slack (legal-intake-settings.connect-slack.r.which-channel-is-legals-own). What a message in
one gets is legal-request.read-channel-ask.r.legals-own-channel-asks-first.

#### legal-intake-settings.connect-teams.r.the-six-steps · Teams setup is six steps, signing in with Microsoft and adding an Azure Bot
**When** a legal admin sets up Teams, **the system shall** show six steps: Download the Clavia app, as for Slack, for the Teams app; Register an app for Microsoft Teams, with Read the setup guide ↗ and I've registered the app; Sign in with Microsoft, Use the Microsoft 365 admin account for your organisation., which completes on its own once the sign-in succeeds; Add your app credentials, with Open Azure portal, opening the Azure Bot create page in a new tab, and Add app credentials, opening the Azure Bot form; Add the messaging endpoint, with the endpoint read-only and a copy button and I've added the endpoint; and Choose how people reach Clavia, with the three switches and Finish, as for Slack.

```rule
id: legal-intake-settings.connect-teams.r.the-six-steps
ears: event
uses: [legal-plugin.f.connection, legal-plugin.f.urls, legal-plugin.f.reach]
cases: [outside, outside-value]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-intake-settings.connect-teams.x.lena-sets-up-teams]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Teams needs two connections — a Microsoft account (OAuth) and an Azure Bot — and setup walks through both in six steps in one dialog."
  - pm:request-2026-12-02-settings-plugins.md "Follow the setup guide to register the Clavia bot in Azure and add it to Teams."
  - pm:request-2026-12-02-settings-plugins.md "Use the Microsoft 365 admin account for your organisation."
  - pm:request-2026-12-02-settings-plugins.md "On success the step completes on its own."
  - pm:request-2026-12-02-settings-plugins.md "Open Azure portal opens the Azure Bot create page in a new tab."
  - pm:request-2026-12-02-settings-plugins.md "In your Azure bot, go to Configuration and paste this as the Messaging endpoint."
  - pm:request-2026-12-02-settings-plugins.md "I've added the endpoint moves on."
```

A new Teams plugin starts with no Microsoft account, so it always asks for the sign-in
(pm:request-2026-12-02-settings-plugins.md "A new Teams instance starts with no Microsoft account, so it always asks for sign-in.").

#### legal-intake-settings.connect-teams.r.the-microsoft-sign-in · The Microsoft sign-in takes the admin's email
**When** a legal admin presses Sign in with Microsoft, **the system shall** open Sign in with your Microsoft 365 admin account, Clavia asks to read and send messages in Teams for your organisation., with an Email box, refuse an invalid address with Enter a valid email address, return to the steps on Cancel, and sum the step up as Signed in as and the address once it succeeds.

```rule
id: legal-intake-settings.connect-teams.r.the-microsoft-sign-in
ears: event
uses: [legal-plugin.f.connection]
cases: [empty-input, outside-value]
states: []
level: edge
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-intake-settings.connect-teams.x.lena-sets-up-teams]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Sign in with your Microsoft 365 admin account"
  - pm:request-2026-12-02-settings-plugins.md "Clavia asks to read and send messages in Teams for your organisation."
  - pm:request-2026-12-02-settings-plugins.md "Continue with an invalid email"
```

#### legal-intake-settings.connect-teams.r.the-azure-bot-form · The Azure Bot form takes a name, the app type, the App ID, a client secret and, for Single tenant, the Tenant ID
**When** a legal admin presses Add app credentials, **the system shall** show New Azure Bot connection with Connection name, App type (Single tenant, picked first, or Multi tenant), Microsoft App ID, Client secret (hidden, with show and hide) and, for Single tenant only, Tenant ID, each with its help line, keep Save greyed until every field shown is filled, and after Save show Add this URL to your Azure bot with the messaging endpoint, a copy button, ‹ Back to details and Done, which returns to setup on step 5.

```rule
id: legal-intake-settings.connect-teams.r.the-azure-bot-form
ears: event
uses: [legal-plugin.f.connection, legal-plugin.f.urls]
cases: [empty-input, outside-must-not-hold]
states: []
level: edge
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-intake-settings.connect-teams.x.lena-sets-up-teams]
sources:
  - pm:request-2026-12-02-settings-plugins.md "New Azure Bot connection"
  - pm:request-2026-12-02-settings-plugins.md "Single tenant / Multi tenant (radio, Single tenant default)"
  - pm:request-2026-12-02-settings-plugins.md "Button is Save (not Create). Save stays greyed out until every required field shown is filled. Tenant ID counts only when Single tenant is selected."
  - pm:request-2026-12-02-settings-plugins.md "Paste it as the messaging endpoint under Settings › Configuration. Then add Microsoft Teams under Channels."
  - pm:request-2026-12-02-settings-plugins.md "Done returns to setup on step 5."
```

## 3. Examples

```example
id: legal-intake-settings.connect-teams.x.lena-sets-up-teams
rules: [legal-intake-settings.connect-teams.r.the-six-steps, legal-intake-settings.connect-teams.r.the-microsoft-sign-in, legal-intake-settings.connect-teams.r.the-azure-bot-form]
case: outside
states: []
given:
  - Lena is a legal admin; the Teams app is installed for her on Get App & Extension
when: Lena adds Microsoft Teams; setup opens on step 2; she presses I've registered the app, signs in as grace@lumen.law after first typing grace@, adds the Azure Bot with Single tenant and its Tenant ID, copies the endpoint, presses I've added the endpoint, and Finish
then:
  - grace@ is refused with Enter a valid email address
  - step 3 sums up Signed in as grace@lumen.law
  - Save stays greyed until Tenant ID is filled
  - read back: Plugins lists Microsoft Teams, Live, and the toast Clavia is live in Microsoft Teams showed
proof: none
```

```example
id: legal-intake-settings.connect-teams.x.not-connected
rules: [legal-intake-settings.connect-teams.r.listens-only-where-connected]
case: deleted-link
states: []
given:
  - no Teams plugin was ever set up
when: Omar tags Clavia in a Teams channel, and Lena opens Plugins
then:
  - nothing is heard and Omar gets no reply
  - Plugins has no Teams row
  - read back: + New plugin offers Microsoft Teams
proof: none
```

```example
id: legal-intake-settings.connect-teams.x.what-is-granted
rules: [legal-intake-settings.connect-teams.r.what-the-app-may-read]
case: outside
states: []
given:
  - Lena, a legal admin, connects Teams on the platform
when: the platform shows what the app asks to read
then:
  - it lists the messages of channels and chats it is in, the member list of a channel, and a member's email, and nothing else
  - read back: Settings › Connectors shows Teams as Connected
proof: none
```

```example
id: legal-intake-settings.connect-teams.x.the-wider-teams-grant
rules: [legal-intake-settings.connect-teams.r.the-grant-for-the-chat-tab-and-feed, legal-intake-settings.connect-teams.r.which-channel-gets-the-tab]
case: outside
states: []
given:
  - Lena, a legal admin, connects Teams on the platform
when: the platform shows what Clavia's Teams app asks for
then:
  - it lists the 1:1 chat, the messages of legal's own channel and replying there, the request form, reading files in its conversations, and sending Activity feed items, and nothing more
  - it lists no tab and no pinning
  - read back: Settings › Connectors shows Teams as Connected, and no Teams channel shows a Request legal tab
proof: none
```

```example
id: legal-intake-settings.connect-teams.x.naming-legals-own-teams-channel
rules: [legal-intake-settings.connect-teams.r.which-channel-is-legals-own]
case: who-may
states: []
given:
  - Teams is Live
when: Lena turns Dedicated channels on and picks Legal requests and Contracts desk
then:
  - a line in either channel without a tag gets Clavia's ask whether it was for legal
  - Clavia creates no channel
  - read back: the plugin page lists both channels as chips
proof: none
```

```example
id: legal-intake-settings.connect-teams.x.the-pinned-post-and-how-many
rules: [legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post]
case: who-may
states: []
given:
  - Teams is Live with Dedicated channels off
when: Omar writes in Legal requests without a tag
then:
  - nothing is heard, as no channel is dedicated
  - Clavia posts and pins nothing in any Teams channel
  - read back: Lena turns Dedicated channels on with Legal requests, and the next line there is asked about
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a channel is connected.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.connect-teams.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-teams.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-teams.k.outside | outside | legal-intake-settings.connect-teams.r.what-the-app-may-read |
| legal-intake-settings.connect-teams.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-teams.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-teams.k.time | time | n/a: a plugin holds until a legal admin disconnects it |
| legal-intake-settings.connect-teams.k.empty-input | empty-input | legal-intake-settings.connect-teams.r.the-azure-bot-form |
| legal-intake-settings.connect-teams.k.deleted-link | deleted-link | legal-intake-settings.connect-teams.r.listens-only-where-connected |
| legal-intake-settings.connect-teams.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-teams.k.outside-value | outside-value | legal-intake-settings.connect-teams.r.what-the-app-may-read |
| legal-intake-settings.connect-teams.k.outside-must-not-hold | outside-must-not-hold | legal-intake-settings.connect-teams.r.the-azure-bot-form |
| legal-intake-settings.connect-teams.k.part-done | part-done | n/a: it writes nothing of the app's |
| legal-intake-settings.connect-teams.k.call-fails | call-fails | legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so |
| legal-intake-settings.connect-teams.k.input-while-busy | input-while-busy | legal-plugin.add.r.how-the-steps-behave |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-setup: Register an app for Microsoft Teams; I've registered the app; Sign in with Microsoft; Sign in with your Microsoft 365 admin account; Enter a valid email address; Add your app credentials; Open Azure portal; Add app credentials; Add the messaging endpoint; I've added the endpoint — screen.settings.plugin-setup: New Azure Bot connection; Connection name; App type; Single tenant; Multi tenant; Microsoft App ID; Client secret; Tenant ID; Save; Add this URL to your Azure bot; Messaging endpoint; ‹ Back to details; Done.

## 8. Open questions

```question
id: q.legal-intake-settings-the-teams-grant-for-the-chat-tab-and-feed
blocks: [legal-intake-settings.connect-teams.r.the-grant-for-the-chat-tab-and-feed]
ask: Connecting Teams today asks only for what a mention needs. The 1:1 chat with its prompt starters, the Request legal tab and its form, the pinned post, files in replies and the Activity feed need more. May connecting Teams ask for it?
options: [yes: connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more; yes, but the Activity feed is left out until an admin turns it on; no: Teams keeps only the mention, and the new ways in wait]
recommended: yes: connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-25 - pm:answers.md "connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more". Carried by dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed
```

```question
id: q.legal-intake-settings-which-channel-gets-the-request-legal-tab
blocks: [legal-intake-settings.connect-teams.r.which-channel-gets-the-tab]
ask: Her Teams request puts the Request legal tab and a pinned post in "the Legal requests channel". Which channel is that, and who sets the tab and the post up?
options: [a legal admin picks the channel when connecting Teams, and Clavia adds the tab and pins its post there; a Teams admin adds the tab and pins the post by hand in a channel named Legal requests; Clavia makes a channel named Legal requests itself]
recommended: a legal admin picks the channel when connecting Teams, and Clavia adds the tab and pins its post there
default_if_no_answer: a legal admin picks the channel when connecting Teams, and Clavia adds the tab and pins its post there
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: Nishtha Sharma on 2026-11-25, in her own words: a Legal Admin decides the channel, pm:answers.md "legal admin will decide this channel and the name for it. But we just want to give functionality of creating a tab on the channel"; then the same day she took the tab out, pm:request-2026-11-25-teams-intake.md "maybe just remove the teams tab workflow for creating request. It is getting confusing.", and put legal's own Teams channel on Slack's rules, pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that". There is no Request legal tab and no pinned post. Carried by dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab
```

```question
id: q.legal-intake-settings-which-teams-channel-is-legals-own
blocks: [legal-intake-settings.connect-teams.r.which-channel-is-legals-own]
ask: On 2026-11-25 you made Teams' Legal requests channel a channel of legal's own, where every message gets a reply from Clavia asking whether it was for legal. For Slack there is exactly one such channel, named by a Legal Admin when Slack is connected. Which Teams channel is it, who names it, and how many may there be?
options: [exactly one channel, the one holding the Request legal tab, named by a Legal Admin when Teams is connected, as for Slack; any number, each named by a Legal Admin when Teams is connected; whichever channel is called Legal requests, found by its name, with nobody naming it]
recommended: exactly one channel, the one holding the Request legal tab, named by a Legal Admin when Teams is connected, as for Slack
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: in her own words, Nishtha Sharma on 2026-11-25 - pm:answers.md "legal admin will decide this channel and the name for it. But we just want to give functionality of creating a tab on the channel"; then, the same day, pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that". Exactly one channel, named by a Legal Admin when Teams is connected, as for Slack. Carried by dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab
```

```question
id: q.legal-intake-settings-how-many-teams-channels-and-the-pinned-post
blocks: [legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post]
ask: You said a Legal Admin decides legal's own Teams channel and its name, and the app gives the means to add the Request legal tab to it. How many such channels may there be, and does Clavia post and pin the post that links to the form when the tab is added?
options: [exactly one channel, as for Slack, and Clavia posts and pins the post when the tab is added; exactly one channel, and the Legal Admin pins a post by hand; any number of channels, each with the tab, and Clavia posts and pins the post in each when the tab is added]
recommended: exactly one channel, as for Slack, and Clavia posts and pins the post when the tab is added
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: in her own words, Nishtha Sharma on 2026-11-25 - pm:answers.md "as I said teams channel will be decided by the org and what was mentioned in prd was just to show the tab functionality. We dont decide anything here. Admin of the teams can add the tab or post or pin". With the tab taken out the same day (pm:request-2026-11-25-teams-intake.md "maybe just remove the teams tab workflow for creating request. It is getting confusing."), she put Teams on Slack's rules (pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"): exactly one channel of legal's own, named by a Legal Admin, and Clavia posts and pins nothing. Carried by dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab
```

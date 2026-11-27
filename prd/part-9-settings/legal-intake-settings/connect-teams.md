---
id: legal-intake-settings.connect-teams
kind: action
thing: legal-intake-settings
verb: domain
title: Connect Teams so Clavia can hear asks there
feature: feat.intake-channels.scope.four-channels
who_may: [actor.legal-admin]
started_from: [actor.legal-admin]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Connect Teams so Clavia can hear asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-teams.md](../../answers/legal-intake-settings-connect-teams.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin connects the company's Microsoft Teams, so the app hears its three ways in: a mention of Clavia in a channel or chat, legal's own Teams channel, and a person's 1:1 chat with Clavia (feat.intake-channels.scope.the-three-in-teams, settled on 2026-11-25). What more the connection asks for was settled on 2026-11-25
(dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed). The same day Nishtha Sharma put
Teams' channel of legal's own on Slack's rules, and took the Request legal tab and its pinned post
out, as Slack has none (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab). Clavia posts and pins no post, and makes and names no channel.

## 2. Rules

#### legal-intake-settings.connect-teams.r.listens-only-where-connected · It listens only while Teams is connected, and says so on Settings when it is not
**While** Teams is unconnected, **the system shall** hear nothing from it, and its Connectors row reads Not connected.

```rule
id: legal-intake-settings.connect-teams.r.listens-only-where-connected
ears: state
uses: [legal-request.f.source]
cases: [outside, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-teams.x.not-connected]
proofs: []
sources:
  - pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
```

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

#### legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post · Exactly one channel of legal's own in Teams, and Clavia posts and pins no post
**When** Teams is connected, **the system shall** hold exactly one channel of legal's own for the Teams organisation, as for Slack, and **shall not** write, post or pin any post about asking legal in a Teams channel.

```rule
id: legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post
ears: event
uses: [legal-request.f.where]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-intake-settings.connect-teams.x.the-pinned-post-and-how-many]
proofs: []
sources:
  - pm:answers.md "as I said teams channel will be decided by the org and what was mentioned in prd was just to show the tab functionality. We dont decide anything here. Admin of the teams can add the tab or post or pin"
  - pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"
  - pm:answers.md "exactly one channel, named by a Legal Admin when Slack is connected"
```

Nishtha Sharma first answered that the organisation decides its Teams channels and its Teams admin
adds the tab, a post or a pin. With the tab taken out the same day, that has nothing left to hold, and
she then put Teams on Slack's rules for how many channels of legal's own there are: exactly one
(dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab). Slack's count is itself asked again in q.legal-intake-settings-slack-doorways-switchable; by
her words Teams follows Slack's rules.

#### legal-intake-settings.connect-teams.r.which-channel-is-legals-own · A Legal Admin names legal's own Teams channel when Teams is connected
**When** Teams is connected, **the system shall** know legal's own Teams channel from the one channel a Legal Admin names then, so every run reads the same channel as legal's, and **shall not** make or name a channel itself.

```rule
id: legal-intake-settings.connect-teams.r.which-channel-is-legals-own
ears: event
uses: [legal-request.f.where]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-intake-settings.connect-teams.x.naming-legals-own-teams-channel]
proofs: []
sources:
  - pm:answers.md "legal admin will decide this channel and the name for it. But we just want to give functionality of creating a tab on the channel"
  - pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"
  - pm:answers.md "exactly one channel, named by a Legal Admin when Slack is connected"
```

As for Slack (legal-intake-settings.connect-slack.r.which-channel-is-legals-own). What a message in
it gets is legal-request.read-channel-ask.r.legals-own-channel-asks-first.

## 3. Examples

```example
id: legal-intake-settings.connect-teams.x.not-connected
rules: [legal-intake-settings.connect-teams.r.listens-only-where-connected]
case: deleted-link
states: []
given:
  - nobody has connected Teams
when: Priya asks legal through Teams
then:
  - nothing is noticed and nothing comes back
  - Settings › Connectors shows Teams as Not connected, with Ask your admin to set this up.
  - read back: after an admin connects Teams, Priya's next ask is noticed; the old one is not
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
  - Lena, a legal admin, connects Teams; the organisation already has a channel named Contracts desk
when: Lena names Contracts desk as legal's own Teams channel
then:
  - Contracts desk is the one channel every run reads as legal's, and Clavia made no channel and renamed none
  - read back: Omar's line "thanks all" in Contracts desk gets one reply from Clavia, "Was this for legal?", and a line with no tag of Clavia in any other channel gets none
proof: none
```

```example
id: legal-intake-settings.connect-teams.x.the-pinned-post-and-how-many
rules: [legal-intake-settings.connect-teams.r.how-many-channels-and-the-pinned-post]
case: who-may
states: []
given:
  - Lena, a legal admin, connects Teams
when: she names legal's own Teams channel
then:
  - she names exactly one channel, Contracts desk, and no second one is held
  - Clavia posts nothing in Contracts desk and pins nothing
  - read back: Contracts desk has no post and no pin from Clavia, and no Request legal tab
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a channel is connected.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.connect-teams.k.same-time | same-time | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-teams.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-teams.k.outside | outside | legal-intake-settings.connect-teams.r.what-the-app-may-read |
| legal-intake-settings.connect-teams.k.who-may | who-may | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-teams.k.server-check | server-check | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-teams.k.time | time | n/a: a connection holds until an admin removes it on the platform |
| legal-intake-settings.connect-teams.k.empty-input | empty-input | n/a: the admin picks the workspace on the platform's own page |
| legal-intake-settings.connect-teams.k.deleted-link | deleted-link | legal-intake-settings.connect-teams.r.listens-only-where-connected |
| legal-intake-settings.connect-teams.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-teams.k.outside-value | outside-value | legal-intake-settings.connect-teams.r.what-the-app-may-read |
| legal-intake-settings.connect-teams.k.outside-must-not-hold | outside-must-not-hold | n/a: connecting sends nothing to people |
| legal-intake-settings.connect-teams.k.part-done | part-done | n/a: it writes nothing of the app's |
| legal-intake-settings.connect-teams.k.call-fails | call-fails | n/a: a failed connect on the platform leaves Not connected, and listens-only-where-connected holds |

## 7. Screen text that must match
None: the Connectors row is the one SharePoint and DocuSign already use; its words are on screens/part-9-settings.md for those rows.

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

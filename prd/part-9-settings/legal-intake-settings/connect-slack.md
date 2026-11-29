---
id: legal-intake-settings.connect-slack
kind: action
thing: legal-intake-settings
verb: domain
title: Connect Slack so Clavia can hear asks there
feature: feat.intake-channels.scope.four-channels
who_may: [actor.legal-admin]
started_from: [actor.legal-admin, screen.deployments.slack-connect]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-request.notice-channel-ask.r.listens-only-where-connected -> legal-intake-settings.connect-slack.r.listens-only-where-connected, legal-request.notice-channel-ask.x.slack-not-connected -> legal-intake-settings.connect-slack.x.slack-not-connected, legal-request.read-channel-ask.r.which-channel-is-legals-own -> legal-intake-settings.connect-slack.r.which-channel-is-legals-own, legal-request.read-channel-ask.x.lena-names-ask-legal -> legal-intake-settings.connect-slack.x.lena-names-ask-legal]
---

# Connect Slack so Clavia can hear asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-slack.md](../../answers/legal-intake-settings-connect-slack.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin connects the company's Slack workspace, so the app is in the workspace and can hear its three doorways: a mention, legal's own channel, and a direct message to the app. Where it is connected and who may do it is q.legal-request-channel-where-each-channel-is-connected. Legal's own channel is named here.

## 2. Rules

#### legal-intake-settings.connect-slack.r.listens-only-where-connected · It listens only on a connected workspace or mailbox, and says so on Settings when one is not
**While** a channel has no active connection, **the system shall** notice nothing on it, and the place where a legal admin connects channels **shall** show it as Not connected. That place is a Channels tab of Settings by the PM's answer of 2026-11-20, and Deployments in the account menu by the design of 2026-11-21 (q.legal-intake-settings-where-channels-are-connected).

```rule
id: legal-intake-settings.connect-slack.r.listens-only-where-connected
ears: state
uses: [legal-request.f.source]
cases: [outside, deleted-link]
states: []
status: conflict
decision: dec.2026-11-29.slack-not-connected-shows-its-steps
questions: [q.legal-intake-settings-where-channels-are-connected]
examples: [legal-intake-settings.connect-slack.x.slack-not-connected]
proofs: []
sources:
  - pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
  - pm:request-2026-11-21-channel-deploy.md "The account menu: Settings, Deployments."
```

Until 2026-11-20 this rule put the channel as a row on Settings › Connectors. The PM's answer of that
day moved channels off Connectors, to a tab of their own, and the design of 2026-11-21 moves them
again, to Deployments. Connectors keeps its three rows (feat.settings-app.scope.connectors).

#### legal-intake-settings.connect-slack.r.what-the-app-may-read · Connecting Slack gives the app what the doorways, the form and files need, and nothing more
**When** Slack is connected, **the system shall** ask the workspace for the messages that tag it, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and the four grants of legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant, and for nothing more.

```rule
id: legal-intake-settings.connect-slack.r.what-the-app-may-read
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant
questions: []
examples: [legal-intake-settings.connect-slack.x.what-is-granted]
proofs: []
sources:
  - pm:answers.md "Clavia must be able to see every channel where legal might be named, which is a wider connection than any other option needed"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
  - pm:answers.md "no: only a mention of Clavia counts. Naming a lawyer or the legal team without tagging the app is not a doorway"
  - pm:answers.md "yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more"
```

#### legal-intake-settings.connect-slack.r.which-channel-is-legals-own · Legal's own channel is named in one place
**The system shall** know legal's own channel from one setting, so every run reads the same channel as legal's.

```rule
id: legal-intake-settings.connect-slack.r.which-channel-is-legals-own
ears: ubiquitous
uses: [legal-request.f.where]
cases: [who-may]
states: []
status: conflict
decision: none
questions: [q.legal-intake-settings-slack-doorways-switchable]
examples: [legal-intake-settings.connect-slack.x.lena-names-ask-legal]
proofs: []
sources:
  - pm:answers.md "a specific channel of legal's own"
  - pm:answers.md "exactly one channel, named by a Legal Admin when Slack is connected"
  - pm:request-2026-11-21-channel-deploy.md "Dedicated channels: Clavia picks up every new message in the channels you choose, no tag needed."
```

#### legal-intake-settings.connect-slack.r.where-it-is-connected · Where a legal admin connects Slack, and who sees it
**The system shall** offer the connecting of Slack in one place in the app, shown only to the people q.legal-intake-settings-where-channels-are-connected settles.

```rule
id: legal-intake-settings.connect-slack.r.where-it-is-connected
ears: ubiquitous
uses: [legal-request.f.source]
cases: [who-may, server-check]
states: []
status: conflict
decision: none
questions: [q.legal-intake-settings-where-channels-are-connected]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
  - pm:request-2026-11-21-channel-deploy.md "The account menu: Settings, Deployments."
```

The PM put channels on a Channels tab of Settings on 2026-11-20. The design shared on 2026-11-21
puts them under Deployments in the account menu instead. The question asks which stands.

#### legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin finishes connecting Slack, **the system shall** make the Slack connection, deploy Clavia to it, save the one deployment record that joins Clavia, the connection and the listener, and show Slack as connected only once the listener reads as live. A second press while it runs starts nothing new.

```rule
id: legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace
ears: event
uses: [legal-request.f.source]
cases: [outside, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made, q.legal-intake-settings-where-slack-tokens-are-held]
remembers: the one deployment record for Slack, until a legal admin disconnects Slack
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "One click on Connect <app> in the Clavia app does the whole deployment."
  - pm:request-2026-11-21-channel-deploy.md "Deploy leaves the trigger paused; the record save turns it on."
```

The platform's own Deploy screen deploys when Next is pressed, before its last button. Left
there, it leaves a paused listener with no record. The recommended way deploys only on the last
press, so an admin who leaves half way leaves nothing behind.

#### legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste · After connecting, the admin is given Slack's request URL and told where it goes
**When** Slack is connected, **the system shall** show the request URL Slack must send its events to, with a copy button, and say to paste it under Event Subscriptions and to add the four bot events, because Slack sends nothing until that is done.

```rule
id: legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-slack-request-url-step]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Under Event Subscriptions, turn it on and paste the URL as the Request URL. Slack checks it and must show Verified."
  - pm:request-2026-11-21-channel-deploy.md "Without the three message.* events only @mentions reach Clavia"
```

#### legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks · Whether a legal admin turns Slack's doorways on and off
**The system shall** listen on the Slack doorways q.legal-intake-settings-slack-doorways-switchable settles, and on no other.

```rule
id: legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks
ears: ubiquitous
uses: [legal-request.f.where]
cases: [outside]
states: []
status: conflict
decision: none
questions: [q.legal-intake-settings-slack-doorways-switchable]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:answers.md "the doorways are a mention of Clavia, a channel, a mailbox, the replies inside those mention threads, and a direct message"
  - pm:request-2026-11-21-channel-deploy.md "Pick one or more ways your team can send requests in Slack."
  - pm:answers.md "exactly one channel, named by a Legal Admin when Slack is connected"
```

The PM settled five doorways on 2026-11-20 and exactly one channel of legal's own. The design lets
the admin pick some of them, and any number of dedicated channels.

#### legal-intake-settings.connect-slack.r.the-reply-switches · How the four reply switches of the platform are set
**When** Clavia is deployed to Slack, **the system shall** set its four reply switches (reply within thread, thinking shown as emoji, chain of thought deleted, citations shown) as q.legal-intake-settings-slack-reply-switches settles.

```rule
id: legal-intake-settings.connect-slack.r.the-reply-switches
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-slack-reply-switches]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "inputs shouldReplyInThread, showThoughtsAsEmoji, deleteChainOfThoughts, citation (all true on QA today)"
  - pm:request-2026-11-21-channel-deploy.md "Add Inputs for Slack holds four switches only"
```

#### legal-intake-settings.connect-slack.r.which-version-runs · Which version of Clavia answers in a channel
**The system shall** run, in each connected channel, the version of Clavia q.legal-intake-settings-which-agent-version-a-channel-runs settles.

```rule
id: legal-intake-settings.connect-slack.r.which-version-runs
ears: ubiquitous
uses: [legal-request.f.source]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-which-agent-version-a-channel-runs]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "so it runs Clavia's draft"
  - pm:request-2026-11-21-channel-deploy.md "Version offers Latest Version or one fixed version"
```

#### legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so · A channel that is deploying, paused or failed says so, with the reason
**While** a channel's listener is being deployed, is paused, or failed to deploy, **the system shall** show that state on the channel, with the reason for a failure, and never show it as live.

```rule
id: legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so
ears: state
uses: [legal-request.f.source]
cases: [call-fails]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-a-paused-or-failed-channel, q.legal-intake-settings-resume-or-retry]
examples: [legal-intake-settings.connect-slack.x.the-bot-token-is-refused]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Check the status after saving (call 3) rather than assume."
```

#### legal-intake-settings.connect-slack.r.the-first-step · Whether Slack's set-up starts by installing a Clavia app
**The system shall** start Slack's set-up with the steps q.legal-intake-settings-slack-first-step settles.

```rule
id: legal-intake-settings.connect-slack.r.the-first-step
ears: ubiquitous
uses: [legal-request.f.source]
cases: [empty-input]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-slack-first-step]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Step 1: Download the Clavia app. Install it from Settings › Get App & Extension."
```

Since Atlas LB-629, Settings › Get App & Extension holds only the Word add-in
(screen.settings.get-app-desktop is gone), so the step points at nothing Slack needs.

#### legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret · The request URL given to paste in Slack holds no secret and no internal address
**The system shall** give, as Slack's request URL, only the address the platform's webhook-url call returns for the connection, as q.legal-intake-settings-slack-request-url-what-it-holds settles, and never a token or an address Slack cannot reach.

```rule
id: legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret
ears: ubiquitous
uses: [legal-request.f.source]
cases: [outside-must-not-hold]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-slack-request-url-what-it-holds]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Setup for Slack shows the webhook URL, which holds only the connection"
```

#### legal-intake-settings.connect-slack.r.one-deployment-per-channel · One deployment of Clavia per channel
**If** Slack already has a deployment of Clavia (made from the app, made on the platform as QA's Clavia Slack was, or made by another legal admin or a retry at the same moment), **then the system shall** do what q.legal-intake-settings-one-deployment-per-channel settles, and never leave two listeners on one workspace, which would answer every ask twice.

```rule
id: legal-intake-settings.connect-slack.r.one-deployment-per-channel
ears: unwanted
uses: [legal-request.f.source]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-one-deployment-per-channel]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "This shape is copied from the working"
```

#### legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant · Connecting Slack also gives the app the create shortcut, the form, and posting files
**When** Slack is connected, **the system shall** also ask the workspace for the create shortcut, for presses on the app's messages, for reading files in its joined threads, and for posting files, and for nothing more.

```rule
id: legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant
questions: [q.legal-intake-settings-the-slack-grant-for-the-form-and-files]
feature: feat.intake-channels.scope.the-slack-form
examples: [legal-intake-settings.connect-slack.x.the-wider-grant]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The form opens from Slack's create shortcut, or from the option Clavia gives in section 1."
  - pm:request-2026-11-21-slack-form-and-updates.md "documents and new versions legal shares, with the file attached;"
  - pm:answers.md "yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more"
```

legal-intake-settings.connect-slack.r.what-the-app-may-read asked for what the five doorways need and
nothing more. Nishtha Sharma's request of 2026-11-21 needed more than that, and she settled the wider
grant on a card (dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant).

#### legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted · Hearing an edit of a message asks the workspace for nothing more
**When** Slack is connected, **the system shall** hear an edit of a message that raised a request through the message events already asked for, and ask the workspace for nothing more, as the open question confirms.

```rule
id: legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-slack-edits-on-the-granted-events]
level: edge
feature: feat.intake-channels.scope.slack-no-editing-after-submission
examples: [legal-intake-settings.connect-slack.x.an-edit-needs-no-more]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Under Subscribe to bot events, add app_mention, message.channels, message.groups and message.im."
  - pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)"
```

## 3. Examples

```example
id: legal-intake-settings.connect-slack.x.an-edit-needs-no-more
rules: [legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted]
case: outside
states: []
given:
  - Lena connected Slack with the four bot events, and RQ-2310 was raised from Dev's message in #sales-deals
when: Dev edits that message
then:
  - Clavia hears the edit and sends Dev the edit note (q.legal-intake-settings-slack-edits-on-the-granted-events, recommended - with no further grant)
  - read back: Slack's list of what the app asks for is the same as before
proof: none
```

```example
id: legal-intake-settings.connect-slack.x.lena-connects-slack
rules: [legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret, legal-intake-settings.connect-slack.r.one-deployment-per-channel, legal-intake-settings.connect-slack.r.where-it-is-connected, legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste, legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks, legal-intake-settings.connect-slack.r.the-reply-switches, legal-intake-settings.connect-slack.r.which-version-runs, legal-intake-settings.connect-slack.r.the-first-step]
case: outside
states: []
given:
  - Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token
  - Slack is not connected
when: Lena pastes the two tokens on the Slack set-up and finishes it
then:
  - the Slack connection is made, Clavia is deployed to it, and one deployment record joins them
  - the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events
  - Slack shows as connected only once the listener reads as live
  - read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment
proof: none
```

```example
id: legal-intake-settings.connect-slack.x.the-bot-token-is-refused
rules: [legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so]
case: call-fails
states: []
given:
  - Lena pastes a bot token that Slack has revoked
when: Lena finishes the Slack set-up
then:
  - Slack shows as failed, with the reason that Slack refused the token; what Lena can do from there is q.legal-intake-settings-resume-or-retry
  - nothing shows Slack as live, and no deployment record is left that says it is
  - read back: after Lena connects Slack again with a working token, Slack shows as connected
proof: none
```

```example
id: legal-intake-settings.connect-slack.x.the-wider-grant
rules: [legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant]
case: outside
states: []
given:
  - Lena, a Legal Admin, connects the company's Slack workspace
when: Slack shows the list of what the app asks for
then:
  - the list holds, beside what the doorways need, the create shortcut for the request form, presses on the app's messages, reading files in its threads, and posting files
  - read back: in Slack, Priya finds Clavia's request form under the create shortcut
proof: none
```

```example
id: legal-intake-settings.connect-slack.x.slack-not-connected
rules: [legal-intake-settings.connect-slack.r.listens-only-where-connected]
case: outside
states: []
given:
  - nobody has connected Slack
when: Priya tags the app in #deal-acme
then:
  - nothing is noticed and nothing comes back in Slack
  - the place where channels are connected shows Slack as Not connected
  - read back: after an admin connects Slack, Priya's next tag is noticed; the old one is not
proof: none
```

```example
id: legal-intake-settings.connect-slack.x.what-is-granted
rules: [legal-intake-settings.connect-slack.r.what-the-app-may-read]
case: outside
states: []
given:
  - Lena, a legal admin, connects Slack on the platform
when: the platform shows what the app asks to read
then:
  - it lists the messages that tag it, the messages of legal's own channel, its own direct messages, the member list of a channel, and a member's profile email, and nothing else
  - read back: the place where channels are connected shows Slack as Connected
proof: none
```

```example
id: legal-intake-settings.connect-slack.x.lena-names-ask-legal
rules: [legal-intake-settings.connect-slack.r.which-channel-is-legals-own]
case: who-may
states: []
given:
  - Slack is connected
  - Lena is a legal admin
when: Lena names #ask-legal as legal's own channel
then:
  - #ask-legal is the one channel every run reads as legal's
  - read back: a line written in #ask-legal with no tag gets "Was this for legal?"
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a channel is connected.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.connect-slack.k.same-time | same-time | legal-intake-settings.connect-slack.r.one-deployment-per-channel |
| legal-intake-settings.connect-slack.k.input-while-busy | input-while-busy | legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace |
| legal-intake-settings.connect-slack.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-slack.k.outside | outside | legal-intake-settings.connect-slack.r.what-the-app-may-read |
| legal-intake-settings.connect-slack.k.who-may | who-may | legal-intake-settings.connect-slack.r.where-it-is-connected |
| legal-intake-settings.connect-slack.k.server-check | server-check | legal-intake-settings.connect-slack.r.where-it-is-connected |
| legal-intake-settings.connect-slack.k.time | time | n/a: a connection holds until an admin removes it on the platform |
| legal-intake-settings.connect-slack.k.empty-input | empty-input | legal-intake-settings.connect-slack.r.the-first-step |
| legal-intake-settings.connect-slack.k.deleted-link | deleted-link | legal-intake-settings.connect-slack.r.listens-only-where-connected |
| legal-intake-settings.connect-slack.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-slack.k.outside-value | outside-value | legal-intake-settings.connect-slack.r.the-reply-switches |
| legal-intake-settings.connect-slack.k.outside-must-not-hold | outside-must-not-hold | legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret |
| legal-intake-settings.connect-slack.k.part-done | part-done | legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace |
| legal-intake-settings.connect-slack.k.call-fails | call-fails | legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so |

## 7. Screen text that must match
None: Slack's set-up words are drawn once, on the rows of screen.deployments in screens/part-9-settings.md, from the design, and they wait on this page's questions.

## 8. Open questions

```question
id: q.legal-request-channel-where-each-channel-is-connected
blocks: [legal-intake-settings.connect-slack.r.listens-only-where-connected]
ask: Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named.
options: [each is one organization connection, made by an admin on the platform and shown as a row on Settings › Connectors, Connected or Not connected with Ask your admin to set this up., as SharePoint and DocuSign are; each is made from a Connect button on Settings › Connectors by anyone signed in, since that tab is open to anyone; each is made by an admin on the platform and Settings shows nothing about it]
recommended: each is one organization connection, made by an admin on the platform and shown as a row on Settings › Connectors, Connected or Not connected with Ask your admin to set this up., as SharePoint and DocuSign are
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: a tab of their own - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools". Not rows on the existing Connectors tab, which is open to anyone signed in, so the gate comes with the tab rather than being retro-fitted to Connectors
```

```question
id: q.legal-request-channel-which-is-legals-own
blocks: [legal-intake-settings.connect-slack.r.which-channel-is-legals-own]
ask: Which Slack channel is legal's own, who names it, and how many may there be? Settings is open to anyone signed in, and every line in that channel gets a reply from Clavia.
options: [one channel per Slack workspace, named by a legal admin on Settings › Connectors under the Slack row; any number, each named by anyone signed in on Settings › Connectors; one channel, set by an admin on the platform when Slack is connected, and not shown in the app]
recommended: one channel per Slack workspace, named by a legal admin on Settings › Connectors under the Slack row
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: exactly one - pm:answers.md "exactly one channel, named by a Legal Admin when Slack is connected". One room, one namer, and a company with regional legal teams gets one rather than one each
```

```question
id: q.legal-intake-settings-where-channels-are-connected
blocks: [legal-intake-settings.connect-slack.r.where-it-is-connected, legal-intake-settings.connect-slack.r.listens-only-where-connected, legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected, legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox, legal-intake-settings.disconnect-channel.r.who-may-disconnect]
ask: Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform.
options: [Deployments in the account menu, shown only to a Legal Admin, and refused by the server for anyone else | keep the Channels tab in Settings, gated to a Legal Admin, as chosen on 2026-11-20 | Deployments in the account menu for everyone, with Connect working only for a Legal Admin]
recommended: Deployments in the account menu, shown only to a Legal Admin, and refused by the server for anyone else
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-which-agent-version-a-channel-runs
blocks: [legal-intake-settings.connect-slack.r.which-version-runs]
ask: Which version of Clavia answers people in Slack and Gmail? QA's Clavia Slack runs Clavia's newest draft (agent version -1), so a change to Clavia's instructions reaches the channels at once. The platform can instead pin one published version.
options: [always Clavia's newest version, the same one the app's chat runs | the version published when the channel was connected, until a legal admin connects again | a version the legal admin picks when connecting]
recommended: always Clavia's newest version, the same one the app's chat runs
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-slack-doorways-switchable
blocks: [legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks, legal-intake-settings.connect-slack.r.which-channel-is-legals-own]
ask: May a legal admin turn Slack's doorways on and off? On 2026-11-20 you settled five doorways and exactly one channel of legal's own. The design adds a step, Choose how people reach Clavia, with Direct messages, @Mentions and Dedicated channels as boxes to tick, and any number of dedicated channels. Nothing on the platform switches a doorway today: which messages arrive is set by the events the admin adds in Slack.
options: [no switches: every doorway settled on 2026-11-20 is on, and the admin names exactly one channel of legal's own | the admin turns each doorway on or off, and names exactly one channel of legal's own | as the design draws it: boxes for each doorway, and any number of dedicated channels]
recommended: no switches: every doorway settled on 2026-11-20 is on, and the admin names exactly one channel of legal's own
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-slack-reply-switches
blocks: [legal-intake-settings.connect-slack.r.the-reply-switches]
ask: The platform's Slack deployment has four switches, and each one changes what Clavia posts to real people in Slack - reply within thread, show thinking as emoji reactions, delete chain of thought messages, show citations. All four are on in QA today. Does the admin see them?
options: [all four fixed on, and not shown | shown to the admin, all four on to start | reply within thread fixed on, since replies go into the thread, and the other three shown]
recommended: all four fixed on, and not shown
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-a-paused-or-failed-channel
blocks: [legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so, legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox]
ask: What words does a channel show while it is being connected, when it is paused, and when it failed? The design draws only not connected and live. The platform leaves a new listener paused until its record turns it on, and a token can be refused. This asks the words only; what a legal admin can do from a paused or failed channel is q.legal-intake-settings-resume-or-retry.
options: [Connecting… while it runs, Paused, and Failed with the reason | Connecting… and Failed with the reason only, a paused channel shown as not connected | as the design draws it, with no other state]
recommended: Connecting… while it runs, Paused, and Failed with the reason
default_if_no_answer: Connecting… while it runs, Paused, and Failed with the reason
door: two-way
level: edge
who: the PM, Apoorva Ankit, with the designer
status: open
answer: none
```

```question
id: q.legal-intake-settings-resume-or-retry
blocks: [legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so, screen.deployments.state]
ask: What can a legal admin do from a paused or a failed channel, in the app? No source draws a button for it. Turning a paused channel back on restarts Clavia answering real people, and who may do it is a permission.
options: [no button: a legal admin disconnects and connects again | Turn back on on a paused channel and Try again on a failed one, for a legal admin only, each its own action]
recommended: no button: a legal admin disconnects and connects again
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-slack-first-step
blocks: [legal-intake-settings.connect-slack.r.the-first-step]
ask: The design's Slack set-up starts with Download the Clavia app, from Settings › Get App & Extension. That tab holds only the Word add-in since Atlas LB-629, and Slack needs nothing installed from the app. What is this step?
options: [drop it: the set-up starts with making the Slack app | keep it, pointing at Get App & Extension | replace it with a download of a ready-made Slack app manifest]
recommended: drop it: the set-up starts with making the Slack app
default_if_no_answer: drop it: the set-up starts with making the Slack app
door: two-way
level: edge
who: the designer
status: open
answer: none
```

```question
id: q.legal-intake-settings-slack-request-url-step
blocks: [legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste]
ask: Where does the step that gives Slack's request URL go? Slack sends nothing until the admin pastes it under Event Subscriptions and adds the four bot events. The design has no such step.
options: [a step after the tokens, with the URL, a copy button and the paste steps, and I've pasted it | a box under the live channel, always shown | a link to a help page only]
recommended: a step after the tokens, with the URL, a copy button and the paste steps, and I've pasted it
default_if_no_answer: a step after the tokens, with the URL, a copy button and the paste steps, and I've pasted it
door: two-way
level: edge
who: the designer
status: open
answer: none
```

```question
id: q.legal-intake-settings-how-a-channel-connection-is-made
blocks: [legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox]
ask: How does the app make the Slack and Gmail connections? The backend note opens the platform's connect page in a popup (/runtime-auth/new/slack) and takes the connection's id from its message. The design asks for the bot and user tokens on the app's own screen, which needs a call that makes a connection from them, and the note names none. Where the tokens are held meanwhile is q.legal-intake-settings-where-slack-tokens-are-held, a one-way door of its own; this one stays two-way because its default, the popup, never puts a token in the app.
options: [the platform's popup, opened from the set-up, for both channels | the app's own token boxes for Slack, through a create-connection call, and the popup for Gmail's sign-in]
recommended: the platform's popup, opened from the set-up, for both channels
default_if_no_answer: the platform's popup, opened from the set-up, for both channels
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-intake-settings-slack-what-clavia-may-read
blocks: [legal-intake-settings.connect-slack.r.what-the-app-may-read]
ask: What may Clavia read in a Slack workspace? This page said the messages that tag it or legal's group, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and nothing more. On 2026-11-20 you narrowed the doorways to a mention of Clavia only. The backend note's Slack app asks for more - files:read, reactions:write, the full history of public and private channels and direct messages, and channels:join - so Clavia could read files and every message of every channel it is in.
options: [only what the doorways need: mentions of Clavia, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and the right to reply | the backend note's full list, including files, reactions, the full history of every channel it is in, and joining public channels by itself | the note's list without channels:join, so it reads only channels it was invited to]
recommended: only what the doorways need: mentions of Clavia, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and the right to reply
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: settled by the PM's answer on the Slack grant (dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant), Nishtha Sharma on 2026-11-21 - pm:answers.md "yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more"
```

```question
id: q.legal-intake-settings-slack-request-url-what-it-holds
blocks: [legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret]
ask: The request URL the admin pastes into Slack is the platform's webhook address with the trigger automation's id (/api/slack/workflow/connections/data/<automation id>/1, seen on QA 2026-11-21), so every new deploy gives a new URL to paste again. Is that address the one Slack must reach on every environment, never an internal or test host, and does it carry nothing that lets someone else post as the connection?
options: [the URL exactly as the platform's webhook-url call returns it: the platform's public webhook host and the trigger automation's id, no token, checked by Slack's Verified | the app's own address, forwarding to the platform]
recommended: the URL exactly as the platform's webhook-url call returns it: the platform's public webhook host and the trigger automation's id, no token, checked by Slack's Verified
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
answer: none
```

```question
id: q.legal-intake-settings-one-deployment-per-channel
blocks: [legal-intake-settings.connect-slack.r.one-deployment-per-channel, legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox]
ask: What happens when a channel already has a deployment of Clavia? Two legal admins may finish Connect in two tabs, a lost answer may be retried, and QA already has a Clavia Slack deployment made on the platform. Two listeners on one workspace or mailbox answer every ask twice, to real people.
options: [one deployment per channel: a second connect, from another tab, a retry or the platform, is refused, and the screen shows the one that exists | a second connect replaces the first, which is paused | both stay]
recommended: one deployment per channel: a second connect, from another tab, a retry or the platform, is refused, and the screen shows the one that exists
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-intake-settings-where-slack-tokens-are-held
blocks: [legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, screen.deployments.slack-tokens]
ask: The design's step Add your tokens has Save tokens, and the connection is made only at Finish setup. What does Save tokens do, and where are the bot token and the user token held until then? They are secrets that let anyone act as the Slack app.
options: [no token boxes in the app: the tokens are typed on the platform's own connect page and never held by the app | Save tokens makes the Slack connection at once, so only the platform holds the tokens | the tokens stay in the open page until Finish setup, and are never stored by the app]
recommended: no token boxes in the app: the tokens are typed on the platform's own connect page and never held by the app
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit, with engineering
status: open
answer: none
```

```question
id: q.legal-intake-settings-the-slack-grant-for-the-form-and-files
blocks: [legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant]
ask: Connecting Slack asks the workspace for what the doorways need and nothing more. The Slack request form, Clavia's buttons, files coming in from replies and files posted with updates each need a further grant from the workspace (a shortcut, presses on the app's messages, reading files, posting files). Does connecting Slack ask for them?
options: [yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more | only the shortcut and the presses; files are never read from or posted to Slack | each is a separate switch a Legal Admin turns on in Settings]
recommended: yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "yes: connecting Slack also asks for the create shortcut, presses on the app's messages, reading files in its joined threads and posting files, and nothing more". Carried by dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant
```

```question
id: q.legal-intake-settings-slack-edits-on-the-granted-events
blocks: [legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted]
ask: To answer an edit of a Slack message that raised a request, the app must hear the edit. Does Slack send it on the message events already asked for (for channels, private channels and direct messages), in every place a request can be raised, and can the private note be sent with the grants already asked for?
options: [yes: the edit comes on the events already asked for, and nothing more is asked | no: a further event or scope is needed, and the PM decides whether connecting Slack asks for it]
recommended: yes: the edit comes on the events already asked for, and nothing more is asked
default_if_no_answer: yes: the edit comes on the events already asked for, and nothing more is asked
door: two-way
level: edge
who: engineering
status: open
answer: none
```

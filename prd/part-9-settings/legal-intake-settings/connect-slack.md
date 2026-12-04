---
id: legal-intake-settings.connect-slack
kind: action
thing: legal-intake-settings
verb: domain
title: Set up a Slack plugin so Clavia can hear asks there
feature: feat.intake-channels.scope.plugin-setup
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-setup-slack-finish]
started_by: []
touches: []
writes_fields: [legal-plugin.f.status, legal-plugin.f.connection, legal-plugin.f.reach, legal-plugin.f.channels, legal-plugin.f.created-by, legal-plugin.f.set-up-at]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-request.notice-channel-ask.r.listens-only-where-connected -> legal-intake-settings.connect-slack.r.listens-only-where-connected, legal-request.notice-channel-ask.x.slack-not-connected -> legal-intake-settings.connect-slack.x.slack-not-connected, legal-request.read-channel-ask.r.which-channel-is-legals-own -> legal-intake-settings.connect-slack.r.which-channel-is-legals-own, legal-request.read-channel-ask.x.lena-names-ask-legal -> legal-intake-settings.connect-slack.x.lena-names-ask-legal]
---

# Set up a Slack plugin so Clavia can hear asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-slack.md](../../answers/legal-intake-settings-connect-slack.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin sets up a Slack plugin from Settings › Plugins
(legal-plugin.add): Set up Slack 2, four steps in one dialog, as Nishtha Sharma's Settings PRD of
2026-12-02 gives them. Finish makes the plugin Live. There may be several Slack plugins
(dec.2026-12-02.several-plugins-of-one-kind), each hearing the ways in its legal admin switched on
(dec.2026-12-02.three-ways-to-reach-clavia). Until 2026-12-02 one Slack workspace was connected
from a Channels tab or a Deployments screen; Plugins replaces both (dec.2026-12-02.plugins-under-connections).

## 2. Rules

#### legal-intake-settings.connect-slack.r.listens-only-where-connected · It listens only where a Slack plugin is Live
**While** no Slack plugin is Live on a workspace, **the system shall** notice nothing there; Plugins shows a Disconnected plugin as Disconnected, and has no row for one whose setup never finished.

```rule
id: legal-intake-settings.connect-slack.r.listens-only-where-connected
ears: state
uses: [legal-request.f.source, legal-plugin.f.status]
cases: [outside, deleted-link]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-intake-settings.connect-slack.x.slack-not-connected]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states"
  - pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "The new instance is Disconnected and does not appear in the list until setup finishes."
```

Until 2026-11-20 this rule put the channel as a row on Settings › Connectors; the PM's answer of that
day moved channels to a Channels tab, and the design of 2026-11-21 to Deployments. Since 2026-12-02
they are plugins on Settings › Plugins, and the words Not connected are gone from them. Connectors
keeps its own rows, Outlook among them (dec.2026-12-02.plugins-under-connections).

#### legal-intake-settings.connect-slack.r.what-the-app-may-read · Connecting Slack gives the app what the doorways, the form and files need, and nothing more
**When** Slack is connected, **the system shall** ask the workspace for the messages that tag it, its dedicated channels, its own direct messages, a channel's member list and a member's profile email, and the four grants of legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant, and for nothing more.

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

#### legal-intake-settings.connect-slack.r.which-channel-is-legals-own · Legal's own channels are the dedicated channels of a live plugin
**The system shall** treat as legal's own channels the dedicated channels of every live Slack or Teams plugin whose Dedicated channels switch is on, any number of them or none, so every run reads the same channels as legal's.

```rule
id: legal-intake-settings.connect-slack.r.which-channel-is-legals-own
ears: ubiquitous
uses: [legal-plugin.f.channels, legal-plugin.f.reach]
cases: [scope]
states: []
level: main
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
examples: [legal-intake-settings.connect-slack.x.lena-names-ask-legal]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Clavia picks up every new message in the channels you choose"
  - pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "Yes, ask first (Recommended)"
```

Apoorva Ankit's answer of 2026-11-20 held a single channel of legal's own
(q.legal-request-channel-which-is-legals-own). Nishtha Sharma replaced it on 2026-12-02 with any number of dedicated channels, or none. A dedicated channel is
heard as legal's own channel was: every new message, no tag needed, asked first whether it was for
legal (legal-request.read-channel-ask.r.legals-own-channel-asks-first).

#### legal-intake-settings.connect-slack.r.where-it-is-connected · Slack is set up from Settings › Plugins, by a legal admin only
**The system shall** offer the setting up of Slack only from New plugin on Settings › Plugins, under Connections, shown to legal admins only, and refuse it on the server for anyone else (legal-plugin.r.only-a-legal-admin).

```rule
id: legal-intake-settings.connect-slack.r.where-it-is-connected
ears: ubiquitous
uses: [legal-request.f.source]
cases: [who-may, server-check]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Connections label → Plugins, with the count of live plugins on the right."
  - pm:request-2026-12-02-settings-plugins.md "Every signed-in user sees Notifications and Get App & Extension; only legal admins see and change Plugins."
  - pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)"
```

#### legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin presses Finish on a Slack setup, **the system shall** deploy Clavia to the picked connection, save the deployment record that joins Clavia, the connection and the listener, and show the plugin Live only once the listener reads as live. A second press while it runs starts nothing new.

```rule
id: legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace
ears: event
uses: [legal-request.f.source]
cases: [outside, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-how-a-channel-connection-is-made]
remembers: the plugin's deployment record, until the tenant is gone, as a plugin is never deleted and Re-authorize reuses it
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "One click on Connect <app> in the Clavia app does the whole deployment."
  - pm:request-2026-11-21-channel-deploy.md "Deploy leaves the trigger paused; the record save turns it on."
```

The platform's own Deploy screen deploys when Next is pressed, before its last button. Left
there, it leaves a paused listener with no record. The recommended way deploys only on the last
press, so an admin who leaves half way leaves nothing behind.

#### legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste · After Create, the connection form gives the two request URLs to paste in Slack
**When** a legal admin presses Create on a new Slack connection, **the system shall** show, in the same dialog, Add these URLs to your Slack app, Paste them under Interactivity & Shortcuts and Event Subscriptions., the Interactivity request URL and the Event subscriptions request URL, each read-only with a copy button, ‹ Back to details, which returns to the details with their values kept and saves the same connection again rather than a second one, and Done, which returns to setup on step 4 with the new connection picked.

```rule
id: legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste
ears: event
uses: [legal-plugin.f.urls, legal-plugin.f.connection]
cases: [outside-value, same-time]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Paste them under Interactivity & Shortcuts and Event Subscriptions."
  - pm:request-2026-12-02-settings-plugins.md "Interactivity request URL and Event subscriptions request URL, each read-only with a copy button"
  - pm:request-2026-12-02-settings-plugins.md "Back to details returns to page 1 with the values kept; saving again updates the same connection, it does not create a second one."
  - pm:request-2026-12-02-settings-plugins.md "Done returns to setup on step 4, with the new connection selected."
```

The doc gives the URLs as https://hooks.clavia.ai/slack/<connection id>/interactivity and /events.
Whether such fixed addresses can be served is q.legal-plugin-the-urls-stay-the-same; what they hold is
legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret.

#### legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks · The last step chooses how people reach Clavia, and Finish makes the plugin Live
**When** a legal admin reaches step 4, Choose how people reach Clavia, Pick one or more ways your team can send requests in Slack., **the system shall** offer the three switches of legal-plugin.set-reach.r.three-switches; and **when** Finish is pressed with at least one on, **the system shall** close setup, store the plugin Live with that legal admin as Created by, add it to the list, and show the toast Clavia is live in {Plugin name}.

```rule
id: legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks
ears: event
uses: [legal-plugin.f.reach, legal-plugin.f.status, legal-plugin.f.created-by]
cases: [outside, empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Pick one or more ways your team can send requests in Slack."
  - pm:request-2026-12-02-settings-plugins.md "Finish closes setup, sets the plugin Live, adds it to the list, and shows a toast confirming the plugin is live."
  - pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)"
```

The PM settled five doorways on 2026-11-20 and exactly one channel of legal's own. Since 2026-12-02 a
legal admin picks the ways in for each Slack plugin, and any number of dedicated channels.

#### legal-intake-settings.connect-slack.r.the-connection-form · A new Slack connection takes a name and four secrets, and Create waits for all five
**When** a legal admin presses + Create new connection, **the system shall** show Connection name, prefilled Clavia — Slack connection, and Bot Token, User Token, Client Secret and Signing Secret, each secret hidden with show and hide and each with its help line, keep Create greyed until every field has a value, and return to the steps on Cancel; and **when** Create is pressed, **the system shall** make the Slack connection from them and hold the Signing Secret on it.

```rule
id: legal-intake-settings.connect-slack.r.the-connection-form
ears: event
uses: [legal-plugin.f.connection]
cases: [empty-input, outside-must-not-hold]
states: []
level: main
status: decided
decision: dec.2026-12-03.the-slack-connection-holds-the-signing-secret
questions: [q.legal-intake-settings-slack-the-shortcut-callback-ids]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Clavia — Slack connection"
  - pm:request-2026-12-02-settings-plugins.md "Starts with xoxb-. In your Slack app, under OAuth & Permissions."
  - pm:request-2026-12-02-settings-plugins.md "Starts with xoxp-. On the same page, under the bot token."
  - pm:request-2026-12-02-settings-plugins.md "In your Slack app, under Basic Information › App Credentials."
  - pm:request-2026-12-02-settings-plugins.md "Create stays greyed out and can't be clicked until every required field has a value; it enables as soon as the last one is filled and greys out again if one is cleared."
  - pm:request-2026-12-02-settings-plugins.md "Cancel returns to the setup steps."
  - pm:answers.md "the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled"
```

The tokens are typed in the app's own form, so the app makes the connection; how, and where the
secrets are held, is q.legal-intake-settings-how-a-channel-connection-is-made, for engineering. The
secrets never show on screen once saved, and a Disconnect revokes or drops them
(legal-intake-settings.disconnect-channel.r.disconnect-stops-listening).

Nishtha Sharma's request of 2026-12-02 gave the form four fields, the last of them Slack's Client
Secret (dec.2026-12-02.plugin-setup-follows-the-doc). Apoorva Ankit added the fifth on 2026-12-03,
because the Client Secret is Slack's OAuth credential and cannot verify the signature on a payload, so
the form as first specified could not refuse an unsigned call
(dec.2026-12-03.the-slack-connection-holds-the-signing-secret,
legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused). Both secrets sit in
Slack under Basic Information › App Credentials, which is why the two read alike. A workspace
connected before that day holds no Signing Secret and supplies one through Re-authorize, which asks for
the connection form prefilled and stays greyed until every field is filled
(legal-plugin.re-authorize.r.what-each-kind-asks).
#### legal-intake-settings.connect-slack.r.the-reply-switches · The four reply switches are fixed on and not shown
**When** Clavia is deployed to a Slack plugin, **the system shall** set its four reply switches on (reply within thread, thinking shown as emoji, chain of thought deleted, citations shown) and show them to nobody.

```rule
id: legal-intake-settings.connect-slack.r.the-reply-switches
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-12-02.slack-reply-switches-fixed-and-the-newest-clavia
questions: [q.legal-intake-settings-slack-reply-switches]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "inputs shouldReplyInThread, showThoughtsAsEmoji, deleteChainOfThoughts, citation (all true on QA today)"
  - pm:request-2026-11-21-channel-deploy.md "Add Inputs for Slack holds four switches only"
  - pm:request-2026-12-02-settings-plugins.md "Fixed on, not shown (Recommended)"
```

#### legal-intake-settings.connect-slack.r.which-version-runs · Clavia's newest version answers in Slack, Teams and email
**The system shall** run, in every live Slack, Teams, Gmail and Outlook plugin, Clavia's newest version, the same one the app's chat runs.

```rule
id: legal-intake-settings.connect-slack.r.which-version-runs
ears: ubiquitous
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.slack-reply-switches-fixed-and-the-newest-clavia
questions: [q.legal-intake-settings-which-agent-version-a-channel-runs]
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "so it runs Clavia's draft"
  - pm:request-2026-11-21-channel-deploy.md "Version offers Latest Version or one fixed version"
  - pm:request-2026-12-02-settings-plugins.md "Always the newest (Recommended)"
```

#### legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so · A plugin is Live or Disconnected, with Connecting… or Refreshing… while it works
**While** a plugin is being connected or refreshed, **the system shall** show Connecting… or Refreshing… with a spinner in place of the header's buttons; and **the system shall** show every plugin as Live or Disconnected only, a Disconnected one with one quiet line under its header saying Clavia isn't working there and to Re-authorize to turn it back on with the same settings, and no coloured banner.

```rule
id: legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so
ears: state
uses: [legal-plugin.f.status]
cases: [call-fails]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-intake-settings.connect-slack.x.the-bot-token-is-refused]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Refreshing…"
  - pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states"
  - pm:request-2026-12-02-settings-plugins.md "Re-authorize to turn it back on with the same settings."
  - pm:request-2026-12-02-settings-plugins.md "No coloured banner."
```

A token the provider refuses on Refresh turns the plugin Disconnected
(legal-plugin.refresh.r.a-rejected-token-disconnects); there is no Paused or Failed state. The quiet
line names the plugin's place, as the doc's Disconnected. Clavia isn't working in Gmail. does.

#### legal-intake-settings.connect-slack.r.the-first-step · Slack setup is four steps: the Clavia app, the Slack app, a connection, and the ways in
**When** a legal admin sets up Slack, **the system shall** show Set up Slack 2 with four steps: Download the Clavia app (Install it from Settings › Get App & Extension., with Open Get App & Extension, which closes the dialog and opens that page, and I've installed it), Create an app in your Slack workspace (with Read the setup guide ↗, opening the guide in a new tab once it exists, and I've created the app), Choose a Slack connection, and Choose how people reach Clavia.

```rule
id: legal-intake-settings.connect-slack.r.the-first-step
ears: event
uses: [legal-plugin.f.kind]
cases: [empty-input, outside]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Slack setup is four steps in one dialog,"
  - pm:request-2026-12-02-settings-plugins.md "Install it from Settings › Get App & Extension."
  - pm:request-2026-12-02-settings-plugins.md "Open Get App & Extension closes the dialog and opens that page."
  - pm:request-2026-12-02-settings-plugins.md "I've installed it moves on."
  - pm:request-2026-12-02-settings-plugins.md "Follow the setup guide to create the Clavia app in Slack and install it to your workspace."
  - pm:request-2026-12-02-settings-plugins.md "The setup guides (Slack, Teams, Word admin guide) come later; build the buttons now and add their links when the guides are ready."
```

Installing the Slack app on Get App & Extension from here shows a toast with Continue setup, which
reopens setup on step 2 (ai-agent-user-setting.install-app.r.from-a-setup-flow).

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

#### legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused · A call on a Slack request URL is checked against the connection's Signing Secret, and an unsigned one is refused
**When** a call arrives on a Slack plugin's Interactivity or Event subscriptions request URL, **the system shall** check its signature against the Signing Secret held on that connection, carry the call out only when the signature holds, and refuse it otherwise, raising nothing and changing nothing on any request.

```rule
id: legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused
ears: event
uses: [legal-plugin.f.urls, legal-plugin.f.connection]
cases: [outside-must-not-hold, server-check]
states: []
level: main
status: decided
decision: dec.2026-12-03.the-slack-connection-holds-the-signing-secret
questions: []
examples: [legal-intake-settings.connect-slack.x.an-unsigned-press-is-refused]
proofs: []
sources:
  - pm:answers.md "every call to the Interactivity URL is checked against it and an unsigned one is refused"
```

The request URL itself holds no secret and is a reachable address
(legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret), so the signature is the only
thing that tells a call from Slack from a call from anybody else. What arrives on it is a press on one
of Clavia's buttons and a submission of the Slack request form
(legal-request.submit-slack-form), so an unchecked call raises or acts on a legal request as a person
who never touched it. The check runs on the server, never in the browser.

#### legal-intake-settings.connect-slack.r.one-deployment-per-channel · Step 3 offers every Slack connection on the tenant, one already in use too
**When** a legal admin reaches step 3, Choose a Slack connection, Use one of your existing Slack connections, or create a new one., **the system shall** list the tenant's Slack connections as a radio list with the first picked, with Use this connection and + Create new connection, a connection another live plugin uses included (legal-plugin.r.a-connection-may-serve-several), summing the step up as Using and the connection's name; and with none, say You don't have any Slack connections yet. Create one to continue. with + Create new connection.

```rule
id: legal-intake-settings.connect-slack.r.one-deployment-per-channel
ears: event
uses: [legal-plugin.f.connection]
cases: [same-time, empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-02.a-connection-may-serve-several-plugins
questions: []
examples: [legal-intake-settings.connect-slack.x.lena-connects-slack]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Use one of your existing Slack connections, or create a new one."
  - pm:request-2026-12-02-settings-plugins.md "With connections: a radio list (logo + name, first selected); Use this connection and + Create new connection."
  - pm:request-2026-12-02-settings-plugins.md "You don't have any Slack connections yet. Create one to continue."
  - pm:request-2026-12-02-settings-plugins.md "Allow it"
```

The id keeps its old words. Two live plugins on one workspace hear and answer every ask twice, as
she chose (dec.2026-12-02.a-connection-may-serve-several-plugins).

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
id: legal-intake-settings.connect-slack.x.an-unsigned-press-is-refused
rules: [legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused]
case: outside-must-not-hold
states: []
given:
  - Lena connected Slack and pasted its Interactivity request URL into Slack; the connection holds the workspace's Signing Secret
when: somebody who is not Slack posts to that URL a payload shaped like a press on Clavia's Send to legal button, carrying no signature
then:
  - the call is refused on the server, nothing is raised and no request is changed
  - a press that does carry Slack's signature is carried out as before
  - read back: the Intake list holds no new request, and the request named in the payload is as it was
proof: none
```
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
rules: [legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret, legal-intake-settings.connect-slack.r.one-deployment-per-channel, legal-intake-settings.connect-slack.r.where-it-is-connected, legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace, legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste, legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks, legal-intake-settings.connect-slack.r.the-reply-switches, legal-intake-settings.connect-slack.r.which-version-runs, legal-intake-settings.connect-slack.r.the-first-step, legal-intake-settings.connect-slack.r.the-connection-form]
case: outside
states: []
given:
  - Lena is a legal admin; the tenant has no Slack connection; the Slack app is not installed for her
when: Lena adds Slack from New plugin, presses Open Get App & Extension, installs the Slack app and presses Continue setup, then I've created the app, + Create new connection, fills the name, the three tokens and the Signing Secret, presses Create, copies both URLs, presses Done, leaves Direct messages and @Mentions on and presses Finish
then:
  - Create stays greyed until the fifth field is filled
  - page 2 shows the Interactivity and Event subscriptions request URLs with copy buttons
  - after Finish the toast Clavia is live in Slack shows and Plugins lists Slack, Live, Created by Lena
  - read back: Slack's page shows its ways in as she left them
proof: none
```

```example
id: legal-intake-settings.connect-slack.x.the-bot-token-is-refused
rules: [legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so]
case: call-fails
states: []
given:
  - Slack is Live; its bot token was revoked in Slack
when: Lena presses Refresh connection on Slack
then:
  - the header shows Refreshing… with a spinner, then Slack turns Disconnected with Re-authorize and its quiet line
  - read back: Plugins shows Slack as Disconnected, with no Paused or Failed word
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
case: deleted-link
states: []
given:
  - no Slack plugin was ever set up; Grace closed a Slack setup at step 2
when: Omar tags Clavia in a Slack channel, and Lena opens Plugins
then:
  - nothing is noticed and Omar gets no reply
  - Plugins has no Slack row
  - read back: + New plugin still offers Slack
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
case: scope
states: []
given:
  - Slack is Live with Dedicated channels on and #ask-legal and #deal-desk picked; Slack 2 is Live with Dedicated channels off
when: Omar writes in #deal-desk without tagging Clavia
then:
  - Clavia asks in a thread whether it was for legal, as in any dedicated channel
  - read back: a line in a channel of Slack 2 with no tag gets nothing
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
| legal-intake-settings.connect-slack.k.time | time | n/a: a plugin holds until a legal admin disconnects it |
| legal-intake-settings.connect-slack.k.empty-input | empty-input | legal-intake-settings.connect-slack.r.the-first-step |
| legal-intake-settings.connect-slack.k.deleted-link | deleted-link | legal-intake-settings.connect-slack.r.listens-only-where-connected |
| legal-intake-settings.connect-slack.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-slack.k.outside-value | outside-value | legal-intake-settings.connect-slack.r.the-reply-switches |
| legal-intake-settings.connect-slack.k.outside-must-not-hold | outside-must-not-hold | legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret |
| legal-intake-settings.connect-slack.k.part-done | part-done | legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace |
| legal-intake-settings.connect-slack.k.call-fails | call-fails | legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-setup: Set up Slack 2; Download the Clavia app; Install it from Settings › Get App & Extension.; Open Get App & Extension; I've installed it; Create an app in your Slack workspace; Read the setup guide ↗; I've created the app; Choose a Slack connection; Use this connection; + Create new connection; Choose how people reach Clavia; Finish — screen.settings.plugin-setup: Connection name; Bot Token; User Token; Client Secret; Signing Secret; Create; Cancel; Add these URLs to your Slack app; Interactivity request URL; Event subscriptions request URL; ‹ Back to details; Done — screen.settings.toast: Clavia is live in {Plugin name}.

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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)": Settings › Plugins, under Connections, legal admins only. Carried by dec.2026-12-02.plugins-under-connections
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Always the newest (Recommended)": always Clavia's newest version, in Slack, Teams and email. Carried by dec.2026-12-02.slack-reply-switches-fixed-and-the-newest-clavia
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)". Carried by dec.2026-12-02.three-ways-to-reach-clavia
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Fixed on, not shown (Recommended)": all four fixed on, and not shown. Carried by dec.2026-12-02.slack-reply-switches-fixed-and-the-newest-clavia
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states", with Connecting… and Refreshing… while it works. Carried by dec.2026-12-02.plugins-under-connections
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "If the provider rejects the tokens, the plugin turns Disconnected and the legal admin sees Re-authorize." Re-authorize and Refresh connection. Carried by dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Install it from Settings › Get App & Extension." The step stays. Carried by dec.2026-12-02.plugin-setup-follows-the-doc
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Paste them under Interactivity & Shortcuts and Event Subscriptions." Page 2 of the connection form. Carried by dec.2026-12-02.plugin-setup-follows-the-doc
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
seen: pm:request-2026-12-02-settings-plugins.md "Bot Token" and the Azure Bot form: the doc has the app make the connections from its own forms (dec.2026-12-02.plugin-setup-follows-the-doc); how the app makes them, and holds the secrets, is still open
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
seen: pm:request-2026-12-02-settings-plugins.md "the interactivity, events and messaging endpoint URLs stay the same"; whether fixed addresses can be served is q.legal-plugin-the-urls-stay-the-same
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Allow it": several plugins, and one connection may serve more than one, answering twice. Carried by dec.2026-12-02.a-connection-may-serve-several-plugins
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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Create stays greyed out and can't be clicked until every required field has a value; it enables as soon as the last one is filled and greys out again if one is cleared." The tokens are typed in the app's own form and Create makes the connection; how it is made and held stays q.legal-intake-settings-how-a-channel-connection-is-made. Carried by dec.2026-12-02.plugin-setup-follows-the-doc
```

```question
id: q.legal-intake-settings-slack-the-connection-holds-the-signing-secret
blocks: [legal-intake-settings.connect-slack.r.the-connection-form, legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused]
ask: The request URLs a legal admin pastes into Slack are reachable addresses that hold no secret (legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret), and nothing in the book checks that a call arriving on one really came from Slack. The connection form takes a Client Secret, which is Slack's OAuth credential and cannot verify a request signature. Does the form also take the workspace's Signing Secret?
options: [the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled; every call to the Interactivity URL is checked against it and an unsigned one is refused | the form keeps its four fields and engineering verifies the call some other way, which reopens legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret | the form stays as the 2026-12-02 request specifies it and the request URLs stay unverified this phase]
recommended: the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled; every call to the Interactivity URL is checked against it and an unsigned one is refused
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, and the recommended one, Apoorva Ankit on 2026-12-03 - pm:answers.md "the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled". Carried by dec.2026-12-03.the-slack-connection-holds-the-signing-secret
```

```question
id: q.legal-intake-settings-slack-the-shortcut-callback-ids
blocks: [legal-intake-settings.connect-slack.r.the-connection-form]
ask: To register Clavia's two Slack shortcuts, the Create request shortcut and the Send to legal message shortcut, a legal admin types a Callback ID for each into Slack's own app console. Nothing in the book shows those two ids. Where are they shown?
options: [on page 2, beside the two request URLs, each read-only with a copy button, under the same Add these URLs to your Slack app step | on the Slack plugin's own page afterwards, with the URLs, rather than during setup | nowhere: the ids are fixed strings the setup guide names, so the app shows nothing]
recommended: on page 2, beside the two request URLs, each read-only with a copy button, under the same Add these URLs to your Slack app step
default_if_no_answer: on page 2, beside the two request URLs, each read-only with a copy button, under the same Add these URLs to your Slack app step
door: two-way
level: edge
who: the PM, Apoorva Ankit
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

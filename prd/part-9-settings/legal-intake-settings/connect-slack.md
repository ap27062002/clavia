---
id: legal-intake-settings.connect-slack
kind: action
thing: legal-intake-settings
verb: domain
title: Connect Slack so Clavia can hear asks there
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
**While** a channel has no active connection, **the system shall** notice nothing on it, and Settings › Connectors **shall** show that channel's row as Not connected, with Ask your admin to set this up., as it does for SharePoint and DocuSign.

```rule
id: legal-intake-settings.connect-slack.r.listens-only-where-connected
ears: state
uses: [legal-request.f.source]
cases: [outside, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-slack.x.slack-not-connected]
proofs: []
sources:
  - pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
```

The recommended way reuses dec.2026-11-16.connector-levels: an organization connection, made by an
admin on the platform, shown as a row on Settings › Connectors. Today the tab has three rows and
Slack, Teams and Gmail are not among them (feat.settings-app.scope.connectors).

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
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-slack.x.lena-names-ask-legal]
proofs: []
sources:
  - pm:answers.md "a specific channel of legal's own"
  - pm:answers.md "exactly one channel, named by a Legal Admin when Slack is connected"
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

## 3. Examples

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
  - Settings › Connectors shows Slack as Not connected, with Ask your admin to set this up.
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
  - read back: Settings › Connectors shows Slack as Connected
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
| legal-intake-settings.connect-slack.k.same-time | same-time | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-slack.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-slack.k.outside | outside | legal-intake-settings.connect-slack.r.what-the-app-may-read |
| legal-intake-settings.connect-slack.k.who-may | who-may | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-slack.k.server-check | server-check | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-slack.k.time | time | n/a: a connection holds until an admin removes it on the platform |
| legal-intake-settings.connect-slack.k.empty-input | empty-input | n/a: the admin picks the workspace on the platform's own page |
| legal-intake-settings.connect-slack.k.deleted-link | deleted-link | legal-intake-settings.connect-slack.r.listens-only-where-connected |
| legal-intake-settings.connect-slack.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-slack.k.outside-value | outside-value | legal-intake-settings.connect-slack.r.what-the-app-may-read |
| legal-intake-settings.connect-slack.k.outside-must-not-hold | outside-must-not-hold | n/a: connecting sends nothing to people |
| legal-intake-settings.connect-slack.k.part-done | part-done | n/a: it writes nothing of the app's |
| legal-intake-settings.connect-slack.k.call-fails | call-fails | n/a: a failed connect on the platform leaves Not connected, and listens-only-where-connected holds |

## 7. Screen text that must match
None: the Connectors row is the one SharePoint and DocuSign already use; its words are on screens/part-9-settings.md for those rows.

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
answer: none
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

---
id: legal-intake-settings.connect-gmail-mailbox
kind: action
thing: legal-intake-settings
verb: domain
title: Connect a Gmail mailbox so Clavia can hear asks there
feature: feat.intake-channels.scope.four-channels
who_may: [actor.legal-admin]
started_from: [actor.legal-admin, screen.deployments.gmail-connect]
started_by: []
touches: []
writes_fields: [legal-intake-settings.f.email-team-name]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Connect a Gmail mailbox so Clavia can hear asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-gmail-mailbox.md](../../answers/legal-intake-settings-connect-gmail-mailbox.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Legal's Gmail mailbox, connected once by a legal admin. Gmail is marked gated on kinds-legal-request-source.md, and the PM named it for Intake part 2.

## 2. Rules

#### legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected · It listens only while a Gmail mailbox is connected, and says so where channels are connected
**While** no Gmail mailbox is connected, **the system shall** let Gmail asks reach nobody, and the place where a legal admin connects channels shows Gmail as Not connected; whether that is the Channels tab the PM chose or the design's Deployments is q.legal-intake-settings-where-channels-are-connected.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected
ears: state
uses: [legal-request.f.source]
cases: [outside, deleted-link]
states: []
status: conflict
decision: none
questions: [q.legal-intake-settings-where-channels-are-connected]
examples: [legal-intake-settings.connect-gmail-mailbox.x.not-connected]
proofs: []
sources:
  - pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
  - pm:request-2026-11-21-channel-deploy.md "The account menu: Settings, Deployments."
```

#### legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read · Connecting a Gmail mailbox gives the app only what the doorways need
**When** Gmail is linked, **the system shall** hold that one Gmail mailbox's new mail and the right to reply from it, nothing else.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.what-is-granted]
proofs: []
sources:
  - pm:answers.md "Clavia must be able to see every channel where legal might be named, which is a wider connection than any other option needed"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
```

#### legal-intake-settings.connect-gmail-mailbox.r.which-mailbox · One legal mailbox on Gmail is connected
**When** Gmail is linked, **the system shall** read the single legal address named, and no person's inbox.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.which-mailbox
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.what-is-granted]
proofs: []
sources:
  - pm:answers.md "Email is the same shape"
  - pm:answers.md "one shared legal mailbox, connected once by a Legal Admin, separate from the personal Outlook row that Email with Outlook uses"
```

#### legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin finishes connecting Gmail, **the system shall** make the Gmail connection signed in as legal's mailbox, deploy Clavia to it, save the one deployment record that joins Clavia, the connection and the listener, and show Gmail as connected only once the listener reads as live. A second press while it runs starts nothing new.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox
ears: event
uses: [legal-request.f.source]
cases: [outside, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made]
remembers: the one deployment record for Gmail, until a legal admin disconnects Gmail
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Gmail needs only a sign-in as the legal mailbox; nothing is pasted anywhere."
  - pm:request-2026-11-21-channel-deploy.md "The admin signs in as the legal mailbox, never as a lawyer's own account."
```

#### legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox · A connected Gmail shows Listening and the address it listens to
**While** Gmail is connected, **the system shall** show it as listening, with the address of the mailbox the connection signed in as, and nothing to paste.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox
ears: state
uses: [legal-request.f.where]
cases: [call-fails]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-a-paused-or-failed-channel]
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "The app shows the channel as listening. The trigger checks the mailbox every 10 seconds, so there is no URL."
  - pm:request-2026-11-21-channel-deploy.md "Intake inbox: Requests sent here are picked up by Clavia."
```

The design draws the inbox address as fixed words. The mailbox is the one the admin signed in as,
so the address comes from the connection.

#### legal-intake-settings.connect-gmail-mailbox.r.always-cc · Whether people are copied on every reply Clavia sends from the mailbox
**When** Clavia replies from legal's mailbox, **the system shall** copy the people q.legal-intake-settings-gmail-always-cc settles, and nobody else.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.always-cc
ears: event
uses: [legal-request.f.where]
cases: [outside-must-not-hold]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-gmail-always-cc]
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Always CC: These people are copied on every reply Clavia sends to a requester."
```

#### legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard · Whose mail the mailbox hears
**When** mail is sent or copied to legal's mailbox, **the system shall** hear it, from any sender, and set no sender filter on the deployment.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard
ears: event
uses: [legal-request.f.source]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
proofs: []
sources:
  - pm:answers.md "Mail sent or copied to that address is an ask for legal"
```

#### legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox · One deployment of Clavia per mailbox
**If** legal's Gmail mailbox already has a deployment of Clavia (made from the app, on the platform, or by another legal admin or a retry at the same moment), **then the system shall** do what q.legal-intake-settings-one-deployment-per-channel settles, and never leave two listeners on one mailbox, which would answer every mail twice.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox
ears: unwanted
uses: [legal-request.f.source]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-one-deployment-per-channel]
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
proofs: []
sources:
  - pm:answers.md "one shared legal mailbox, connected once by a Legal Admin"
```

#### legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails · A legal admin sets the team name emails sign off with, on the mailbox connection
**When** a legal admin saves Team name for emails on the Gmail mailbox connection, **the system shall** store the same one value, legal-intake-settings.f.email-team-name, so Outlook and Gmail sign off alike, falling back to the company name plus Legal while it is empty.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails
ears: event
uses: [legal-intake-settings.f.email-team-name, legal-intake-settings.f.company]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-12-01.legal-sets-the-email-team-name
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-names-the-team]
proofs: [proof.the-email-sign-off-uses-the-team-name-for-emails]
sources:
  - pm:request-2026-12-01-plain-email-format.md "Legal admin sets it (Recommended)"
  - pm:request-2026-12-01-plain-email-format.md "until it is set, the company name plus"
```

## 3. Examples

```example
id: legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail
rules: [legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox, legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.always-cc, legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard]
case: outside
states: []
given:
  - Lena, a legal admin, can sign in as legal@ the company's shared legal mailbox
  - Gmail is not connected
when: Lena connects Gmail and signs in as the legal mailbox
then:
  - the Gmail connection is made, Clavia is deployed to it, and one deployment record joins them
  - Gmail shows Listening and the address legal@, with nothing to paste
  - read back: Priya mails legal@, and within 5 minutes her mail is heard and Clavia replies
proof: none
```

```example
id: legal-intake-settings.connect-gmail-mailbox.x.not-connected
rules: [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected]
case: deleted-link
states: []
given:
  - nobody has connected a Gmail mailbox
when: Priya asks legal through a Gmail mailbox
then:
  - nothing is noticed and nothing comes back
  - the place where channels are connected shows Gmail as Not connected
  - read back: after an admin connects a Gmail mailbox, Priya's next ask is noticed; the old one is not
proof: none
```

```example
id: legal-intake-settings.connect-gmail-mailbox.x.what-is-granted
rules: [legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read, legal-intake-settings.connect-gmail-mailbox.r.which-mailbox]
case: outside
states: []
given:
  - Lena, a legal admin, connects a Gmail mailbox on the platform
when: the platform shows what the app asks to read
then:
  - it lists the new mail of that one mailbox, and replying from it, and nothing else
  - read back: the place where channels are connected shows Gmail as Connected
proof: none
```

```example
id: legal-intake-settings.connect-gmail-mailbox.x.lena-names-the-team
rules: [legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails]
case: empty-input
states: []
given:
  - the company name is Acme, and legal's Gmail mailbox is connected with Team name for emails empty
when: Lena, a legal admin, sets Team name for emails to Acme Legal and Commercial, and saves
then:
  - emails Clavia sends from then on sign off Kind regards, Acme Legal and Commercial; before the save they signed off Kind regards, Acme Legal
  - read back: after a reload the field still reads Acme Legal and Commercial
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a channel is connected.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.connect-gmail-mailbox.k.same-time | same-time | legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox |
| legal-intake-settings.connect-gmail-mailbox.k.input-while-busy | input-while-busy | legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox |
| legal-intake-settings.connect-gmail-mailbox.k.changed-while-open | changed-while-open | n/a: Team name for emails is one value; the save that lands last is the one kept |
| legal-intake-settings.connect-gmail-mailbox.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-gmail-mailbox.k.outside | outside | legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-gmail-mailbox.k.who-may | who-may | legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox |
| legal-intake-settings.connect-gmail-mailbox.k.server-check | server-check | legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected |
| legal-intake-settings.connect-gmail-mailbox.k.time | time | n/a: a connection holds until an admin removes it on the platform |
| legal-intake-settings.connect-gmail-mailbox.k.empty-input | empty-input | legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard |
| legal-intake-settings.connect-gmail-mailbox.k.deleted-link | deleted-link | legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected |
| legal-intake-settings.connect-gmail-mailbox.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-gmail-mailbox.k.outside-value | outside-value | legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-gmail-mailbox.k.outside-must-not-hold | outside-must-not-hold | legal-intake-settings.connect-gmail-mailbox.r.always-cc |
| legal-intake-settings.connect-gmail-mailbox.k.part-done | part-done | legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox |
| legal-intake-settings.connect-gmail-mailbox.k.call-fails | call-fails | legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox |

## 7. Screen text that must match
None: Gmail's words (Connect, Intake inbox, Always CC, Disconnect) are drawn once on screen.deployments in screens/part-9-settings.md, from the design.

## 8. Open questions

```question
id: q.legal-intake-settings-gmail-always-cc
blocks: [legal-intake-settings.connect-gmail-mailbox.r.always-cc]
ask: Should a legal admin keep an Always CC list, copied on every reply Clavia sends from legal's mailbox? The design draws one, with people from the directory and any typed address. A CC list sends every reply, and what it says about a contract, to more people, including addresses outside the company. Nothing in the platform's Gmail deployment copies anyone today, and the book has no answer on who a mail reply is addressed to. If there is a list, where it is kept, who sees it and what erases it are part of the answer.
options: [no Always CC: a reply goes only to the person who mailed | an Always CC list of people in the directory only, kept with the Gmail deployment, seen by legal admins, erased when a person is taken off or Gmail is disconnected | an Always CC list of anyone, as the design draws it, kept and erased the same way]
recommended: no Always CC: a reply goes only to the person who mailed
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```


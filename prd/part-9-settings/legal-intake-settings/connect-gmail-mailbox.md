---
id: legal-intake-settings.connect-gmail-mailbox
kind: action
thing: legal-intake-settings
verb: domain
title: Set up a Gmail plugin so Clavia hears its intake mailbox
feature: feat.intake-channels.scope.plugin-setup
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-setup-gmail-finish, screen.settings.plugin-setup-mailbox-hide]
started_by: []
touches: []
writes_fields: [legal-intake-settings.f.email-team-name, legal-plugin.f.status, legal-plugin.f.connection, legal-plugin.f.mailbox, legal-plugin.f.created-by, legal-plugin.f.set-up-at]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Set up a Gmail plugin so Clavia hears its intake mailbox

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-gmail-mailbox.md](../../answers/legal-intake-settings-connect-gmail-mailbox.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin sets up a Gmail plugin from Settings › Plugins: it
connects one shared intake mailbox by Google sign-in, in two steps, and Clavia then picks up every
request sent to it. There may be several Gmail plugins (dec.2026-12-02.several-plugins-of-one-kind).
The Outlook plugin's setup is the same with a Microsoft sign-in
(legal-intake-settings.connect-outlook-mailbox).

## 2. Rules

#### legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected · It listens only where a Gmail plugin is Live
**While** no Gmail plugin is Live on a mailbox, **the system shall** let mail to it reach nobody; on Plugins a stopped one reads Disconnected, and an unfinished setup leaves no row.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected
ears: state
uses: [legal-plugin.f.status, legal-plugin.f.mailbox]
cases: [outside, deleted-link]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.not-connected]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states"
  - pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)"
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

#### legal-intake-settings.connect-gmail-mailbox.r.which-mailbox · Each Gmail plugin listens to one shared intake mailbox, never a person's own
**When** a Gmail plugin is set up, **the system shall** read the one shared intake mailbox it signed in as, and no person's own inbox.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.which-mailbox
ears: event
uses: [legal-plugin.f.mailbox]
cases: [outside]
states: []
level: main
status: decided
decision: dec.2026-12-02.several-plugins-of-one-kind
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.what-is-granted]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Email plugins connect one shared intake mailbox by OAuth in two steps; Clavia then picks up every request sent to it."
  - pm:request-2026-12-02-settings-plugins.md "Use the shared inbox people send legal requests to, not your own account."
  - pm:request-2026-12-02-settings-plugins.md "Yes, several instances (Recommended)"
```

Before 2026-12-02 the book held a single legal mailbox for all of Intake
(q.legal-request-channel-which-mailbox-listens). Now every Gmail plugin names its own, and a tenant
may have several.

#### legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens
**When** Finish is pressed at the end of a Gmail setup, **the system shall** put Clavia on the picked mailbox, save the deployment record that joins Clavia, the connection and the listener, and show the plugin Live only once the listener reads as live. A second press while it runs starts nothing new.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox
ears: event
uses: [legal-request.f.source]
cases: [outside, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-intake-settings-how-a-channel-connection-is-made]
remembers: the plugin's deployment record, until the tenant is gone, as a plugin is never deleted and Re-authorize reuses it
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
proofs: []
sources:
  - pm:request-2026-11-21-channel-deploy.md "Gmail needs only a sign-in as the legal mailbox; nothing is pasted anywhere."
  - pm:request-2026-11-21-channel-deploy.md "The admin signs in as the legal mailbox, never as a lawyer's own account."
```

#### legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox · A live email plugin's page shows its intake mailbox
**While** a Gmail or Outlook plugin is Live, **the system shall** show, under Intake inbox on its page, the mailbox it signed in as, as a chip, and nothing to paste.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox
ears: state
uses: [legal-plugin.f.mailbox]
cases: [call-fails]
states: [legal-plugin.s.live]
level: edge
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "On the plugin page (live only) — an Intake inbox section:"
  - pm:request-2026-12-02-settings-plugins.md "The connected mailbox as a chip."
```

#### legal-intake-settings.connect-gmail-mailbox.r.always-cc · Always CC is set on the plugin's page
**When** Clavia replies from a Gmail or Outlook plugin's mailbox to an ask sent to it, **the system shall** copy that plugin's Always CC as legal-plugin.set-always-cc.r.who-is-copied-and-on-what says, and nobody else.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.always-cc
ears: event
uses: [legal-plugin.f.always-cc]
cases: [outside-must-not-hold]
states: []
level: edge
status: decided
decision: dec.2026-12-02.always-cc-takes-any-address-on-intake-replies
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Any address, intake only (Recommended)"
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

#### legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox · A mailbox another live plugin uses may be picked again, and then Clavia answers twice
**When** a legal admin picks, at Choose a connection, a mailbox another live plugin already listens to, **the system shall** allow it, and both plugins hear and answer every mail to it.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox
ears: event
uses: [legal-plugin.f.connection, legal-plugin.f.mailbox]
cases: [same-time]
states: []
level: edge
status: decided
decision: dec.2026-12-02.a-connection-may-serve-several-plugins
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Allow it"
  - pm:request-2026-12-02-settings-plugins.md "any connection can be picked; two live plugins on one connection answer twice; it is the admin's call"
```

The id keeps its old words.

#### legal-intake-settings.connect-gmail-mailbox.r.the-two-steps · Gmail setup is two steps: choose a mailbox, then turn it on
**When** a legal admin sets up Gmail, **the system shall** show the step Choose a connection, Pick the mailbox Clavia listens to, or add a new one., listing the tenant's mailboxes as a radio list with Continue and + Add a connection, or There is no Gmail connection on this tenant yet. with + Add a connection when there is none, then the step Turn it on, Clavia starts picking up requests sent to that inbox.; and **when** Finish is pressed, **the system shall** close setup, set the plugin Live, and show the toast Clavia is listening to {Mailbox}.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.the-two-steps
ears: event
uses: [legal-plugin.f.mailbox, legal-plugin.f.status]
cases: [empty-input, outside]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Pick the mailbox Clavia listens to, or add a new one."
  - pm:request-2026-12-02-settings-plugins.md "There is no Gmail connection on this tenant yet."
  - pm:request-2026-12-02-settings-plugins.md "Clavia starts picking up requests sent to that inbox."
  - pm:request-2026-12-02-settings-plugins.md "Finish closes setup, sets the plugin Live, and shows a toast confirming Clavia is listening to the mailbox."
```

#### legal-intake-settings.connect-gmail-mailbox.r.the-mailbox-sign-in · + Add a connection signs in as the team's legal mailbox
**When** a legal admin presses + Add a connection, **the system shall** open Sign in with Google for Gmail, or Sign in with Microsoft for Outlook, saying Sign in as your team's legal mailbox and Use the shared inbox people send legal requests to, not your own account., with an Email box that refuses an invalid address with Enter a valid email address; and once the sign-in succeeds, **the system shall** add the mailbox at the top of the list, pick it, and sum the step up as Using and the address.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.the-mailbox-sign-in
ears: event
uses: [legal-plugin.f.mailbox, legal-plugin.f.connection]
cases: [empty-input, outside-value]
states: []
level: edge
status: decided
decision: dec.2026-12-02.plugin-setup-follows-the-doc
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Sign in as your team's legal mailbox"
  - pm:request-2026-12-02-settings-plugins.md "Use the shared inbox people send legal requests to, not your own account."
  - pm:request-2026-12-02-settings-plugins.md "After sign-in the new mailbox is added to the top of the list and selected."
```

#### legal-intake-settings.connect-gmail-mailbox.r.hide-a-mailbox · The × on a mailbox hides it from the list, and a mailbox in use has none
**When** a legal admin presses the × on a mailbox in the Choose a connection list, **the system shall** take it off that list only and delete no connection; and **while** a live plugin uses a mailbox, **the system shall** show no × on it.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.hide-a-mailbox
ears: event
uses: [legal-plugin.f.connection]
cases: [deleted-link, scope]
states: []
level: edge
status: decided
decision: dec.2026-12-02.a-mailbox-x-only-hides-it
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.lena-hides-an-old-mailbox]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Existing mailboxes as a radio list; each has an × to remove it from the list."
  - pm:request-2026-12-02-settings-plugins.md "Hide it, not if in use (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "removes it from that list only, the connection is not deleted; no × on a mailbox a live plugin uses"
```

Where a hidden mailbox is remembered, so it stays off the list, goes with
q.legal-plugin-how-a-plugin-is-stored.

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
rules: [legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox, legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox, legal-intake-settings.connect-gmail-mailbox.r.always-cc, legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard, legal-intake-settings.connect-gmail-mailbox.r.the-two-steps, legal-intake-settings.connect-gmail-mailbox.r.the-mailbox-sign-in]
case: outside
states: []
given:
  - Lena is a legal admin; the tenant has no Gmail connection
when: Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish
then:
  - legal@ is refused with Enter a valid email address
  - legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com
  - the toast Clavia is listening to legal@lumen.com shows
  - read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard
proof: none
```

```example
id: legal-intake-settings.connect-gmail-mailbox.x.lena-hides-an-old-mailbox
rules: [legal-intake-settings.connect-gmail-mailbox.r.hide-a-mailbox]
case: deleted-link
states: []
given:
  - the tenant has the mailboxes old-legal@lumen.com and legal@lumen.com; a live Gmail plugin uses legal@lumen.com
when: Lena adds Gmail 2 and presses × on old-legal@lumen.com
then:
  - old-legal@lumen.com leaves the list and its connection is not deleted
  - legal@lumen.com shows no ×
  - read back: the platform still holds the old-legal@lumen.com connection
proof: none
```

```example
id: legal-intake-settings.connect-gmail-mailbox.x.not-connected
rules: [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected]
case: deleted-link
states: []
given:
  - no Gmail plugin is Live on legal@lumen.com
when: Omar mails legal@lumen.com
then:
  - Clavia hears nothing and does not reply
  - read back: Plugins shows no Live Gmail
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
| legal-intake-settings.connect-gmail-mailbox.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-gmail-mailbox.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-gmail-mailbox.k.time | time | n/a: a plugin holds until a legal admin disconnects it |
| legal-intake-settings.connect-gmail-mailbox.k.empty-input | empty-input | legal-intake-settings.connect-gmail-mailbox.r.the-two-steps |
| legal-intake-settings.connect-gmail-mailbox.k.deleted-link | deleted-link | legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected |
| legal-intake-settings.connect-gmail-mailbox.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-gmail-mailbox.k.outside-value | outside-value | legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-gmail-mailbox.k.outside-must-not-hold | outside-must-not-hold | legal-intake-settings.connect-gmail-mailbox.r.always-cc |
| legal-intake-settings.connect-gmail-mailbox.k.part-done | part-done | legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox |
| legal-intake-settings.connect-gmail-mailbox.k.call-fails | call-fails | legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox |

## 7. Screen text that must match
None: not built yet, so no screen text is checked against code. The words the doc gives, drawn in screens/part-9-settings.md, are screen.settings.plugin-setup: Choose a connection; Pick the mailbox Clavia listens to, or add a new one.; Continue; + Add a connection; There is no Gmail connection on this tenant yet.; Sign in with Google; Sign in with Microsoft; Sign in as your team's legal mailbox; Enter a valid email address; Turn it on; Clavia starts picking up requests sent to that inbox.; Finish — screen.settings.plugin-page: Intake inbox — screen.settings.toast: Clavia is listening to {Mailbox}.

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
status: answered
answer: pm:request-2026-12-02-settings-plugins.md "Any address, intake only (Recommended)": any valid address, outside the company too, on Clavia's replies to asks in that mailbox only. Carried by dec.2026-12-02.always-cc-takes-any-address-on-intake-replies
```


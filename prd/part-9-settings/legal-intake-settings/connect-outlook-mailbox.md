---
id: legal-intake-settings.connect-outlook-mailbox
kind: action
thing: legal-intake-settings
verb: domain
title: Set up an Outlook plugin so Clavia hears its intake mailbox
feature: feat.intake-channels.scope.plugin-setup
who_may: [actor.legal-admin]
started_from: [screen.settings.plugin-setup-outlook-finish]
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

# Set up an Outlook plugin so Clavia hears its intake mailbox

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-outlook-mailbox.md](../../answers/legal-intake-settings-connect-outlook-mailbox.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin sets up an Outlook plugin from Settings › Plugins, as
a Gmail one is set up (legal-intake-settings.connect-gmail-mailbox) but with Sign in with Microsoft,
and mail sent or copied to its intake mailbox becomes an ask. It is not the Outlook row on
Connectors, which is each person's own for Email with Outlook (dec.2026-11-16.connector-levels); the
two stay as they are (dec.2026-12-02.plugins-under-connections).

## 2. Rules

#### legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected · It reads no mail where no Outlook plugin is Live
**While** no Outlook plugin is Live on an intake mailbox, **the system shall** read no mail there, and Plugins shows a Disconnected one as Disconnected.

```rule
id: legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected
ears: state
uses: [legal-plugin.f.status]
cases: [outside, deleted-link]
states: []
level: main
status: decided
decision: dec.2026-12-02.plugins-under-connections
questions: []
examples: [legal-intake-settings.connect-outlook-mailbox.x.not-connected]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states"
  - pm:request-2026-12-02-settings-plugins.md "Keep both as they are (Recommended)"
```

Until 2026-12-02 it said Not connected on a Connectors row.

#### legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read · Connecting an Outlook mailbox gives the app only what the doorways need
**When** Outlook grants access, **the system shall** take that one Outlook mailbox's new mail and the right to reply from it only.

```rule
id: legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-outlook-mailbox.x.what-is-granted]
proofs: []
sources:
  - pm:answers.md "Clavia must be able to see every channel where legal might be named, which is a wider connection than any other option needed"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
```

#### legal-intake-settings.connect-outlook-mailbox.r.which-mailbox · Each Outlook plugin listens to its own shared intake mailbox
**When** a legal admin sets up an Outlook plugin, **the system shall** listen on the shared mailbox it signed in as, never on a person's own, in the two steps and with the sign-in and × of legal-intake-settings.connect-gmail-mailbox, Sign in with Microsoft in place of Google, and the toast Clavia is listening to {Mailbox}.

```rule
id: legal-intake-settings.connect-outlook-mailbox.r.which-mailbox
ears: event
uses: [legal-plugin.f.mailbox]
cases: [outside]
states: []
level: main
status: decided
decision: dec.2026-12-02.several-plugins-of-one-kind
questions: []
examples: [legal-intake-settings.connect-outlook-mailbox.x.what-is-granted]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Add a connection opens"
  - pm:request-2026-12-02-settings-plugins.md "Clavia picks up intake requests sent to your team inbox in Outlook."
  - pm:request-2026-12-02-settings-plugins.md "Yes, several instances (Recommended)"
```

#### legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails · A legal admin sets the team name emails sign off with, on the mailbox connection
**When** a legal admin fills in Team name for emails on the Outlook mailbox connection in Settings and saves it, **the system shall** keep it as legal-intake-settings.f.email-team-name, the name every email from legal's mailbox signs off with; **while** it is empty, emails sign off with the company name plus Legal.

```rule
id: legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails
ears: event
uses: [legal-intake-settings.f.email-team-name, legal-intake-settings.f.company]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-12-01.legal-sets-the-email-team-name
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-intake-settings.connect-outlook-mailbox.x.lena-names-the-team]
proofs: [proof.the-email-sign-off-uses-the-team-name-for-emails]
sources:
  - pm:request-2026-12-01-plain-email-format.md "Legal admin sets it (Recommended)"
  - pm:request-2026-12-01-plain-email-format.md "until it is set, the company name plus"
```

## 3. Examples

```example
id: legal-intake-settings.connect-outlook-mailbox.x.not-connected
rules: [legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected]
case: deleted-link
states: []
given:
  - Outlook 2 was disconnected; it listened on intake@lumen.com
when: Omar mails intake@lumen.com
then:
  - no mail is read there and Omar gets no reply
  - read back: Plugins shows Outlook 2 as Disconnected
proof: none
```

```example
id: legal-intake-settings.connect-outlook-mailbox.x.what-is-granted
rules: [legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read, legal-intake-settings.connect-outlook-mailbox.r.which-mailbox]
case: outside
states: []
given:
  - Lena, a legal admin, connects an Outlook mailbox on the platform
when: the platform shows what the app asks to read
then:
  - it lists the new mail of that one mailbox, and replying from it, and nothing else
  - read back: Settings › Connectors shows an Outlook mailbox as Connected
proof: none
```

```example
id: legal-intake-settings.connect-outlook-mailbox.x.lena-names-the-team
rules: [legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails]
case: empty-input
states: []
given:
  - the company name is Acme, and legal's Outlook mailbox is connected with Team name for emails empty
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
| legal-intake-settings.connect-outlook-mailbox.k.same-time | same-time | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-outlook-mailbox.k.changed-while-open | changed-while-open | n/a: Team name for emails is one value; the save that lands last is the one kept |
| legal-intake-settings.connect-outlook-mailbox.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-outlook-mailbox.k.outside | outside | legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-outlook-mailbox.k.who-may | who-may | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-outlook-mailbox.k.server-check | server-check | legal-plugin.r.only-a-legal-admin |
| legal-intake-settings.connect-outlook-mailbox.k.time | time | n/a: a plugin holds until a legal admin disconnects it |
| legal-intake-settings.connect-outlook-mailbox.k.empty-input | empty-input | legal-intake-settings.connect-gmail-mailbox.r.the-two-steps |
| legal-intake-settings.connect-outlook-mailbox.k.deleted-link | deleted-link | legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected |
| legal-intake-settings.connect-outlook-mailbox.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-outlook-mailbox.k.outside-value | outside-value | legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-outlook-mailbox.k.outside-must-not-hold | outside-must-not-hold | n/a: connecting sends nothing to people |
| legal-intake-settings.connect-outlook-mailbox.k.part-done | part-done | n/a: it writes nothing of the app's |
| legal-intake-settings.connect-outlook-mailbox.k.call-fails | call-fails | legal-plugin.refresh.r.a-rejected-token-disconnects |
| legal-intake-settings.connect-outlook-mailbox.k.input-while-busy | input-while-busy | legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox |

## 7. Screen text that must match
None: the Outlook setup's words are Gmail's, on legal-intake-settings.connect-gmail-mailbox, with Sign in with Microsoft.

## 8. Open questions


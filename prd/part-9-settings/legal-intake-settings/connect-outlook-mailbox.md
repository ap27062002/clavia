---
id: legal-intake-settings.connect-outlook-mailbox
kind: action
thing: legal-intake-settings
verb: domain
title: Connect an Outlook mailbox so Clavia can hear asks there
feature: feat.intake-channels.scope.four-channels
who_may: [actor.legal-admin]
started_from: [actor.legal-admin]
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

# Connect an Outlook mailbox so Clavia can hear asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-outlook-mailbox.md](../../answers/legal-intake-settings-connect-outlook-mailbox.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A legal admin connects legal's own Outlook mailbox, and mail sent or copied to it becomes an ask. It is not the Outlook row of Email with Outlook, which is each person's own (dec.2026-11-16.connector-levels). Which mailbox it is: q.legal-request-channel-which-mailbox-listens.

## 2. Rules

#### legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected · It listens only while an Outlook mailbox is connected, and says so on Settings when it is not
**While** legal's Outlook mailbox is unconnected, **the system shall** read no mail there; its Connectors row says Not connected.

```rule
id: legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected
ears: state
uses: [legal-request.f.source]
cases: [outside, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-outlook-mailbox.x.not-connected]
proofs: []
sources:
  - pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
```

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

#### legal-intake-settings.connect-outlook-mailbox.r.which-mailbox · One legal mailbox on Outlook is connected
**When** a legal admin connects Outlook for Intake, **the system shall** listen on legal's one shared mailbox, never on a person's own.

```rule
id: legal-intake-settings.connect-outlook-mailbox.r.which-mailbox
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-outlook-mailbox.x.what-is-granted]
proofs: []
sources:
  - pm:answers.md "Email is the same shape"
  - pm:answers.md "one shared legal mailbox, connected once by a Legal Admin, separate from the personal Outlook row that Email with Outlook uses"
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
  - nobody has connected an Outlook mailbox
when: Priya asks legal through an Outlook mailbox
then:
  - nothing is noticed and nothing comes back
  - Settings › Connectors shows an Outlook mailbox as Not connected, with Ask your admin to set this up.
  - read back: after an admin connects an Outlook mailbox, Priya's next ask is noticed; the old one is not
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
| legal-intake-settings.connect-outlook-mailbox.k.same-time | same-time | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-outlook-mailbox.k.changed-while-open | changed-while-open | n/a: Team name for emails is one value; the save that lands last is the one kept |
| legal-intake-settings.connect-outlook-mailbox.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-outlook-mailbox.k.outside | outside | legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-outlook-mailbox.k.who-may | who-may | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-outlook-mailbox.k.server-check | server-check | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-outlook-mailbox.k.time | time | n/a: a connection holds until an admin removes it on the platform |
| legal-intake-settings.connect-outlook-mailbox.k.empty-input | empty-input | n/a: the admin picks the workspace on the platform's own page |
| legal-intake-settings.connect-outlook-mailbox.k.deleted-link | deleted-link | legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected |
| legal-intake-settings.connect-outlook-mailbox.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-outlook-mailbox.k.outside-value | outside-value | legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-outlook-mailbox.k.outside-must-not-hold | outside-must-not-hold | n/a: connecting sends nothing to people |
| legal-intake-settings.connect-outlook-mailbox.k.part-done | part-done | n/a: it writes nothing of the app's |
| legal-intake-settings.connect-outlook-mailbox.k.call-fails | call-fails | n/a: a failed connect on the platform leaves Not connected, and listens-only-where-connected holds |

## 7. Screen text that must match
None: the Connectors row is the one SharePoint and DocuSign already use; its words are on screens/part-9-settings.md for those rows.

## 8. Open questions


---
id: legal-intake-settings.connect-gmail-mailbox
kind: action
thing: legal-intake-settings
verb: domain
title: Connect a Gmail mailbox so Clavia can hear asks there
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

# Connect a Gmail mailbox so Clavia can hear asks there

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-connect-gmail-mailbox.md](../../answers/legal-intake-settings-connect-gmail-mailbox.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Legal's Gmail mailbox, connected once by a legal admin. Gmail is marked gated on kinds-legal-request-source.md, and the PM named it for Intake part 2.

## 2. Rules

#### legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected · It listens only while a Gmail mailbox is connected, and says so on Settings when it is not
**While** no Gmail mailbox is connected, **the system shall** let Gmail asks reach nobody, and Settings shows Gmail as Not connected.

```rule
id: legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected
ears: state
uses: [legal-request.f.source]
cases: [outside, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-intake-settings.connect-gmail-mailbox.x.not-connected]
proofs: []
sources:
  - pm:answers.md "SharePoint and DocuSign are the organization's connections and Outlook is each person's own"
  - pm:answers.md "a Channels tab of its own in Settings, gated to a Legal Admin, leaving Connectors for the document tools"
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

## 3. Examples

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
  - Settings › Connectors shows a Gmail mailbox as Not connected, with Ask your admin to set this up.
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
  - read back: Settings › Connectors shows a Gmail mailbox as Connected
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a channel is connected.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.connect-gmail-mailbox.k.same-time | same-time | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-gmail-mailbox.k.copy | copy | n/a: a connection is never copied |
| legal-intake-settings.connect-gmail-mailbox.k.outside | outside | legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-gmail-mailbox.k.who-may | who-may | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-gmail-mailbox.k.server-check | server-check | q.legal-request-channel-where-each-channel-is-connected |
| legal-intake-settings.connect-gmail-mailbox.k.time | time | n/a: a connection holds until an admin removes it on the platform |
| legal-intake-settings.connect-gmail-mailbox.k.empty-input | empty-input | n/a: the admin picks the workspace on the platform's own page |
| legal-intake-settings.connect-gmail-mailbox.k.deleted-link | deleted-link | legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected |
| legal-intake-settings.connect-gmail-mailbox.k.read-cap | read-cap | n/a: it reads nothing of the app |
| legal-intake-settings.connect-gmail-mailbox.k.outside-value | outside-value | legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read |
| legal-intake-settings.connect-gmail-mailbox.k.outside-must-not-hold | outside-must-not-hold | n/a: connecting sends nothing to people |
| legal-intake-settings.connect-gmail-mailbox.k.part-done | part-done | n/a: it writes nothing of the app's |
| legal-intake-settings.connect-gmail-mailbox.k.call-fails | call-fails | n/a: a failed connect on the platform leaves Not connected, and listens-only-where-connected holds |

## 7. Screen text that must match
None: the Connectors row is the one SharePoint and DocuSign already use; its words are on screens/part-9-settings.md for those rows.

## 8. Open questions


---
id: legal-intake-settings.let-a-channel-caller-create
kind: action
thing: legal-intake-settings
verb: domain
title: Let a channel make a request though it is not a signed-in person
feature: feat.intake-channels.scope.a-channel-may-create
who_may: [actor.channel]
started_from: []
started_by: [legal-request.raise-from-channel, legal-request.lift-out-joined-ask, legal-request.submit-slack-form]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-intake-settings.legal-intake-create-request.r.a-channel-call-keeps-its-sender -> legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender, legal-intake-settings.legal-intake-create-request.x.a-channel-files-for-a-guest -> legal-intake-settings.let-a-channel-caller-create.x.a-channel-files-for-a-guest, legal-intake-settings.legal-intake-create-request.x.a-browser-claims-to-be-slack -> legal-intake-settings.let-a-channel-caller-create.x.a-browser-claims-to-be-slack]
---

# Let a channel make a request though it is not a signed-in person

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-intake-settings-let-a-channel-caller-create.md](../../answers/legal-intake-settings-let-a-channel-caller-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A request raised from Slack, Teams or a mailbox is made by the one create run, `Legal Intake | Create Request`, called as the channel. Today the wrapper in front of that run lets a call through only when a person is signed in (`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "boolean signedIn = hasId || email"`), so it would refuse every channel call. This piece lets a real channel call through and keeps the sender it names. A browser that only says it is Slack must not get through. How the run tells the two apart is a one-way question for engineering.

## 2. Rules

#### legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender · A call from a channel is let through as the channel, and keeps the sender it names, user or not
**When** this run is called as actor.channel, **the system shall** let the call through the gate as the channel and not as a signed-in person, write the source, `where` and `thread` it sends, and keep the sender it names as the submitter: their user key when one matched, and otherwise a name and an address only.

```rule
id: legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender
ears: event
uses: [legal-request.f.submitter, legal-request.f.source, legal-request.f.where, legal-request.f.thread]
cases: [who-may, server-check]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-how-the-run-knows-the-channel-called]
level: edge
examples: [legal-intake-settings.let-a-channel-caller-create.x.a-channel-files-for-a-guest, legal-intake-settings.let-a-channel-caller-create.x.a-browser-claims-to-be-slack, legal-intake-settings.let-a-channel-caller-create.x.a-matched-sender-keeps-their-key]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "boolean signedIn = hasId || email"
  - pm:answers.md "accept an ask from an address the workspace has no user for, keeping the sender as a name and an address only"
```

What the PM settled is that nothing is turned away: legal-request.raise-from-channel.r.an-unmatched-sender-routes-like-any-other.
What is open is how the gate tells a real channel call from a browser that sends `source: slack`.
Today the gate refuses a caller who is not signed in
(legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger),
which would refuse every channel call.

## 3. Examples

```example
id: legal-intake-settings.let-a-channel-caller-create.x.a-channel-files-for-a-guest
rules: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender]
case: who-may
states: []
given:
  - the Slack channel connection raises Dan's ask; Dan (dan@partner.example) has no platform user
when: the channel calls this run with source slack, where #deal-acme, its thread handles, and Dan as the submitter
then:
  - the request is made with Submitted by Dan, dan@partner.example, and no user key
  - read back: the request page shows Dan as the submitter and Slack as the source
proof: none
```

```example
id: legal-intake-settings.let-a-channel-caller-create.x.a-browser-claims-to-be-slack
rules: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender]
case: server-check
states: []
given:
  - Priya is signed in to the app in a browser
when: her browser calls this run with source slack and Dan as the submitter
then:
  - the run does not take Dan as the submitter from a browser call
  - read back: no request names Dan as its submitter
proof: none
```

```example
id: legal-intake-settings.let-a-channel-caller-create.x.a-matched-sender-keeps-their-key
rules: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender]
case: who-may
states: []
given:
  - Omar is a platform user, omar@acme.example, and he is not signed in to the app
  - he mails legal's mailbox and confirms the reply, so the raising calls the create run as the channel
when: the channel calls the create run with source outlook, where the mailbox, the mail's thread, and Omar's user key as the submitter
then:
  - the call is not refused for coming from someone who is not signed in
  - the request is made with Submitted by Omar and his user key
  - read back: the request page shows Omar as the submitter and Outlook as the source
proof: none
```

## 4. Ripple
None: this action changes no link; the request and its submitter are written by the create run.

## 5. People part way through
None: a call is let through or refused at once, and nobody waits inside it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-intake-settings.let-a-channel-caller-create.k.same-time | same-time | legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run |
| legal-intake-settings.let-a-channel-caller-create.k.copy | copy | n/a: nothing is stored by the check |
| legal-intake-settings.let-a-channel-caller-create.k.outside | outside | legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender |
| legal-intake-settings.let-a-channel-caller-create.k.who-may | who-may | legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender |
| legal-intake-settings.let-a-channel-caller-create.k.server-check | server-check | legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender |
| legal-intake-settings.let-a-channel-caller-create.k.time | time | n/a: the check is made when the call arrives |
| legal-intake-settings.let-a-channel-caller-create.k.empty-input | empty-input | legal-intake-settings.let-a-channel-caller-create.x.a-channel-files-for-a-guest |
| legal-intake-settings.let-a-channel-caller-create.k.deleted-link | deleted-link | n/a: a sender's user deleted later leaves the request with the name and address it was given |
| legal-intake-settings.let-a-channel-caller-create.k.read-cap | read-cap | n/a: it checks one call |
| legal-intake-settings.let-a-channel-caller-create.k.outside-value | outside-value | legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender |
| legal-intake-settings.let-a-channel-caller-create.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out |
| legal-intake-settings.let-a-channel-caller-create.k.part-done | part-done | n/a: it writes nothing; the create run undoes its own writes |
| legal-intake-settings.let-a-channel-caller-create.k.call-fails | call-fails | n/a: a refused or failed check writes nothing, and the raising says so in the thread (q.legal-request-channel-a-raise-that-fails) |
| legal-intake-settings.let-a-channel-caller-create.k.spoofed-sender | spoofed-sender | legal-intake-settings.let-a-channel-caller-create.x.a-browser-claims-to-be-slack |

## 7. Screen text that must match
None: this check draws nothing in the app.

## 8. Open questions
None of its own: how the run knows the channel called is q.legal-request-channel-how-the-run-knows-the-channel-called, on legal-request.raise-from-channel.

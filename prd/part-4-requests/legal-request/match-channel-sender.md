---
id: legal-request.match-channel-sender
kind: action
thing: legal-request
verb: domain
title: Match the sender of a channel ask to an app user
feature: feat.intake-channels.scope.who-the-asker-is
who_may: [actor.channel]
started_from: []
started_by: [legal-request.read-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-request.read-channel-ask.r.the-asker-is-matched-by-address -> legal-request.match-channel-sender.r.the-asker-is-matched-by-address, legal-request.read-channel-ask.r.how-the-address-is-found -> legal-request.match-channel-sender.r.how-the-address-is-found, legal-request.read-channel-ask.x.a-sender-with-no-user -> legal-request.match-channel-sender.x.a-sender-with-no-user, legal-request.read-channel-ask.x.a-handle-with-no-address -> legal-request.match-channel-sender.x.a-handle-with-no-address]
---

# Match the sender of a channel ask to an app user

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-match-channel-sender.md](../../answers/legal-request-match-channel-sender.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). The reading needs to know who asked. This run asks the channel for the sender's email address, and looks for a platform user with that address. A sender with no user is still taken, as a name and an address only.

## 2. Rules

#### legal-request.match-channel-sender.r.the-asker-is-matched-by-address · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it
**When** an ask is read, **the system shall** take the sender's email address from the channel and match it to a platform user with that address, and **shall**, when no user has it, still take the ask with the sender kept as a name and an address only.

```rule
id: legal-request.match-channel-sender.r.the-asker-is-matched-by-address
ears: event
uses: [legal-request.f.submitter]
cases: [who-may, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.match-channel-sender.x.a-sender-with-no-user]
proofs: []
sources:
  - pm:answers.md "match on the email address the channel gives, and accept an ask from an address the workspace has no user for, keeping the sender as a name and an address only"
```

How the address is got from Slack and Teams is q.legal-request-channel-how-the-sender-is-matched.

#### legal-request.match-channel-sender.r.how-the-address-is-found · The address is asked of the channel for the sender
**When** the sender is a Slack or Teams handle, **the system shall** ask that channel for the handle's email address, and **shall** keep the sender as a name only when the channel gives no address.

```rule
id: legal-request.match-channel-sender.r.how-the-address-is-found
ears: event
uses: [legal-request.f.submitter]
cases: [outside, empty-input]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-how-the-sender-is-matched]
level: edge
examples: [legal-request.match-channel-sender.x.a-handle-with-no-address]
proofs: []
sources:
  - pm:answers.md "match on the email address the channel gives"
```

#### legal-request.match-channel-sender.r.a-forged-sender-is-not-matched · A sender whose address the channel cannot vouch for is not matched to a user
**When** a mail fails the mail system's own sender check, or a delivery does not carry the channel's signature, **the system shall** not match it to any user, and keep it as a name and an address only, or drop a delivery with no signature.

```rule
id: legal-request.match-channel-sender.r.a-forged-sender-is-not-matched
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-forged-sender]
level: edge
examples: [legal-request.match-channel-sender.x.a-forged-from]
proofs: []
sources:
  - pm:answers.md "match on the email address the channel gives"
```

## 3. Examples

```example
id: legal-request.match-channel-sender.x.a-sender-with-no-user
rules: [legal-request.match-channel-sender.r.the-asker-is-matched-by-address]
case: empty-input
states: []
given:
  - the Slack guest Dan gives dan@partner.example, and no platform user has that address
when: Dan tags the app with "please review this NDA" and lets the reading stand
then:
  - the ask is taken, and the sender is kept as Dan, dan@partner.example, with no user key
  - read back: the new request's Submitted by shows Dan and dan@partner.example
proof: none
```

```example
id: legal-request.match-channel-sender.x.a-handle-with-no-address
rules: [legal-request.match-channel-sender.r.how-the-address-is-found]
case: empty-input
states: []
given:
  - a Slack handle whose profile shows no email address
when: the handle tags the app with a question
then:
  - the sender is kept as the handle's display name only
  - read back: a request raised from it shows the name and no address
proof: none
```

```example
id: legal-request.match-channel-sender.x.a-forged-from
rules: [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched]
case: who-may
states: []
given:
  - Sam is a platform user, sam@acme.example
when: a mail from outside claims to be from sam@acme.example and fails the sender check
then:
  - it is not matched to Sam
  - read back: a request raised from it shows the address only, with no user key
proof: none
```

## 4. Ripple
None: this action changes no link; the submitter is written by the create run.

## 5. People part way through
None: nobody is part way through anything when a sender is matched.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.match-channel-sender.k.same-time | same-time | q.legal-request-channel-how-the-sender-is-matched |
| legal-request.match-channel-sender.k.copy | copy | n/a: nothing is stored |
| legal-request.match-channel-sender.k.outside | outside | legal-request.match-channel-sender.r.how-the-address-is-found |
| legal-request.match-channel-sender.k.who-may | who-may | legal-request.match-channel-sender.r.the-asker-is-matched-by-address |
| legal-request.match-channel-sender.k.server-check | server-check | legal-request.match-channel-sender.r.a-forged-sender-is-not-matched |
| legal-request.match-channel-sender.k.time | time | n/a: the match is made when the ask is read |
| legal-request.match-channel-sender.k.empty-input | empty-input | legal-request.match-channel-sender.r.how-the-address-is-found |
| legal-request.match-channel-sender.k.deleted-link | deleted-link | n/a: a user deleted later leaves the request with the name and address it was given |
| legal-request.match-channel-sender.k.read-cap | read-cap | n/a: it looks up one address |
| legal-request.match-channel-sender.k.outside-value | outside-value | legal-request.match-channel-sender.r.how-the-address-is-found |
| legal-request.match-channel-sender.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out |
| legal-request.match-channel-sender.k.part-done | part-done | n/a: it writes nothing |
| legal-request.match-channel-sender.k.call-fails | call-fails | q.legal-request-channel-how-the-sender-is-matched |
| legal-request.match-channel-sender.k.spoofed-sender | spoofed-sender | legal-request.match-channel-sender.r.a-forged-sender-is-not-matched |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-channel-how-the-sender-is-matched
blocks: [legal-request.match-channel-sender.r.how-the-address-is-found]
ask: The channel gives a handle, not an address. How is the address found? The platform can look up a Slack user's profile and a Teams channel member's email.
options: [ask the channel for the handle's profile email each time an ask is read, and keep a name only when it gives none; keep a table of handles and addresses in the app, filled the first time each handle asks; take the address from the platform user who connected the channel]
recommended: ask the channel for the handle's profile email each time an ask is read, and keep a name only when it gives none
default_if_no_answer: ask the channel for the handle's profile email each time an ask is read, and keep a name only when it gives none
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-a-forged-sender
blocks: [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched]
ask: Matching is on the address the channel gives. A mail can claim any From address, and a webhook call can be made by anyone who finds its address. What is checked first?
options: [a mail must pass the mail system's own sender check (SPF and DKIM) to be matched, else it is kept as a name and an address only; a Slack or Teams delivery must carry the channel's signature, else it is dropped | nothing is checked | only Slack and Teams deliveries are checked]
recommended: a mail must pass the mail system's own sender check (SPF and DKIM) to be matched, else it is kept as a name and an address only; a Slack or Teams delivery must carry the channel's signature, else it is dropped
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```


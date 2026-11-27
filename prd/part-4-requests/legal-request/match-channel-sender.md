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

For a forwarded mail, the requester is the person who first sent the mail, and the person who
forwarded it is copied in, as Aashima Chopra answered in chat on 2026-11-24. That holds when the
first sender is outside the company too (dec.2026-11-24.a-forward-of-an-outsiders-mail-has-the-original-sender-as-requester). A mail from outside the company is
taken, as in Slack, with the sender kept as a name and an address only (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack).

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

#### legal-request.match-channel-sender.r.the-requester-is-shown-by-name · The requester is shown by their name everywhere, never their Slack handle
**When** a request is raised from Slack, by a message or by the Slack form, **the system shall** show the requester by their name, the matched user's name or else the name Slack gives for them, wherever the request names its requester, and **shall never** show their Slack handle in its place.

```rule
id: legal-request.match-channel-sender.r.the-requester-is-shown-by-name
ears: event
uses: [legal-request.f.submitter]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.who-the-asker-is
examples: [legal-request.match-channel-sender.x.priya-is-named-not-handled]
proofs: [proof.a-slack-requester-is-shown-by-name]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "3. The requester is shown by their name everywhere, not their Slack handle"
  - pm:request-2026-11-28-slack-message-formats.md "including on form-raised requests. (LB-1095, not built)"
```

The book kept the sender as a name and an address and did not say which name; her list says it.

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

#### legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask · A forwarded mail's requester is its original sender, with the forwarder in CC
**When** a mail to legal's shared address forwards a mail somebody else wrote, **the system shall** take the original sender of the forwarded mail as the requester, match them by their address as any sender is, and copy the person who forwarded it on every mail Clavia sends in that thread.

```rule
id: legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask
ears: event
uses: [legal-request.f.submitter, legal-request.f.thread]
cases: [who-may, outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-who-is-the-requester-of-a-forward]
feature: feat.intake-channels.scope.mail-other-cases
examples: [legal-request.match-channel-sender.x.lena-forwards-omars-mail]
proofs: []
sources:
  - pm:answers.md "the orginal sender is the requester and forwarder is added in CC"
```

#### legal-request.match-channel-sender.r.a-forward-of-an-outsiders-mail · A forward of a mail from outside the company: the original sender is still the requester
**When** somebody in the company forwards to legal's shared address a mail whose original sender is outside the company, **the system shall** take the original sender as the requester, kept as a name and an address only, and copy the person who forwarded it, as for any forward (legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask), and **shall** take the ask as any other.

```rule
id: legal-request.match-channel-sender.r.a-forward-of-an-outsiders-mail
ears: event
uses: [legal-request.f.submitter]
cases: [who-may, outside]
states: []
status: decided
decision: dec.2026-11-24.a-forward-of-an-outsiders-mail-has-the-original-sender-as-requester
questions: [q.legal-request-mail-a-forward-of-an-outsiders-mail]
level: edge
feature: feat.intake-channels.scope.mail-other-cases
examples: [legal-request.match-channel-sender.x.omar-forwards-dans-mail]
proofs: []
sources:
  - pm:answers.md "the orginal sender is the requester"
  - pm:answers.md "original would be requestor"
```

## 3. Examples

```example
id: legal-request.match-channel-sender.x.lena-forwards-omars-mail
rules: [legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask]
case: who-may
states: []
given:
  - Omar (omar@acme.example) mailed Lena "Can legal check the Globex NDA? It is their paper, no due date."; both are in the company
when: Lena forwards Omar's mail, with Globex-NDA.pdf, to legal@acme.example, and Omar replies "yes" to Clavia's reading
then:
  - Omar is the requester, and Lena is copied on Clavia's reading and on every later mail in the thread
  - read back: the new request's Submitted by shows Omar, and its "request created" mail is addressed to Omar with Lena in CC
proof: none
```

```example
id: legal-request.match-channel-sender.x.omar-forwards-dans-mail
rules: [legal-request.match-channel-sender.r.a-forward-of-an-outsiders-mail]
case: who-may
states: []
given:
  - Dan (dan@globex.example) is outside the company and mailed Omar the Globex NDA
when: Omar forwards Dan's mail to legal@acme.example
then:
  - Dan is the requester, kept as a name and an address with no user, and Omar is copied on Clavia's reading and on every later mail in the thread; the ask is not turned away
  - read back: once Dan confirms, the new request's Submitted by shows Dan and dan@globex.example, and its "request created" mail is addressed to Dan with Omar in CC
proof: none
```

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

```example
id: legal-request.match-channel-sender.x.priya-is-named-not-handled
rules: [legal-request.match-channel-sender.r.the-requester-is-shown-by-name]
case: outside-value
states: []
given:
  - Priya Shah's Slack handle is priyas, and she uses the app as Priya Shah
when: Priya raises RQ-2160 from the Slack form
then:
  - RQ-2160 names its requester Priya Shah on the Intake list, on its page and in Clavia's Slack messages
  - read back: nowhere does RQ-2160 show priyas
proof: proof.a-slack-requester-is-shown-by-name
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
| legal-request.match-channel-sender.k.forwarded-mail | forwarded-mail | legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask |
| legal-request.match-channel-sender.k.who-receives | who-receives | legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask |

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

```question
id: q.legal-request-mail-who-is-the-requester-of-a-forward
blocks: [legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask]
ask: A mail to legal's shared address forwards a mail somebody else wrote. Who is the requester?
options: [the person who forwarded it, as the 2026-11-24 request says | the original sender, with the person who forwarded it copied in | the original sender alone]
recommended: the person who forwarded it, as the 2026-11-24 request says
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the second option, not the recommendation, Aashima Chopra on 2026-11-24 in chat - pm:answers.md "the orginal sender is the requester and forwarder is added in CC". It replaces her request's line that the forwarder is the requester
```

```question
id: q.legal-request-mail-a-forward-of-an-outsiders-mail
blocks: [legal-request.match-channel-sender.r.a-forward-of-an-outsiders-mail]
ask: You answered that a forwarded mail's requester is its original sender, with the forwarder in CC. Your request also turns away a mail from outside the company. Somebody in the company forwards legal a mail a customer or supplier wrote. Who is the requester, and does Clavia write to the outside sender?
options: [the forwarder is the requester when the original sender is outside the company, and Clavia never writes to the outside sender | the outside sender is the requester, and the ask is turned away | the outside sender is the requester, and the ask is taken because somebody in the company forwarded it]
recommended: the forwarder is the requester when the original sender is outside the company, and Clavia never writes to the outside sender
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the third option, not the recommendation, Aashima Chopra on 2026-11-24 - pm:answers.md "original would be requestor": the outside sender is the requester, kept as a name and an address, with the forwarder in CC. The ask is taken because no mail from outside is turned away (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack). Carried by dec.2026-11-24.a-forward-of-an-outsiders-mail-has-the-original-sender-as-requester
```

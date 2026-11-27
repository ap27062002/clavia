---
id: book.answer-legal-request-match-channel-sender
kind: generated
title: What happens when someone does this: Match the sender of a channel ask to an app user
status: generated
---

# What happens when: Match the sender of a channel ask to an app user

Action `legal-request.match-channel-sender`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/match-channel-sender.md](../part-4-requests/legal-request/match-channel-sender.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Read a channel ask, say what it is, and wait for the person to let it stand.
- **Its own rules:** 6 (4 decided, 2 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). The reading needs to know who asked. This run asks the channel for the sender's email address, and looks for a platform user with that address. A sender with no user is still taken, as a name and an address only.

For a forwarded mail, the requester is the person who first sent the mail, and the person who
forwarded it is copied in, as Aashima Chopra answered in chat on 2026-11-24. That holds when the
first sender is outside the company too (dec.2026-11-24.a-forward-of-an-outsiders-mail-has-the-original-sender-as-requester). A mail from outside the company is
taken, as in Slack, with the sender kept as a name and an address only (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack).

(from [part-4-requests/legal-request/match-channel-sender.md](../part-4-requests/legal-request/match-channel-sender.md))

## 2. Rules it follows

#### legal-request.match-channel-sender.r.the-asker-is-matched-by-address · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it
**When** an ask is read, **the system shall** take the sender's email address from the channel and match it to a platform user with that address, and **shall**, when no user has it, still take the ask with the sender kept as a name and an address only.
- Status: decided.
- Example legal-request.match-channel-sender.x.a-sender-with-no-user: Given the Slack guest Dan gives dan@partner.example, and no platform user has that address. When Dan tags the app with "please review this NDA" and lets the reading stand. Then the ask is taken, and the sender is kept as Dan, dan@partner.example, with no user key; read back: the new request's Submitted by shows Dan and dan@partner.example.

#### legal-request.match-channel-sender.r.the-requester-is-shown-by-name · The requester is shown by their name everywhere, never their Slack handle
**When** a request is raised from Slack, by a message or by the Slack form, **the system shall** show the requester by their name, the matched user's name or else the name Slack gives for them, wherever the request names its requester, and **shall never** show their Slack handle in its place.
- Status: decided.
- Example legal-request.match-channel-sender.x.priya-is-named-not-handled: Given Priya Shah's Slack handle is priyas, and she uses the app as Priya Shah. When Priya raises RQ-2160 from the Slack form. Then RQ-2160 names its requester Priya Shah on the Intake list, on its page and in Clavia's Slack messages; read back: nowhere does RQ-2160 show priyas.

#### legal-request.match-channel-sender.r.how-the-address-is-found · The address is asked of the channel for the sender
**When** the sender is a Slack or Teams handle, **the system shall** ask that channel for the handle's email address, and **shall** keep the sender as a name only when the channel gives no address.
- Status: unknown; open: q.legal-request-channel-how-the-sender-is-matched.
- Example legal-request.match-channel-sender.x.a-handle-with-no-address: Given a Slack handle whose profile shows no email address. When the handle tags the app with a question. Then the sender is kept as the handle's display name only; read back: a request raised from it shows the name and no address.

#### legal-request.match-channel-sender.r.a-forged-sender-is-not-matched · A sender whose address the channel cannot vouch for is not matched to a user
**When** a mail fails the mail system's own sender check, or a delivery does not carry the channel's signature, **the system shall** not match it to any user, and keep it as a name and an address only, or drop a delivery with no signature.
- Status: unknown; open: q.legal-request-channel-a-forged-sender.
- Example legal-request.match-channel-sender.x.a-forged-from: Given Sam is a platform user, sam@acme.example. When a mail from outside claims to be from sam@acme.example and fails the sender check. Then it is not matched to Sam; read back: a request raised from it shows the address only, with no user key.

#### legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask · A forwarded mail's requester is its original sender, with the forwarder in CC
**When** a mail to legal's shared address forwards a mail somebody else wrote, **the system shall** take the original sender of the forwarded mail as the requester, match them by their address as any sender is, and copy the person who forwarded it on every mail Clavia sends in that thread.
- Status: decided; answered: q.legal-request-mail-who-is-the-requester-of-a-forward.
- Example legal-request.match-channel-sender.x.lena-forwards-omars-mail: Given Omar (omar@acme.example) mailed Lena "Can legal check the Globex NDA? It is their paper, no due date."; both are in the company. When Lena forwards Omar's mail, with Globex-NDA.pdf, to legal@acme.example, and Omar replies "yes" to Clavia's reading. Then Omar is the requester, and Lena is copied on Clavia's reading and on every later mail in the thread; read back: the new request's Submitted by shows Omar, and its "request created" mail is addressed to Omar with Lena in CC.

#### legal-request.match-channel-sender.r.a-forward-of-an-outsiders-mail · A forward of a mail from outside the company: the original sender is still the requester
**When** somebody in the company forwards to legal's shared address a mail whose original sender is outside the company, **the system shall** take the original sender as the requester, kept as a name and an address only, and copy the person who forwarded it, as for any forward (legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask), and **shall** take the ask as any other.
- Status: decided; answered: q.legal-request-mail-a-forward-of-an-outsiders-mail.
- Example legal-request.match-channel-sender.x.omar-forwards-dans-mail: Given Dan (dan@globex.example) is outside the company and mailed Omar the Globex NDA. When Omar forwards Dan's mail to legal@acme.example. Then Dan is the requester, kept as a name and an address with no user, and Omar is copied on Clavia's reading and on every later mail in the thread; the ask is not turned away; read back: once Dan confirms, the new request's Submitted by shows Dan and dan@globex.example, and its "request created" mail is addressed to Dan with Omar in CC.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-request-channel-how-the-sender-is-matched](../part-4-requests/legal-request/match-channel-sender.md). Open question: The channel gives a handle, not an address. How is the address found? The platform can look up a Slack user's profile and a Teams channel member's email.
- **copy**: n/a, nothing is stored.
- **deleted-link**: n/a, a user deleted later leaves the request with the name and address it was given.
- **empty-input**: [legal-request.match-channel-sender.r.how-the-address-is-found](../part-4-requests/legal-request/match-channel-sender.md) · The address is asked of the channel for the sender (unknown; open: q.legal-request-channel-how-the-sender-is-matched).
- **forwarded-mail**: [legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask](../part-4-requests/legal-request/match-channel-sender.md) · A forwarded mail's requester is its original sender, with the forwarder in CC (decided; answered: q.legal-request-mail-who-is-the-requester-of-a-forward).
- **outside**: [legal-request.match-channel-sender.r.how-the-address-is-found](../part-4-requests/legal-request/match-channel-sender.md) · The address is asked of the channel for the sender (unknown; open: q.legal-request-channel-how-the-sender-is-matched).
- **outside-must-not-hold**: n/a, it sends nothing out.
- **outside-value**: [legal-request.match-channel-sender.r.how-the-address-is-found](../part-4-requests/legal-request/match-channel-sender.md) · The address is asked of the channel for the sender (unknown; open: q.legal-request-channel-how-the-sender-is-matched).
- **part-done**: n/a, it writes nothing.
- **read-cap**: n/a, it looks up one address.
- **same-time**: [q.legal-request-channel-how-the-sender-is-matched](../part-4-requests/legal-request/match-channel-sender.md). Open question: The channel gives a handle, not an address. How is the address found? The platform can look up a Slack user's profile and a Teams channel member's email.
- **server-check**: [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched](../part-4-requests/legal-request/match-channel-sender.md) · A sender whose address the channel cannot vouch for is not matched to a user (unknown; open: q.legal-request-channel-a-forged-sender).
- **spoofed-sender**: [legal-request.match-channel-sender.r.a-forged-sender-is-not-matched](../part-4-requests/legal-request/match-channel-sender.md) · A sender whose address the channel cannot vouch for is not matched to a user (unknown; open: q.legal-request-channel-a-forged-sender).
- **time**: n/a, the match is made when the ask is read.
- **who-may**: [legal-request.match-channel-sender.r.the-asker-is-matched-by-address](../part-4-requests/legal-request/match-channel-sender.md) · The sender is matched to a user by the email address the channel gives, and kept as a name and address when no user has it (decided).
- **who-receives**: [legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask](../part-4-requests/legal-request/match-channel-sender.md) · A forwarded mail's requester is its original sender, with the forwarder in CC (decided; answered: q.legal-request-mail-who-is-the-requester-of-a-forward).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-request-channel-a-forged-sender](../part-4-requests/legal-request/match-channel-sender.md) (one-way door, open): Matching is on the address the channel gives. A mail can claim any From address, and a webhook call can be made by anyone who finds its address. What is checked first? If no answer: wait.
- [q.legal-request-mail-a-forward-of-an-outsiders-mail](../part-4-requests/legal-request/match-channel-sender.md) (one-way door, answered): You answered that a forwarded mail's requester is its original sender, with the forwarder in CC. Your request also turns away a mail from outside the company. Somebody in the company forwards legal a mail a customer or supplier wrote. Who is the requester, and does Clavia write to the outside sender? If no answer: wait.
- [q.legal-request-mail-who-is-the-requester-of-a-forward](../part-4-requests/legal-request/match-channel-sender.md) (one-way door, answered): A mail to legal's shared address forwards a mail somebody else wrote. Who is the requester? If no answer: wait.
- [q.legal-request-channel-how-the-sender-is-matched](../part-4-requests/legal-request/match-channel-sender.md) (two-way door, open): The channel gives a handle, not an address. How is the address found? The platform can look up a Slack user's profile and a Teams channel member's email. If no answer: ask the channel for the handle's profile email each time an ask is read, and keep a name only when it gives none.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: dec.2026-12-03.the-slack-connection-holds-the-signing-secret
kind: decision
title: A Slack connection holds the workspace's Signing Secret, and an unsigned call to its request URLs is refused
status: agreed
---

# A Slack connection holds the workspace's Signing Secret, and an unsigned call to its request URLs is refused

## 1. Question
The request URLs a legal admin pastes into Slack are reachable addresses that hold no secret (legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret), and nothing in the book checks that a call arriving on one really came from Slack. The connection form takes a Client Secret, which is Slack's OAuth credential and cannot verify a request signature. Does the form also take the workspace's Signing Secret?

## 2. Choice

```decision
id: dec.2026-12-03.the-slack-connection-holds-the-signing-secret
question: The request URLs a legal admin pastes into Slack are reachable addresses that hold no secret, and nothing in the book checks that a call arriving on one really came from Slack. The connection form takes a Client Secret, which is Slack's OAuth credential and cannot verify a request signature. Does the form also take the workspace's Signing Secret?
options: [the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled; every call to the Interactivity URL is checked against it and an unsigned one is refused | the form keeps its four fields and engineering verifies the call some other way, which reopens legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret | the form stays as the 2026-12-02 request specifies it and the request URLs stay unverified this phase]
chosen: the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled; every call to the Interactivity URL is checked against it and an unsigned one is refused
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "the connection form gains Signing Secret, hidden with an eye, and Create stays greyed until it is filled" (answering q.legal-intake-settings-slack-the-connection-holds-the-signing-secret).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.legal-intake-settings-slack-the-connection-holds-the-signing-secret]
changes: [legal-intake-settings.connect-slack.r.the-connection-form, legal-intake-settings.connect-slack.r.an-unsigned-call-to-a-request-url-is-refused]
may_change_if: Slack changes how an interactivity payload is signed, or the platform verifies the signature itself so the app never holds the secret
```

## 3. Why
**This closes a hole, not a preference.** The Interactivity URL is
https://hooks.clavia.ai/slack/<connection id>/interactivity, and
legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret says in so many words that the
address carries nothing secret. An address that carries nothing secret and is checked by nothing is an
address anybody can call. What arrives on it is a press on one of Clavia's buttons and a submission of
the Slack request form, so a crafted call raises a legal request, or acts on one, as a person who never
touched it. Nothing in part 9 verified that call before this decision.

**The Client Secret could not have done it.** Both live in Slack under Basic Information › App
Credentials, which is why the two are easy to confuse, but the Client Secret is for the OAuth exchange.
Only the Signing Secret can verify the signature Slack puts on an interactivity or event payload. The
2026-12-02 request asked for the Client Secret alone, so the form as specified could not have refused
an unsigned call however carefully it was built.

**What it costs, plainly.** A fifth thing to paste during setup, and Create greys until it is there.
No workspace connected before today holds one, and the path for those is Re-authorize
(legal-plugin.re-authorize.r.what-each-kind-asks), so no new screen is owed. A workspace that has not
yet been through it cannot have its request URLs verified, and that gap is real until it is.

**It leaves the URL rule standing, and does not reopen it.** The secret sits on the connection, never in
the address, so legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret is untouched and
still unknown on its own engineering question (q.legal-intake-settings-slack-request-url-what-it-holds).
What the URL holds and what checks a call arriving on it are two questions; this decision answers only
the second.

**What it does not settle.** Where the secret is held once saved is
q.legal-intake-settings-how-a-channel-connection-is-made, for engineering, as for the other three
secrets. Whether the two shortcut Callback IDs are shown on the same page is
q.legal-intake-settings-slack-the-shortcut-callback-ids, a two-way door with a default, so no dev waits
on it.

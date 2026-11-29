---
id: book.answer-legal-intake-settings-let-a-channel-caller-create
kind: generated
title: What happens when someone does this: Let a channel make a request though it is not a signed-in person
status: generated
---

# What happens when: Let a channel make a request though it is not a signed-in person

Action `legal-intake-settings.let-a-channel-caller-create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/let-a-channel-caller-create.md](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Raise a request from a channel ask, and reply in the thread with its number and link; the action Lift a wrongly joined ask out into a request of its own; the action Submit the Slack or Teams request form and raise the request from it.
- **Its own rules:** 1 (1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A request raised from Slack, Teams or a mailbox is made by the one create run, `Legal Intake | Create Request`, called as the channel. Today the wrapper in front of that run lets a call through only when a person is signed in (`be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_72.json "boolean signedIn = hasId || email"`), so it would refuse every channel call. This piece lets a real channel call through and keeps the sender it names. A browser that only says it is Slack must not get through. How the run tells the two apart is a one-way question for engineering.

(from [part-9-settings/legal-intake-settings/let-a-channel-caller-create.md](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md))

## 2. Rules it follows

#### legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender · A call from a channel is let through as the channel, and keeps the sender it names, user or not
**When** this run is called as actor.channel, **the system shall** let the call through the gate as the channel and not as a signed-in person, write the source, `where` and `thread` it sends, and keep the sender it names as the submitter: their user key when one matched, and otherwise a name and an address only.
- Status: unknown; open: q.legal-request-channel-how-the-run-knows-the-channel-called.
- Example legal-intake-settings.let-a-channel-caller-create.x.a-channel-files-for-a-guest: Given the Slack channel connection raises Dan's ask; Dan (dan@partner.example) has no platform user. When the channel calls this run with source slack, where #deal-acme, its thread handles, and Dan as the submitter. Then the request is made with Submitted by Dan, dan@partner.example, and no user key; read back: the request page shows Dan as the submitter and Slack as the source.
- Example legal-intake-settings.let-a-channel-caller-create.x.a-browser-claims-to-be-slack: Given Priya is signed in to the app in a browser. When her browser calls this run with source slack and Dan as the submitter. Then the run does not take Dan as the submitter from a browser call; read back: no request names Dan as its submitter.
- Example legal-intake-settings.let-a-channel-caller-create.x.a-matched-sender-keeps-their-key: Given Omar is a platform user, omar@acme.example, and he is not signed in to the app; he mails legal's mailbox and confirms the reply, so the raising calls the create run as the channel. When the channel calls the create run with source outlook, where the mailbox, the mail's thread, and Omar's user key as the submitter. Then the call is not refused for coming from someone who is not signed in; the request is made with Submitted by Omar and his user key; read back: the request page shows Omar as the submitter and Outlook as the source.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, a refused or failed check writes nothing, and the raising says so in the thread (q.legal-request-channel-a-raise-that-fails).
- **copy**: n/a, nothing is stored by the check.
- **deleted-link**: n/a, a sender's user deleted later leaves the request with the name and address it was given.
- **empty-input**: [legal-intake-settings.let-a-channel-caller-create.x.a-channel-files-for-a-guest](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md). Given the Slack channel connection raises Dan's ask; Dan (dan@partner.example) has no platform user. When the channel calls this run with source slack, where #deal-acme, its thread handles, and Dan as the submitter. Then the request is made with Submitted by Dan, dan@partner.example, and no user key; read back: the request page shows Dan as the submitter and Slack as the source.
- **outside**: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md) · A call from a channel is let through as the channel, and keeps the sender it names, user or not (unknown; open: q.legal-request-channel-how-the-run-knows-the-channel-called).
- **outside-must-not-hold**: n/a, it sends nothing out.
- **outside-value**: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md) · A call from a channel is let through as the channel, and keeps the sender it names, user or not (unknown; open: q.legal-request-channel-how-the-run-knows-the-channel-called).
- **part-done**: n/a, it writes nothing; the create run undoes its own writes.
- **read-cap**: n/a, it checks one call.
- **same-time**: [legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · Three lost claims end the run and nothing is written (today).
- **server-check**: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md) · A call from a channel is let through as the channel, and keeps the sender it names, user or not (unknown; open: q.legal-request-channel-how-the-run-knows-the-channel-called).
- **spoofed-sender**: [legal-intake-settings.let-a-channel-caller-create.x.a-browser-claims-to-be-slack](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md). Given Priya is signed in to the app in a browser. When her browser calls this run with source slack and Dan as the submitter. Then the run does not take Dan as the submitter from a browser call; read back: no request names Dan as its submitter.
- **time**: n/a, the check is made when the call arrives.
- **who-may**: [legal-intake-settings.let-a-channel-caller-create.r.a-channel-call-keeps-its-sender](../part-9-settings/legal-intake-settings/let-a-channel-caller-create.md) · A call from a channel is let through as the channel, and keeps the sender it names, user or not (unknown; open: q.legal-request-channel-how-the-run-knows-the-channel-called).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · Three lost claims end the run and nothing is written (today).

## 10. Open questions on the way

- [q.legal-request-channel-how-the-run-knows-the-channel-called](../part-4-requests/legal-request/raise-from-channel.md) (one-way door, open): The create run's gate refuses a caller who is not signed in, and a channel is not a signed-in person. How does the run know a call really came from the channel, so a browser cannot send source slack and a made-up submitter? If no answer: wait.
- [q.legal-request-channel-a-raise-that-fails](../part-4-requests/legal-request/raise-from-channel.md) (two-way door, open): The create run fails or times out while raising a channel ask. What does the person see? If no answer: a reply in the thread that it could not be raised, and saying yes again tries again.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

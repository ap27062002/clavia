---
id: legal-request.join-channel-ask
kind: action
thing: legal-request
verb: domain
title: Join a second ask from the same person about the same thing to the first request
feature: feat.intake-channels.scope.the-same-ask-twice
who_may: [actor.channel]
started_from: []
started_by: [legal-request.raise-from-channel]
touches: [legal-activity.l.request]
writes_fields: [legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.via, legal-activity.f.at, legal-request.f.last-activity-at]
writes_history: [kind.legal-activity-ev.reply, kind.legal-activity-ev.event]
edits_kinds: []
reads: [legal-activity]
ours: no-code-yet
status: draft
old_ids: []
---

# Join a second ask from the same person about the same thing to the first request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-join-channel-ask.md](../../answers/legal-request-join-channel-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Before a channel ask is raised, the raising looks for an open
request from the same person about the same thing, which Clavia judges from the words alone; the
window lasts as long as that request is open. When it finds one,
no second request is made. The second ask is added as a line on the first request's thread instead.
This is the one place where Clavia judges something nobody confirms, so a wrong join can be undone
(legal-request.lift-out-joined-ask).

## 2. Rules

#### legal-request.join-channel-ask.r.the-same-ask-joins-the-first · A second ask from the same person about the same thing, within a short window, joins the first request
**When** a channel ask is about to be raised, and the same person raised a request about the same thing within the window, **the system shall** add the second ask as a line on that request's thread, and **shall not** make a second request.

```rule
id: legal-request.join-channel-ask.r.the-same-ask-joins-the-first
ears: event
uses: [legal-request.f.submitter, legal-activity.f.what, legal-activity.f.request-id, legal-activity.f.who]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.join-channel-ask.x.slack-then-mail]
proofs: []
sources:
  - pm:answers.md "one request: a second ask from the same person about the same thing within a short window joins the first and adds a line to its thread"
```

This does not break legal-intake-settings.legal-intake-create-request.r.one-message-is-one-request:
no message is split. Two messages become one request, and the second never reaches the create run.

#### legal-request.join-channel-ask.r.how-short-the-window-is · The window is for as long as the first request is open
**When** the raising looks for a request to join, **the system shall** look at the asker's requests that are still open, however long ago they arrived, and **shall** join none that is closed or deleted.

```rule
id: legal-request.join-channel-ask.r.how-short-the-window-is
ears: event
uses: [legal-request.f.received, legal-request.f.status]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-how-short-the-window-is]
examples: [legal-request.join-channel-ask.x.too-late-to-join]
proofs: []
sources:
  - pm:answers.md "within a short window"
  - pm:answers.md "for as long as the first request is open"
```

#### legal-request.join-channel-ask.r.what-is-the-same-person-and-thing · Clavia judges from the words alone whether two asks are the same person and the same thing
**When** the raising compares two asks, **the system shall** let Clavia judge from the words alone whether they are the same person and the same thing, whichever channel each came on.

```rule
id: legal-request.join-channel-ask.r.what-is-the-same-person-and-thing
ears: event
uses: [legal-request.f.submitter, legal-request.f.counterparty-name, legal-request.f.type]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-is-the-same-thing]
examples: [legal-request.join-channel-ask.x.slack-then-mail, legal-request.join-channel-ask.x.another-counterparty]
proofs: []
sources:
  - pm:answers.md "a second ask from the same person about the same thing"
  - pm:answers.md "Clavia judges it from the words alone"
```

#### legal-request.join-channel-ask.r.what-the-joined-line-is · The second ask is written as the asker's line, and the join as one event line
**When** a second ask joins a request, **the system shall** write the ask's words as a reply line from the asker on the request's thread, marked with the channel it came on, and the join as one event line, both in one call, so neither is left without the other.

```rule
id: legal-request.join-channel-ask.r.what-the-joined-line-is
ears: event
uses: [legal-activity.f.ev, legal-activity.f.via, legal-activity.f.what]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.a-joined-ask-is-a-reply-line-and-an-event-line
questions: [q.legal-request-channel-what-kind-a-joined-line-is]
level: edge
examples: [legal-request.join-channel-ask.x.slack-then-mail]
proofs: []
sources:
  - pm:answers.md "joins the first and adds a line to its thread"
  - pm:answers.md "the ask is a reply line from the asker, via the channel it came on; the join is one event line; both are written in one call, so neither is left without the other"
```

#### legal-request.join-channel-ask.r.the-asker-is-told-of-the-join · The second thread is told which request it joined
**When** a second ask joins a request, **the system shall** post one reply in the second thread, "Added to RQ-n" with the request's link, and **shall** keep that thread joined to the request too.

```rule
id: legal-request.join-channel-ask.r.the-asker-is-told-of-the-join
ears: event
uses: [legal-request.f.number, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.the-asker-is-told-of-a-join
questions: [q.legal-request-channel-is-the-asker-told-of-a-join]
level: edge
examples: [legal-request.join-channel-ask.x.slack-then-mail]
proofs: []
sources:
  - pm:answers.md "a reply in the thread with the request number and a link, and the thread stays joined"
  - pm:answers.md "with its link, and the second thread stays joined too"
```

#### legal-request.join-channel-ask.r.two-asks-at-once-make-one-request · Two asks from one person at the same moment may make two requests, and legal cancels the extra one
**When** two asks from the same person about the same thing are raised at the same moment, and neither finds the other to join, **the system shall** let both become requests, with nothing stopping the second, and legal cancels the extra one by hand.

```rule
id: legal-request.join-channel-ask.r.two-asks-at-once-make-one-request
ears: event
uses: [legal-request.f.submitter]
cases: [same-time]
states: []
status: decided
decision: dec.2026-12-01.two-asks-at-once-make-two-requests
questions: [q.legal-request-channel-two-asks-at-once]
level: edge
examples: [legal-request.join-channel-ask.x.two-at-once]
proofs: [proof.two-asks-at-once-may-make-two-requests]
sources:
  - pm:answers.md "one request: a second ask from the same person about the same thing within a short window joins the first"
  - pm:answers.md "Two requests, legal fixes: both may become requests, and legal cancels the extra one by hand"
```

## 3. Examples

```example
id: legal-request.join-channel-ask.x.slack-then-mail
rules: [legal-request.join-channel-ask.r.the-same-ask-joins-the-first, legal-request.join-channel-ask.r.what-is-the-same-person-and-thing, legal-request.join-channel-ask.r.what-the-joined-line-is, legal-request.join-channel-ask.r.the-asker-is-told-of-the-join]
case: same-time
states: []
given:
  - at 10:00 Priya's Slack ask "NDA with Acme" became RQ-2140, which is open
when: at 11:00 Priya mails legal@acme.example "Acme NDA, their draft attached" and confirms it
then:
  - no second request is made
  - RQ-2140's thread gets Priya's mail words as her line, via Outlook, and a line "Joined from a mail"
  - Priya gets a mail reply "Added to RQ-2140" with its link
  - read back: the Intake list shows one request for Acme, and RQ-2140's Activity shows both asks
proof: none
```

```example
id: legal-request.join-channel-ask.x.too-late-to-join
rules: [legal-request.join-channel-ask.r.how-short-the-window-is]
case: time
states: []
given:
  - Priya's ask "NDA with Acme" became RQ-2140 on 1 March, and Sam completed RQ-2140 on 8 March
when: Priya asks the same on 10 March
then:
  - a new request is raised; nothing is joined
  - read back: the Intake list shows two Acme requests
proof: none
```

```example
id: legal-request.join-channel-ask.x.another-counterparty
rules: [legal-request.join-channel-ask.r.what-is-the-same-person-and-thing]
case: empty-input
states: []
given:
  - Priya's ask "NDA with Acme" became RQ-2140 an hour ago
when: Priya asks for "an NDA with Globex"
then:
  - a new request is raised for Globex; nothing is joined
  - read back: the Intake list shows RQ-2140 for Acme and a new one for Globex
proof: none
```

```example
id: legal-request.join-channel-ask.x.two-at-once
rules: [legal-request.join-channel-ask.r.two-asks-at-once-make-one-request]
case: same-time
states: []
given:
  - Priya says yes in Slack and confirms her mail about the same Acme NDA in the same second
when: both raisings run
then:
  - each raising may find nothing to join, so two Acme requests may be made; nothing stops the second
  - read back: the Intake list may show two Acme requests, and legal cancels the extra one by hand
proof: proof.two-asks-at-once-may-make-two-requests
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.join-channel-ask~legal-activity.l.request | legal-activity.l.request | keep | the joined lines point at the first request; the request row gains only a newer last activity time | legal-request.join-channel-ask.r.the-same-ask-joins-the-first | decided | see legal-request.join-channel-ask.r.the-same-ask-joins-the-first |

## 5. People part way through
None: the request joined to keeps its status and its owner; a joined line moves nothing else on it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.join-channel-ask.k.same-time | same-time | legal-request.join-channel-ask.r.two-asks-at-once-make-one-request |
| legal-request.join-channel-ask.k.copy | copy | n/a: nothing here is copied; the second ask's words are written once, as a line |
| legal-request.join-channel-ask.k.outside | outside | legal-request.join-channel-ask.r.the-asker-is-told-of-the-join |
| legal-request.join-channel-ask.k.who-may | who-may | n/a: started only by the raising, never by a person |
| legal-request.join-channel-ask.k.time | time | legal-request.join-channel-ask.r.how-short-the-window-is |
| legal-request.join-channel-ask.k.empty-input | empty-input | legal-request.join-channel-ask.r.what-is-the-same-person-and-thing |
| legal-request.join-channel-ask.k.deleted-link | deleted-link | legal-request.join-channel-ask.r.how-short-the-window-is |
| legal-request.join-channel-ask.k.read-cap | read-cap | n/a: it reads only the open requests of one sender inside the window, which are few |
| legal-request.join-channel-ask.k.outside-value | outside-value | n/a: the reply holds the request's own number and link, read from the request |
| legal-request.join-channel-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.join-channel-ask.k.part-done | part-done | legal-request.join-channel-ask.r.what-the-joined-line-is |
| legal-request.join-channel-ask.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |

## 7. Screen text that must match
None: the joined lines show on the request page's Activity tab like any line.

## 8. Open questions

```question
id: q.legal-request-channel-how-short-the-window-is
blocks: [legal-request.join-channel-ask.r.how-short-the-window-is]
ask: A second ask joins the first only within a short window. How short, and does a closed request still take a join?
options: [48 hours from the first ask, and only while the first request is open; 7 days, while it is open; for as long as the first request is open]
recommended: 48 hours from the first ask, and only while the first request is open
default_if_no_answer: 48 hours from the first ask, and only while the first request is open
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "for as long as the first request is open". A deleted request is not open, so it takes no join
```

```question
id: q.legal-request-channel-what-is-the-same-thing
blocks: [legal-request.join-channel-ask.r.what-is-the-same-person-and-thing]
ask: How does Clavia know two asks are the same person and the same thing? One may come from Slack and one by mail, and the sender may have no user. And what if the first request was deleted?
options: [same person is the same sender address; same thing is Clavia's reading naming the same counterparty and the same kind of work; a deleted request takes no join | same person is the same channel handle, so Slack and mail never join | Clavia judges it from the words alone]
recommended: same person is the same sender address; same thing is Clavia's reading naming the same counterparty and the same kind of work; a deleted request takes no join
default_if_no_answer: same person is the same sender address; same thing is Clavia's reading naming the same counterparty and the same kind of work; a deleted request takes no join
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the third option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "Clavia judges it from the words alone". A deleted first request takes no join, since only an open request does (q.legal-request-channel-how-short-the-window-is)
```

```question
id: q.legal-request-channel-what-kind-a-joined-line-is
blocks: [legal-request.join-channel-ask.r.what-the-joined-line-is]
ask: Which kind of thread line holds a joined ask, and the join itself? A new kind would change the stored list.
options: [the ask is a reply line from the asker, via the channel it came on; the join is one event line; both are written in one call, so neither is left without the other | a new kind joined for both | the ask only, as a reply line, and no line about the join]
recommended: the ask is a reply line from the asker, via the channel it came on; the join is one event line; both are written in one call, so neither is left without the other
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the ask is a reply line from the asker, via the channel it came on; the join is one event line; both are written in one call, so neither is left without the other". Carried by dec.2026-11-21.a-joined-ask-is-a-reply-line-and-an-event-line
```

```question
id: q.legal-request-channel-is-the-asker-told-of-a-join
blocks: [legal-request.join-channel-ask.r.the-asker-is-told-of-the-join]
ask: When a second ask is joined, is the asker told in the second thread, and does that thread stay joined too? Telling them sends a message to a real person.
options: [yes: one reply "Added to RQ-n" with its link, and the second thread stays joined too; no reply, and only the first thread stays joined; a reply, but the second thread is not joined]
recommended: yes: one reply "Added to RQ-n" with its link, and the second thread stays joined too
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "with its link, and the second thread stays joined too". Carried by dec.2026-11-21.the-asker-is-told-of-a-join
```

```question
id: q.legal-request-channel-two-asks-at-once
blocks: [legal-request.join-channel-ask.r.two-asks-at-once-make-one-request]
ask: Two asks from the same person are raised at the same moment, and each finds no request to join. How is a second request stopped?
options: [the raising runs one at a time per sender address, so the second sees the first; a check after both are made joins the later one; nothing stops it, and legal joins them by hand]
recommended: the raising runs one at a time per sender address, so the second sees the first
default_if_no_answer: the raising runs one at a time per sender address, so the second sees the first
door: two-way
level: edge
who: engineering
status: answered
answer: the third option, not the recommendation, Nishtha Sharma on 2026-12-01 - pm:answers.md "Two requests, legal fixes: both may become requests, and legal cancels the extra one by hand". Carried by dec.2026-12-01.two-asks-at-once-make-two-requests
```


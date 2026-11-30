---
id: legal-request.lift-out-joined-ask
kind: action
thing: legal-request
verb: domain
title: Lift a wrongly joined ask out into a request of its own
feature: feat.intake-channels.scope.the-same-ask-twice
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.lift-out-joined-ask]
started_by: []
undoes: legal-request.join-channel-ask
touches: [legal-activity.l.request]
writes_fields: [legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at, legal-request.f.last-activity-at]
writes_history: [kind.legal-activity-ev.event]
edits_kinds: []
reads: [legal-activity]
ours: no-code-yet
status: draft
old_ids: []
---

# Lift a wrongly joined ask out into a request of its own

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-lift-out-joined-ask.md](../../answers/legal-request-lift-out-joined-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Clavia joined a second ask to a request, and it was a different
piece of work. Somebody in legal presses Lift out on the joined line, on the request page's
Activity tab. The line becomes a request of its own, made by the one create run with the second
ask's words, sender and thread. Both threads say it was joined and then split.

## 2. Rules

#### legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request · A joined line can be lifted out into a request of its own
**When** somebody lifts a joined line out, **the system shall** make a new request from it through legal-intake-settings.legal-intake-create-request, with the line's words, its sender and its thread, and **shall** write on both requests a line saying it was joined and then split.

```rule
id: legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request
ears: event
uses: [legal-activity.f.ev, legal-activity.f.what, legal-activity.f.request-id, legal-activity.f.who, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask]
proofs: []
sources:
  - pm:answers.md "the joined line can be lifted out into a request of its own, and the thread says it was joined and then split"
```

The split lines add to each thread and replace none.

#### legal-request.lift-out-joined-ask.r.who-may-lift-out · Only the request's assignee or a legal admin may lift a line out, checked on the server
**If** anybody other than the lawyer the request is assigned to, or a legal admin, asks to lift a line out, **then the system shall** refuse on the server and change nothing; the screen **shall** not offer Lift out to them.

```rule
id: legal-request.lift-out-joined-ask.r.who-may-lift-out
ears: unwanted
uses: [legal-request.f.assignee]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-21.the-assignee-or-a-legal-admin-lifts-out
questions: [q.legal-request-channel-who-may-lift-out]
examples: [legal-request.lift-out-joined-ask.x.a-requester-cannot-lift-out, legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask]
proofs: []
sources:
  - pm:answers.md "the joined line can be lifted out into a request of its own"
  - pm:answers.md "the lawyer the request is assigned to, and a legal admin"
```

#### legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request · The second thread is joined to the new request and told so
**When** a line is lifted out, **the system shall** join the second ask's channel thread to the new request, and reply in it with the new request's number and link.

```rule
id: legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request
ears: event
uses: [legal-request.f.thread, legal-request.f.number]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.the-asker-is-told-of-a-join
questions: [q.legal-request-channel-is-the-asker-told-of-a-join]
level: edge
examples: [legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask]
proofs: []
sources:
  - pm:answers.md "the thread says it was joined and then split"
  - pm:answers.md "with its link, and the second thread stays joined too"
```

#### legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once · A line already lifted out cannot be lifted out again
**When** a joined line has already been lifted out, **the system shall** offer Lift out on it no more, and a second call **shall** change nothing and say which request it became.

```rule
id: legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once
ears: event
uses: [legal-activity.f.ev]
cases: [same-time]
states: []
status: decided
decision: dec.2026-11-21.a-joined-ask-is-a-reply-line-and-an-event-line
questions: [q.legal-request-channel-what-kind-a-joined-line-is]
level: edge
remembers: the split line on the first request, which names the new request, until the request is deleted
examples: [legal-request.lift-out-joined-ask.x.two-presses]
proofs: []
sources:
  - pm:answers.md "the joined line can be lifted out into a request of its own"
  - pm:answers.md "the join is one event line"
```

#### legal-request.lift-out-joined-ask.r.what-the-new-request-gets · The new request keeps the asker as its submitter and is routed like a channel ask
**When** a line is lifted out, **the system shall** make the new request with the asker of that line as its submitter, called as actor.channel, and route it like any channel ask, not as a request somebody in legal raised.

```rule
id: legal-request.lift-out-joined-ask.r.what-the-new-request-gets
ears: event
uses: [legal-request.f.submitter, legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-a-lifted-out-request-gets]
examples: [legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask]
proofs: []
sources:
  - pm:answers.md "the joined line can be lifted out into a request of its own"
  - pm:answers.md "the asker of the line is the submitter, the call is made as actor.channel, and it is routed like any channel ask"
```

#### legal-request.lift-out-joined-ask.r.asks-first · Lift out asks first, and Cancel changes nothing
**When** somebody presses Lift out on a joined line, **the system shall** first ask "Lift this ask out into its own request?", with "This makes it its own request and tells the asker in their thread." and the buttons Cancel and Lift out; only Lift out in that dialog lifts the line out, and Cancel **shall** close it with nothing changed.

```rule
id: legal-request.lift-out-joined-ask.r.asks-first
ears: event
uses: [screen.request-page.lift-out-joined-ask]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-lift-out-confirm-first]
level: edge
examples: [legal-request.lift-out-joined-ask.x.sam-cancels-the-lift-out]
proofs: []
sources:
  - pm:answers.md "keep the confirm: Lift out first asks 'Lift this ask out into its own request?' with 'This makes it its own request and tells the asker in their thread.', and Cancel and Lift out, and Cancel changes nothing"
```

A lift-out cannot be undone and writes to the asker's channel thread, so it asks first (F-2026-11-26-763667, answered on Atlas LB-1034 on 2026-11-30).

## 3. Examples

```example
id: legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask
rules: [legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request, legal-request.lift-out-joined-ask.r.who-may-lift-out, legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request, legal-request.lift-out-joined-ask.r.what-the-new-request-gets]
case: outside
states: []
given:
  - RQ-2140 (Acme NDA) is assigned to Sam; Priya's later ask "Globex SOW" was joined to it by mistake
when: Sam presses Lift out on the joined line
then:
  - RQ-2145 is made from the Globex line, with Priya as the submitter and her second thread
  - RQ-2140 and RQ-2145 each get a line "Joined, then split"
  - Priya's second thread gets "Moved to RQ-2145" with its link
  - read back: the Intake list shows RQ-2145, and RQ-2140's Activity shows the split line
proof: none
```

```example
id: legal-request.lift-out-joined-ask.x.a-requester-cannot-lift-out
rules: [legal-request.lift-out-joined-ask.r.who-may-lift-out]
case: who-may
states: []
given:
  - Priya, a requester, opens RQ-2140 in her own view
when: her browser calls the lift-out with the joined line's id
then:
  - the server refuses and nothing changes
  - read back: RQ-2140 still holds the joined line, and no new request exists
proof: none
```

```example
id: legal-request.lift-out-joined-ask.x.two-presses
rules: [legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once]
case: same-time
states: []
given:
  - Sam and Lena both have RQ-2140 open
when: both press Lift out on the same joined line
then:
  - one new request is made; the second call says "Already moved to RQ-2145"
  - read back: the Intake list shows one new request
proof: none
```

```example
id: legal-request.lift-out-joined-ask.x.sam-cancels-the-lift-out
rules: [legal-request.lift-out-joined-ask.r.asks-first]
case: confirm-first
states: []
given:
  - RQ-2140 (Acme NDA) is assigned to Sam; Priya's later ask "Globex SOW" was joined to it by mistake
when: Sam presses Lift out on the joined line, reads the dialog, and presses Cancel
then:
  - the dialog read "Lift this ask out into its own request?" and "This makes it its own request and tells the asker in their thread.", with Cancel and Lift out
  - the dialog closes; no request is made and Priya's second thread gets nothing
  - read back: RQ-2140 still holds the joined line with Lift out on it, and the Intake list shows no new request
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.lift-out-joined-ask~legal-activity.l.request | legal-activity.l.request | keep | the joined line stays on the first request, so its history reads right; the new request gets its own opening lines from the create run | legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request | decided | see legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request |

## 5. People part way through
None: the first request keeps its status and its owner; the new request starts from the beginning.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.lift-out-joined-ask.k.same-time | same-time | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once |
| legal-request.lift-out-joined-ask.k.copy | copy | n/a: the line's words are carried to the new request once; nothing else is copied |
| legal-request.lift-out-joined-ask.k.outside | outside | legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request |
| legal-request.lift-out-joined-ask.k.who-may | who-may | legal-request.lift-out-joined-ask.r.who-may-lift-out |
| legal-request.lift-out-joined-ask.k.server-check | server-check | legal-request.lift-out-joined-ask.r.who-may-lift-out |
| legal-request.lift-out-joined-ask.k.time | time | n/a: a joined line can be lifted out at any time while the request exists |
| legal-request.lift-out-joined-ask.k.empty-input | empty-input | n/a: it takes no input; it acts on the joined line pressed |
| legal-request.lift-out-joined-ask.k.deleted-link | deleted-link | legal-request.join-channel-ask.r.what-the-joined-line-is |
| legal-request.lift-out-joined-ask.k.read-cap | read-cap | n/a: it reads one line |
| legal-request.lift-out-joined-ask.k.changed-while-open | changed-while-open | legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once |
| legal-request.lift-out-joined-ask.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control |
| legal-request.lift-out-joined-ask.k.outside-value | outside-value | n/a: the reply holds the new request's own number and link |
| legal-request.lift-out-joined-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.lift-out-joined-ask.k.part-done | part-done | legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind |
| legal-request.lift-out-joined-ask.k.call-fails | call-fails | legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind |
| legal-request.lift-out-joined-ask.k.confirm-first | confirm-first | legal-request.lift-out-joined-ask.r.asks-first |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-request.lift-out-joined-ask.t.lift-out | screen.request-page.lift-out-joined-ask | Lift out into its own request | a new request is made, both threads say it was joined and then split, and the asker is told | legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request | yes |
| legal-request.lift-out-joined-ask.t.confirm | screen.request-page.lift-out-joined-ask | Lift this ask out into its own request? This makes it its own request and tells the asker in their thread. (Cancel · Lift out) | nothing happens until Lift out is pressed in the dialog; Cancel closes it with nothing changed | legal-request.lift-out-joined-ask.r.asks-first | yes |

## 8. Open questions

```question
id: q.legal-request-channel-who-may-lift-out
blocks: [legal-request.lift-out-joined-ask.r.who-may-lift-out]
ask: Who may lift a joined line out into its own request?
options: [the lawyer the request is assigned to, and a legal admin; anybody on the Legal side (the Legal access role, at any level); anybody who can open the request, the asker too]
recommended: the lawyer the request is assigned to, and a legal admin
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the lawyer the request is assigned to, and a legal admin". Carried by dec.2026-11-21.the-assignee-or-a-legal-admin-lifts-out
```

```question
id: q.legal-request-channel-what-a-lifted-out-request-gets
blocks: [legal-request.lift-out-joined-ask.r.what-the-new-request-gets]
ask: Sam lifts a line out. The create run gives a request somebody in legal raises to that person and skips routing, and refuses filing for somebody else from a browser. Who is the new request's submitter, and is it routed?
options: [the asker of the line is the submitter, the call is made as actor.channel, and it is routed like any channel ask; Sam is the submitter and it is his at once; the asker is the submitter and it goes to Sam, with no routing]
recommended: the asker of the line is the submitter, the call is made as actor.channel, and it is routed like any channel ask
default_if_no_answer: the asker of the line is the submitter, the call is made as actor.channel, and it is routed like any channel ask
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the asker of the line is the submitter, the call is made as actor.channel, and it is routed like any channel ask"
```


```question
id: q.legal-request-lift-out-confirm-first
blocks: [legal-request.lift-out-joined-ask.k.confirm-first]
ask: Should Lift out ask 'Lift this ask out into its own request?' before it runs? A lift-out cannot be undone and writes to the asker's channel thread. Asked on Atlas LB-1034 by Vinay Khatri on 2026-11-26 (finding F-2026-11-26-763667).
options: [keep the confirm: Lift out first asks 'Lift this ask out into its own request?' with 'This makes it its own request and tells the asker in their thread.', and Cancel and Lift out, and Cancel changes nothing; drop it: one press lifts the line out at once]
recommended: keep the confirm: Lift out first asks 'Lift this ask out into its own request?' with 'This makes it its own request and tells the asker in their thread.', and Cancel and Lift out, and Cancel changes nothing
default_if_no_answer: keep the confirm: Lift out first asks 'Lift this ask out into its own request?' with 'This makes it its own request and tells the asker in their thread.', and Cancel and Lift out, and Cancel changes nothing
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Apoorva Ankit on 2026-11-30 (Atlas LB-1034 reply "1") - pm:answers.md "keep the confirm". Carried by legal-request.lift-out-joined-ask.r.asks-first
```

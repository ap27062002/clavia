---
id: legal-activity.take-channel-reply
kind: action
thing: legal-activity
verb: domain
title: Bring the asker's answer in a joined thread back into the request
feature: feat.intake-channels.scope.what-goes-back
who_may: [actor.channel]
started_from: [actor.channel]
started_by: []
touches: [legal-activity.l.request]
writes_fields: [legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.via, legal-activity.f.at, legal-request.f.last-activity-at]
writes_history: [kind.legal-activity-ev.reply]
edits_kinds: []
reads: [legal-request]
ours: no-code-yet
status: draft
old_ids: []
---

# Bring the asker's answer in a joined thread back into the request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-take-channel-reply.md](../../answers/legal-activity-take-channel-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A request raised from a channel stays joined to its thread.
When the person who asked writes in that thread, or replies to the mail, their words come into the
request as a reply line, marked with the channel. Legal reads it on the request page like any
other line.

## 2. Rules

#### legal-activity.take-channel-reply.r.the-askers-answer-comes-in · What the asker says back in the joined thread comes into the request
**When** the person who asked writes in a thread joined to a request, **the system shall** write their words on the request's thread as a reply line from them, marked with the channel it came on.

```rule
id: legal-activity.take-channel-reply.r.the-askers-answer-comes-in
ears: event
uses: [legal-activity.f.ev, legal-activity.f.via, legal-activity.f.what, legal-activity.f.request-id, legal-activity.f.who, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
```

The line is a reply from the asker, so it adds a line and replaces none.

#### legal-activity.take-channel-reply.r.only-the-askers-lines-come-in · Lines from other people in the thread do not come in
**When** somebody other than the person who asked writes in a joined thread, **the system shall** not bring their words into the request.

```rule
id: legal-activity.take-channel-reply.r.only-the-askers-lines-come-in
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-who-else-writes-in-the-thread]
examples: [legal-activity.take-channel-reply.x.omar-writes-in-the-thread, legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
```

#### legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line · A file the asker posts in the thread comes in with the line
**When** the asker's line in a joined thread holds a file, **the system shall** keep the file on the line, as a file sent on the requester view is kept.

```rule
id: legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line
ears: event
uses: [legal-activity.f.attachments]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-file-in-the-thread]
level: edge
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
```

#### legal-activity.take-channel-reply.r.a-line-comes-in-once · The same message delivered twice comes in once
**When** the channel delivers the asker's message again, **the system shall** write nothing the second time.

```rule
id: legal-activity.take-channel-reply.r.a-line-comes-in-once
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds]
level: edge
remembers: the channel's message id, kept where q.legal-request-channel-what-the-thread-link-holds says, until the request is deleted
examples: [legal-activity.take-channel-reply.x.delivered-twice]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
```

#### legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing · A thread whose request is gone brings nothing in
**When** the asker writes in a thread whose request was deleted, **the system shall** write nothing and reply once that the request is gone and they may ask again.

```rule
id: legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing
ears: event
uses: [legal-request.f.thread]
cases: [deleted-link]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-thread-whose-request-is-gone]
level: edge
examples: [legal-activity.take-channel-reply.x.the-request-was-deleted]
proofs: []
sources:
  - pm:answers.md "the thread stays joined"
```

## 3. Examples

```example
id: legal-activity.take-channel-reply.x.priya-sends-their-draft
rules: [legal-activity.take-channel-reply.r.the-askers-answer-comes-in, legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line, legal-activity.take-channel-reply.r.only-the-askers-lines-come-in]
case: outside
states: []
given:
  - RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft
when: Priya posts in the thread "here it is" with acme-nda.docx
then:
  - RQ-2140's thread gets a reply line from Priya, via Slack, "here it is", with acme-nda.docx
  - read back: Sam sees the line and the file on RQ-2140's Activity tab
proof: none
```

```example
id: legal-activity.take-channel-reply.x.omar-writes-in-the-thread
rules: [legal-activity.take-channel-reply.r.only-the-askers-lines-come-in]
case: who-may
states: []
given:
  - RQ-2140 is joined to Priya's thread in #deal-acme
when: Omar writes "I think they will push back" in the thread
then:
  - nothing is written on RQ-2140
  - read back: RQ-2140's Activity tab holds no line from Omar
proof: none
```

```example
id: legal-activity.take-channel-reply.x.delivered-twice
rules: [legal-activity.take-channel-reply.r.a-line-comes-in-once]
case: same-time
states: []
given:
  - Priya's "here it is" came into RQ-2140
when: Slack delivers the same message again
then:
  - nothing more is written
  - read back: RQ-2140's Activity tab holds one "here it is"
proof: none
```

```example
id: legal-activity.take-channel-reply.x.the-request-was-deleted
rules: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing]
case: deleted-link
states: []
given:
  - RQ-2140 was raised from Priya's thread and later deleted
when: Priya writes "any news?" in the thread
then:
  - nothing is written; Clavia replies once "That request is gone. Tag me to ask again."
  - read back: no request holds Priya's line
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.take-channel-reply~legal-activity.l.request | legal-activity.l.request | keep | the new line points at the joined request; the request gains only a newer last activity time | legal-activity.take-channel-reply.r.the-askers-answer-comes-in | decided | see legal-activity.take-channel-reply.r.the-askers-answer-comes-in |

## 5. People part way through
None: a line moves nothing on the request but its last activity time.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.take-channel-reply.k.same-time | same-time | legal-activity.take-channel-reply.r.a-line-comes-in-once |
| legal-activity.take-channel-reply.k.copy | copy | n/a: a line is never copied |
| legal-activity.take-channel-reply.k.outside | outside | legal-activity.take-channel-reply.r.the-askers-answer-comes-in |
| legal-activity.take-channel-reply.k.who-may | who-may | legal-activity.take-channel-reply.r.only-the-askers-lines-come-in |
| legal-activity.take-channel-reply.k.server-check | server-check | n/a: started only by the channel connection; nobody calls it from a browser |
| legal-activity.take-channel-reply.k.time | time | n/a: the thread stays joined for as long as the request exists |
| legal-activity.take-channel-reply.k.empty-input | empty-input | q.legal-request-channel-a-file-in-the-thread |
| legal-activity.take-channel-reply.k.deleted-link | deleted-link | legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing |
| legal-activity.take-channel-reply.k.read-cap | read-cap | n/a: it reads the one request whose thread map names this thread |
| legal-activity.take-channel-reply.k.outside-value | outside-value | n/a: the words and the file are the asker's own, read from the channel |
| legal-activity.take-channel-reply.k.outside-must-not-hold | outside-must-not-hold | q.legal-request-channel-what-a-reply-must-not-hold |
| legal-activity.take-channel-reply.k.part-done | part-done | q.legal-request-channel-a-file-in-the-thread |
| legal-activity.take-channel-reply.k.call-fails | call-fails | q.legal-request-channel-a-second-delivery |

## 7. Screen text that must match
None: the line shows on the request page's Activity tab like any reply line.

## 8. Open questions

```question
id: q.legal-request-channel-who-else-writes-in-the-thread
blocks: [legal-activity.take-channel-reply.r.only-the-askers-lines-come-in]
ask: A joined thread is in a channel, and other people write in it too. Whose lines come into the request?
options: [only the person who asked; everyone who writes in the thread, each named; the asker and anyone on the deal team]
recommended: only the person who asked
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-channel-a-file-in-the-thread
blocks: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line]
ask: The asker posts a file in the joined thread, with or without words. What comes in, and what if the file cannot be fetched?
options: [the file comes in on the line; a file alone comes in as a line with no words; a file that cannot be fetched leaves the line with its words and a note that the file did not come | files never come in, only words | a file comes in as a new document on the request]
recommended: the file comes in on the line; a file alone comes in as a line with no words; a file that cannot be fetched leaves the line with its words and a note that the file did not come
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-channel-a-thread-whose-request-is-gone
blocks: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing]
ask: The asker writes in a thread whose request was deleted. What happens?
options: [nothing is written, and Clavia replies once that the request is gone and they may ask again; nothing, with no reply; the line is read as a fresh ask]
recommended: nothing is written, and Clavia replies once that the request is gone and they may ask again
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

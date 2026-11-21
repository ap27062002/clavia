---
id: legal-request.answer-update-ask
kind: action
thing: legal-request
verb: read
title: Answer an ask for an update in the joined thread with who has the request and its status
feature: feat.intake-channels.scope.an-ask-for-an-update
who_may: [actor.channel]
started_from: []
started_by: [legal-request.notice-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-request.answer-update-ask.r.only-the-asker-is-answered -> legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
---

# Answer an ask for an update in the joined thread with who has the request and its status

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-answer-update-ask.md](../../answers/legal-request-answer-update-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). In the thread joined to their request, the person who asked
wants to know how it stands. Clavia replies in the thread with who has the request and its status.
Nothing is added to the request: the ask is not brought in as a reply line
(legal-activity.take-channel-reply). Section 7 of the 2026-11-21 request asks for this.

## 2. Rules

#### legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status · An ask for an update is answered with who has the request and its status
**When** the person who asked asks for an update in a thread joined to their request, **the system shall** reply in that thread with who has the request and its status.

```rule
id: legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status
ears: event
uses: [legal-request.f.assignee-name, legal-request.f.status, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-update-ask.x.priya-asks-for-news]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status. Nothing is added to the request."
  - proto:slack-v2/slack.html "· With"
```

How it looks: one plain line, the request's number, who has it and its status, split by dots:
RQ-2140 · With Sam · Negotiation. With no lawyer on it, the middle reads Unassigned
(legal-request.answer-update-ask.r.who-has-it-when-nobody-does), her word, and not the prototype's.

#### legal-request.answer-update-ask.r.adds-nothing · An ask for an update adds nothing to the request
**When** the person who asked asks for an update in a joined thread, **the system shall** write nothing on the request, and **shall not** bring the ask in as a reply line.

```rule
id: legal-request.answer-update-ask.r.adds-nothing
ears: event
uses: [legal-activity.f.ev]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-update-ask.x.priya-asks-for-news]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status. Nothing is added to the request."
```

#### legal-request.answer-update-ask.r.reads-only-the-joined-request · It reads only the request joined to that thread
**When** an ask for an update is answered, **the system shall** read only the one request whose thread map names that thread, and **shall** say nothing of any other request.

```rule
id: legal-request.answer-update-ask.r.reads-only-the-joined-request
ears: event
uses: [legal-request.f.thread]
cases: [scope]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-update-ask.x.priya-asks-for-news]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
```

#### legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update · An ask for an update is told from an answer for legal by Clavia's reading
**When** the person who asked writes in a joined thread, **the system shall** let Clavia's reading decide whether the line is an ask for an update, which it answers, or an answer for legal, which it passes on to legal-activity.take-channel-reply.

```rule
id: legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update
ears: event
uses: [legal-request.f.thread]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-counts-as-an-ask-for-an-update]
level: edge
examples: [legal-request.answer-update-ask.x.an-answer-and-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
  - pm:answers.md "Clavia's reading decides"
```

#### legal-request.answer-update-ask.r.who-has-it-when-nobody-does · "Who has it" is the lawyer's name or Unassigned, and the status is as legal's list names it
**When** Clavia answers an ask for an update, **the system shall** say who has the request as the lawyer's name, or Unassigned when no lawyer has it, and give its status as legal's list names it.

```rule
id: legal-request.answer-update-ask.r.who-has-it-when-nobody-does
ears: event
uses: [legal-request.f.assignee, legal-request.f.delegated-to, legal-request.f.status]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-who-has-it-when-nobody-does]
examples: [legal-request.answer-update-ask.x.nobody-has-it-yet]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
  - pm:answers.md "the lawyer's name or Unassigned, and the status as legal's list names it"
```

#### legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered · Only the person who asked and the deal team are answered with the status
**When** somebody other than the person who asked asks for an update in a joined thread, **the system shall** answer with the request's status only when they are on the request's deal team; somebody off it is offered to the deal team as legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it says, and is not answered unless they are added.

```rule
id: legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-21.another-writer-is-offered-to-the-deal-team
questions: [q.legal-request-channel-who-else-writes-in-the-thread]
level: edge
examples: [legal-request.answer-update-ask.x.ken-asks-for-news, legal-request.answer-update-ask.x.priya-asks-for-news]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
  - pm:answers.md "show a pop up to add them to the deal team; if they are not added, their words do not count"
```

## 3. Examples

```example
id: legal-request.answer-update-ask.x.priya-asks-for-news
rules: [legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status, legal-request.answer-update-ask.r.adds-nothing, legal-request.answer-update-ask.r.reads-only-the-joined-request, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133
when: Priya writes "any update?" in the thread
then:
  - Clavia replies "RQ-2140 · With Sam · Negotiation"
  - nothing is said of RQ-2133
  - read back: RQ-2140's Activity tab holds no new line
proof: none
```

```example
id: legal-request.answer-update-ask.x.an-answer-and-a-question
rules: [legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update]
case: empty-input
states: []
given:
  - Sam asked Priya for Acme's draft on RQ-2140
when: Priya writes "attached - and where are we on this?" with the Word file of Acme's draft
then:
  - the line is passed on to legal-activity.take-channel-reply, so Sam sees it with the file
  - read back: RQ-2140's Activity tab holds Priya's line
proof: none
```

```example
id: legal-request.answer-update-ask.x.nobody-has-it-yet
rules: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does]
case: empty-input
states: []
given:
  - RQ-2160 has no assignee and is New
when: Priya asks "any news?" in her direct message with Clavia
then:
  - Clavia replies "RQ-2160 · Unassigned · New"
  - read back: RQ-2160's Activity tab holds no new line
proof: none
```

```example
id: legal-request.answer-update-ask.x.ken-asks-for-news
rules: [legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
case: who-may
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Ken, who did not ask and is not on RQ-2140's deal team, writes "status?" in the thread, and nobody adds him to it
then:
  - Clavia does not reply with RQ-2140's status
  - read back: the thread holds no status reply after Ken's line
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: answering reads the request and moves nothing on it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.answer-update-ask.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.answer-update-ask.k.copy | copy | n/a: nothing is written, so nothing can be copied |
| legal-request.answer-update-ask.k.outside | outside | legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status |
| legal-request.answer-update-ask.k.who-may | who-may | legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered |
| legal-request.answer-update-ask.k.server-check | server-check | n/a: started only inside the channel connection; nobody calls it from a browser |
| legal-request.answer-update-ask.k.time | time | n/a: it answers with the request as it stands when asked |
| legal-request.answer-update-ask.k.empty-input | empty-input | legal-request.answer-update-ask.r.who-has-it-when-nobody-does |
| legal-request.answer-update-ask.k.deleted-link | deleted-link | legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing |
| legal-request.answer-update-ask.k.scope | scope | legal-request.answer-update-ask.r.reads-only-the-joined-request |
| legal-request.answer-update-ask.k.read-cap | read-cap | n/a: it reads the one request the thread map names, never a list |
| legal-request.answer-update-ask.k.outside-value | outside-value | legal-request.answer-update-ask.r.who-has-it-when-nobody-does |
| legal-request.answer-update-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |

## 7. Screen text that must match
None: the answer is drawn in Slack, not in the app.

## 8. Open questions

```question
id: q.legal-request-channel-what-counts-as-an-ask-for-an-update
blocks: [legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update]
ask: The person who asked writes in their joined thread. How is an ask for an update told from an answer for legal, which comes into the request?
options: [Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply; any line with a question mark is an ask for an update; the person presses a Status action, so nothing is read]
recommended: Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply
default_if_no_answer: Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "Clavia's reading decides"
```

```question
id: q.legal-request-channel-who-has-it-when-nobody-does
blocks: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does]
ask: Clavia answers an ask for an update with who has the request and its status. What does it say when nobody in legal has it, or Clavia has it, and in which words is the status given?
options: [nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses | the lawyer's name or Unassigned, and the status as legal's list names it | the status only, and never a person's name]
recommended: nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses
default_if_no_answer: nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "the lawyer's name or Unassigned, and the status as legal's list names it". A request Clavia is working on with no lawyer on it is Unassigned
```

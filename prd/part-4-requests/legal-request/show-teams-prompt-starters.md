---
id: legal-request.show-teams-prompt-starters
kind: action
thing: legal-request
verb: domain
title: Show Clavia's three prompt starters when a person opens a 1:1 chat with Clavia in Teams
feature: feat.intake-channels.scope.teams-1-1-chat
who_may: [actor.channel]
started_from: [actor.channel]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Show Clavia's three prompt starters when a person opens a 1:1 chat with Clavia in Teams

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-show-teams-prompt-starters.md](../../answers/legal-request-show-teams-prompt-starters.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A 1:1 chat with Clavia is one of the two ways into Clavia in
Teams beside a mention (legal-request.notice-channel-ask.r.teams-has-its-ways-in). When a person
opens that chat, Teams shows Clavia's three prompt starters, Ask a legal question, Get a contract
reviewed and Check on my requests, and Clavia sends no welcome message. Picking a starter fills in a
first message the person can still change before sending; nothing reaches Clavia until they send
it, and then it is an ordinary message in the 1:1 chat. The starters are drawn by Teams, so the app
has no screen control for them. This page writes nothing.

## 2. Rules

#### legal-request.show-teams-prompt-starters.r.starters-instead-of-a-welcome · A 1:1 chat with Clavia opens on three prompt starters and no welcome message
**When** a person opens a 1:1 chat with Clavia in Teams, **the system shall** have Teams show Clavia's three prompt starters, Ask a legal question, Get a contract reviewed and Check on my requests, and **shall not** send a welcome message.

```rule
id: legal-request.show-teams-prompt-starters.r.starters-instead-of-a-welcome
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.show-teams-prompt-starters.x.priya-opens-the-chat]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Teams shows Clavia's prompt starters instead of a welcome message"
  - pm:request-2026-11-25-teams-intake.md "Ask a legal question"
  - pm:request-2026-11-25-teams-intake.md "Get a contract reviewed"
  - pm:request-2026-11-25-teams-intake.md "Check on my requests"
  - proto:teams-v1/teams.html "prompt starters: Teams shows these instead of a welcome message in a 1:1 chat with an app"
```

How it looks: above the chat's message box Teams lists the starters under Prompts from Clavia, each
as its title in bold with the words it fills in below it
(proto:teams-v1/teams.html "Prompts from Clavia"). The prototype also lists a fourth starter for
notification settings; it is later work and not taken (feat.intake-channels.scope.teams-not-in-this-version).

#### legal-request.show-teams-prompt-starters.r.a-starter-fills-a-first-message · Picking a starter fills in a first message, which goes only when the person sends it
**When** the person picks a prompt starter, **the system shall** have Teams fill in a first message in the chat's message box, which the person may change, and **shall** take it as an ask when they send it, as any message in the 1:1 chat (legal-request.notice-channel-ask).

```rule
id: legal-request.show-teams-prompt-starters.r.a-starter-fills-a-first-message
ears: event
uses: [legal-request.f.source]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.show-teams-prompt-starters.x.priya-opens-the-chat, legal-request.show-teams-prompt-starters.x.priya-clears-the-words]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Each one fills in a first message the person can send:"
```

#### legal-request.show-teams-prompt-starters.r.what-each-starter-fills-in · The words each starter fills in
**When** the person picks a starter, **the system shall** fill in a short example ask for that starter, which the person edits before sending, as the prototype shows.

```rule
id: legal-request.show-teams-prompt-starters.r.what-each-starter-fills-in
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-teams-what-each-starter-fills-in]
level: edge
examples: [legal-request.show-teams-prompt-starters.x.priya-opens-the-chat]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Each one fills in a first message the person can send:"
  - pm:answers.md "a short example ask the person edits before sending, as the prototype shows"
  - proto:teams-v1/teams.html "Can you review the Halcyon renewal? About $90k a year, need it by Friday"
```

How it looks: each starter's example ask is shown in small type under its title, and the same words
fill the message box when it is picked. In the prototype, Get a contract reviewed fills in an ask to
review a named renewal (proto:teams-v1/teams.html "Can you review the Halcyon renewal? About $90k a year, need it by Friday")
and Ask a legal question an ask about a named NDA (proto:teams-v1/teams.html "Can we share pricing under the Acme NDA?").
The names in them are sample words, not a rule.

#### legal-request.show-teams-prompt-starters.r.check-on-my-requests · Check on my requests lists the person's requests, as any ask for them does
**When** the person sends the words of Check on my requests in the 1:1 chat without naming a request, **the system shall** list their requests as legal-request.answer-update-ask.r.lists-a-persons-requests and the rules beside it say, all or only the open ones as their words say; and **when** they name one request, **shall** answer that one as an ask for an update does.

```rule
id: legal-request.show-teams-prompt-starters.r.check-on-my-requests
ears: event
uses: [legal-request.f.submitter, legal-request.f.thread]
cases: [outside, scope]
states: []
status: decided
decision: dec.2026-12-02.a-long-list-says-how-many-and-which-ten
questions: [q.legal-request-teams-check-on-my-requests]
examples: [legal-request.show-teams-prompt-starters.x.priya-checks-on-her-requests]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Check on my requests"
  - pm:request-2026-11-25-teams-intake.md "Clavia replies with who has the request and its status. Nothing is added to the request."
  - pm:request-2026-12-02-my-requests-count.md "we want to show the rquests when someone asks"
```

Until 2026-12-02 Clavia asked which request was meant and listed none
(pm:answers.md "it asks which request they mean, by number or title, and answers that one as an ask for an update does");
Nishtha Sharma replaced that the day after she settled the list of a person's requests
(dec.2026-12-02.a-long-list-says-how-many-and-which-ten).

## 3. Examples

```example
id: legal-request.show-teams-prompt-starters.x.priya-opens-the-chat
rules: [legal-request.show-teams-prompt-starters.r.starters-instead-of-a-welcome, legal-request.show-teams-prompt-starters.r.a-starter-fills-a-first-message, legal-request.show-teams-prompt-starters.r.what-each-starter-fills-in]
case: outside
states: []
given:
  - Teams is connected (legal-intake-settings.connect-teams), and Priya has never chatted with Clavia
when: Priya opens a 1:1 chat with Clavia and picks Get a contract reviewed
then:
  - no welcome message from Clavia is in the chat; the three starters were shown above the message box
  - the message box holds the starter's words, and nothing is sent yet
  - read back: after Priya sends it, Clavia's reading of the ask comes back in the chat (legal-request.read-channel-ask)
proof: none
```

```example
id: legal-request.show-teams-prompt-starters.x.priya-clears-the-words
rules: [legal-request.show-teams-prompt-starters.r.a-starter-fills-a-first-message]
case: empty-input
states: []
given:
  - Priya picked Ask a legal question, and its words are in the message box
when: she deletes the words and closes the chat without sending
then:
  - nothing reaches Clavia and nothing is raised
  - read back: the Intake list shows no new request, and the chat holds no message
proof: none
```

```example
id: legal-request.show-teams-prompt-starters.x.priya-checks-on-her-requests
rules: [legal-request.show-teams-prompt-starters.r.check-on-my-requests]
case: scope
states: []
given:
  - Priya raised RQ-2301 and RQ-2302 from Teams; Omar raised RQ-2303
when: Priya picks Check on my requests and sends its words without naming a request
then:
  - Clavia replies in the chat with a box titled Your requests listing RQ-2301 and RQ-2302, soonest due first, each with its status, who has it, its due date and a View button
  - had she written "how is RQ-2302 going?", Clavia would answer with who has RQ-2302 and its status, as an ask for an update does
  - nothing about RQ-2303 is said to Priya
  - read back: RQ-2301 and RQ-2302's Activity hold no new line
proof: none
```

## 4. Ripple
None: showing the starters changes no link.

## 5. People part way through
None: nobody is part way through anything when a chat opens.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.show-teams-prompt-starters.k.same-time | same-time | legal-request.show-teams-prompt-starters.r.a-starter-fills-a-first-message |
| legal-request.show-teams-prompt-starters.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.show-teams-prompt-starters.k.outside | outside | legal-request.show-teams-prompt-starters.r.starters-instead-of-a-welcome |
| legal-request.show-teams-prompt-starters.k.who-may | who-may | n/a: Teams shows the starters to anybody who opens a chat with Clavia; who may send an ask is legal-request.match-channel-sender |
| legal-request.show-teams-prompt-starters.k.time | time | n/a: the starters are the same at every hour and on every opening of the chat |
| legal-request.show-teams-prompt-starters.k.empty-input | empty-input | legal-request.show-teams-prompt-starters.x.priya-clears-the-words |
| legal-request.show-teams-prompt-starters.k.deleted-link | deleted-link | legal-intake-settings.connect-teams.r.listens-only-where-connected |
| legal-request.show-teams-prompt-starters.k.read-cap | read-cap | n/a: it reads nothing; the three starters are fixed in Clavia's Teams app |
| legal-request.show-teams-prompt-starters.k.scope | scope | legal-request.show-teams-prompt-starters.r.check-on-my-requests |
| legal-request.show-teams-prompt-starters.k.outside-value | outside-value | legal-request.show-teams-prompt-starters.r.what-each-starter-fills-in |
| legal-request.show-teams-prompt-starters.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |

## 7. Screen text that must match
None: the starters are drawn by Teams, not by the app. Their titles are her words, in the rules
above; their look follows the Teams prototype (prototype/teams-v1/README.md) wherever her words do
not say otherwise.

## 8. Open questions

```question
id: q.legal-request-teams-what-each-starter-fills-in
blocks: [legal-request.show-teams-prompt-starters.r.what-each-starter-fills-in]
ask: Each prompt starter fills in a first message the person can send. What words does each one fill in?
options: [a short example ask the person edits before sending, as the prototype shows (for Get a contract reviewed, an ask to review a named renewal); the starter's own title only, such as "Get a contract reviewed"; nothing, so the person types it all]
recommended: a short example ask the person edits before sending, as the prototype shows (for Get a contract reviewed, an ask to review a named renewal)
default_if_no_answer: a short example ask the person edits before sending, as the prototype shows (for Get a contract reviewed, an ask to review a named renewal)
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-25 - pm:answers.md "a short example ask the person edits before sending, as the prototype shows"
```

```question
id: q.legal-request-teams-check-on-my-requests
blocks: [legal-request.show-teams-prompt-starters.r.check-on-my-requests]
ask: The prompt starter Check on my requests sends an ask for an update with no request named. Listing every request the person has (the prototype's "where's my NDA?") is later work. What does Clavia answer?
options: [it asks which request they mean, by number or title, and answers that one as an ask for an update does; it answers for the last request raised from this 1:1 chat; it points them to their requests in Clavia with the view-in-Clavia message]
recommended: it asks which request they mean, by number or title, and answers that one as an ask for an update does
default_if_no_answer: it asks which request they mean, by number or title, and answers that one as an ask for an update does
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-25 - pm:answers.md "it asks which request they mean, by number or title, and answers that one as an ask for an update does"
```

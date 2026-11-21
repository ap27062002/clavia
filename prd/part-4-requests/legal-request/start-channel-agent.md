---
id: legal-request.start-channel-agent
kind: action
thing: legal-request
verb: domain
title: Start the channel agent, with its tools and its instructions
feature: feat.intake-channels.scope.a-tag-is-read-before-anything-is-raised
who_may: [actor.channel]
started_from: []
started_by: [legal-request.notice-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook, obj-lb-playbook-clause, legal-template, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [legal-request.read-channel-ask.r.which-agent-reads -> legal-request.start-channel-agent.r.which-agent-reads, legal-request.read-channel-ask.x.one-run-per-ask -> legal-request.start-channel-agent.x.one-run-per-ask]
---

# Start the channel agent, with its tools and its instructions

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-start-channel-agent.md](../../answers/legal-request-start-channel-agent.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Each message that came through a doorway starts one run of the channel agent. This page says which agent it is, which tools it may use, and what its instructions hold. The reading (legal-request.read-channel-ask) and the answer (legal-request.answer-channel-ask) are what the run does.

## 2. Rules

#### legal-request.start-channel-agent.r.which-agent-reads · The reading is done by the Clavia agent, with its tools named
**The system shall** do the reading, the answer and the replies with one agent, deployed to each connected channel, whose instructions hold the rules of this page and of legal-request.answer-channel-ask.

```rule
id: legal-request.start-channel-agent.r.which-agent-reads
ears: ubiquitous
uses: [legal-request.f.type]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-which-agent-reads-and-answers]
examples: [legal-request.start-channel-agent.x.one-run-per-ask]
proofs: []
sources:
  - pm:answers.md "Clavia asks which it is before doing either"
```

#### legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread · The agent may search the company's papers, reply in the thread and start the raising, and nothing else
**When** a run of the channel agent starts, **the system shall** give it only these tools: search the published playbooks, the standard clauses and the signed repository; reply in the thread it was started from; and start legal-request.raise-from-channel.

```rule
id: legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread
ears: event
uses: [legal-request.f.where]
cases: [outside-must-not-hold]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-which-agent-reads-and-answers]
examples: [legal-request.start-channel-agent.x.one-run-per-ask]
proofs: []
sources:
  - pm:answers.md "the company's own written positions and the signed repository: the playbooks and the standard clauses, and the executed contracts"
```

## 3. Examples

```example
id: legal-request.start-channel-agent.x.one-run-per-ask
rules: [legal-request.start-channel-agent.r.which-agent-reads, legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread]
case: outside
states: []
given:
  - Slack is connected
when: Priya tags the app with "@Clavia we need an NDA with Acme"
then:
  - one run of the channel agent starts, with the tools to search the playbooks, the standard clauses and the signed repository, to call the raising, and to reply in the thread
  - read back: the run's trace lists those tools and no other
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when the agent starts.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.start-channel-agent.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.start-channel-agent.k.copy | copy | n/a: nothing is stored |
| legal-request.start-channel-agent.k.outside | outside | legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread |
| legal-request.start-channel-agent.k.who-may | who-may | n/a: started only by the doorway test, never by a person |
| legal-request.start-channel-agent.k.time | time | q.legal-request-channel-where-the-waiting-is-remembered |
| legal-request.start-channel-agent.k.empty-input | empty-input | legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs |
| legal-request.start-channel-agent.k.deleted-link | deleted-link | legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source |
| legal-request.start-channel-agent.k.read-cap | read-cap | q.legal-request-channel-how-much-the-answer-reads |
| legal-request.start-channel-agent.k.outside-value | outside-value | legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread |
| legal-request.start-channel-agent.k.outside-must-not-hold | outside-must-not-hold | legal-request.start-channel-agent.r.its-tools-are-the-papers-and-the-thread |
| legal-request.start-channel-agent.k.part-done | part-done | n/a: it writes nothing in the app |
| legal-request.start-channel-agent.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-channel-which-agent-reads-and-answers
blocks: [legal-request.start-channel-agent.r.which-agent-reads]
ask: Which agent reads and answers in the channels, and with which tools? The app already has the Clavia agent. The platform can deploy an agent to Slack, to Teams through a bot, and to an Outlook or Gmail mailbox, and the deployed agent replies to every message it gets.
options: [the Clavia agent, deployed to each channel, given tools to search the playbooks, the standard clauses and the signed repository and to call the request run, and instructions holding the rules of the reading and the answer; a new agent of its own for channel asks, with the same tools; the platform's own deployment as it is, with its reply to every message]
recommended: the Clavia agent, deployed to each channel, given tools to search the playbooks, the standard clauses and the signed repository and to call the request run, and instructions holding the rules of the reading and the answer
default_if_no_answer: the Clavia agent, deployed to each channel, given tools to search the playbooks, the standard clauses and the signed repository and to call the request run, and instructions holding the rules of the reading and the answer
door: two-way
level: main
who: engineering
status: open
answer: none
```


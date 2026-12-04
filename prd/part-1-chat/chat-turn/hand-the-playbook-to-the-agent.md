---
id: chat-turn.hand-the-playbook-to-the-agent
kind: action
thing: chat-turn
verb: domain
title: Hand the agent the chosen playbook's positions and fallbacks
feature: feat.chat-flows.scope.foundation-playbook
who_may: [actor.clavia]
started_from: []
started_by: [chat-turn.show-tracked-changes-on-a-document, chat-thread.summarise-a-contract, chat-thread.pull-an-issues-list, chat-thread.write-a-memo-on-a-document]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook, obj-lb-playbook-clause]
ours: no-code-yet
status: draft
old_ids: [chat-turn.mark-up-a-document.r.the-agent-is-handed-the-playbook -> chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook]
---

# Hand the agent the chosen playbook's positions and fallbacks

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-hand-the-playbook-to-the-agent.md](../../answers/chat-turn-hand-the-playbook-to-the-agent.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). When a job works on a document against a playbook, Clavia is given
the positions of that playbook, each with its fallback, and the playbook's version. Then each change card
shows the playbook's own words, not what the agent remembers of them. A marked-up document starts it, whichever job
made it. The summary, memo and issues list jobs start it too, because each checks a
document against a playbook. The summary's rule chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract
hands the contract; the playbook part of every hand-over is built here, once.

Which playbook the summary, memo and issues list jobs use is q.chat-thread-which-playbook-a-summary-memo-or-list-uses.

## 2. Rules

#### chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook · The agent is handed the chosen playbook's positions and fallbacks, so each card shows them
**When** a job marks up a document against a playbook, **the system shall** hand the Clavia agent each position of the playbook the person chose, with its fallback and the playbook's version, and only a playbook the person may see (obj-lb-playbook.c.may-see), so each change card shows that position and fallback.

```rule
id: chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook
ears: event
uses: [obj-lb-playbook.c.may-see]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-mark-up-a-document-which-playbook-version, q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words]
examples: [chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract, chat-turn.hand-the-playbook-to-the-agent.x.the-card-shows-the-playbooks-words]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.1 On Send with a contract and a playbook, show steps: read file, split into clauses, check N playbook positions, draft M tracked changes."
  - pm:request-2026-11-18-chat-prd.md "(position, fallback with"
```

**The agent can read playbooks today** (be:docs/agents/clavia-agent.md "read_playbooks"). This rule
says the card's position and fallback come from that playbook, and not from what the agent remembers
of it. The playbook's version is named under the title by
chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source.

#### chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook · A summary, a memo and an issues list are handed their playbook in the same way
**When** a summary, a memo or an issues list is asked for, **the system shall** hand the Clavia agent the positions of the playbook the document is set against, each with its fallback and the playbook's version, in the same way as a marked-up document, and only a playbook the person may see (obj-lb-playbook.c.may-see).

```rule
id: chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook
ears: event
uses: [obj-lb-playbook.c.may-see]
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook
questions: []
examples: [chat-turn.hand-the-playbook-to-the-agent.x.a-summary-is-handed-its-playbook]
proofs: []
sources:
  - pm:answers.md "the latest published version, named in the output"
  - pm:request-2026-11-18-chat-prd.md "R-7.1 Produce a summary document: header block (agreement, parties, status, prepared by), overview, key terms, dates, obligations, points that differ from the current playbook."
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

**Which playbook waits on the PM**, in q.chat-thread-which-playbook-a-summary-memo-or-list-uses.

## 3. Examples

```example
id: chat-turn.hand-the-playbook-to-the-agent.x.the-card-shows-the-playbooks-words
rules: [chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook]
case: who-may
states: []
given:
  - the NDA playbook, version 3, whose position on the term is "two years", with the fallback "three years"
  - Ana may see the NDA playbook
when: Ana sends an NDA with that playbook and asks for a redline
then:
  - the agent is handed the playbook's positions, each with its fallback, and its version 3
  - the card for the term change shows "two years" and the fallback "three years"
  - read back: the redline's note under its title names the NDA playbook, version 3
proof: none
```

```example
id: chat-turn.hand-the-playbook-to-the-agent.x.a-summary-is-handed-its-playbook
rules: [chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook]
case: who-may
states: []
given:
  - Ana's NDA playbook, version 3, whose position on the term is "two years"
when: Ana sends an NDA with a three-year term and that playbook, and asks for a summary
then:
  - the agent is handed the playbook's positions and its version 3
  - the summary's last part says the term differs from the playbook's two years
  - read back: the summary names the NDA playbook, version 3
proof: none
```

## 4. Ripple
None: this action changes no link. It reads the playbook and writes nothing.

## 5. People part way through
None: the hand-over is one step of a reply that is already running (chat-turn.s.running), whose reach row is
chat-thread.reach.running-turn.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.hand-the-playbook-to-the-agent.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.hand-the-playbook-to-the-agent.k.copy | copy | n/a: nothing is stored, so nothing is copied |
| chat-turn.hand-the-playbook-to-the-agent.k.outside | outside | n/a: the playbook goes to the app's own agent and to nothing outside the app |
| chat-turn.hand-the-playbook-to-the-agent.k.who-may | who-may | chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook |
| chat-turn.hand-the-playbook-to-the-agent.k.time | time | q.chat-turn-mark-up-a-document-which-playbook-version |
| chat-turn.hand-the-playbook-to-the-agent.k.empty-input | empty-input | chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about |
| chat-turn.hand-the-playbook-to-the-agent.k.deleted-link | deleted-link | q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words |
| chat-turn.hand-the-playbook-to-the-agent.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.hand-the-playbook-to-the-agent.k.read-cap | read-cap | n/a: it hands every position of one playbook, and no position is left out |

## 7. Screen text that must match
None: the hand-over draws nothing. What a card shows is on chat-turn.show-tracked-changes-on-a-document.

## 8. Open questions

```question
id: q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list
blocks: [chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook]
ask: A summary, a memo or an issues list is set against a playbook. The PRD says "the current playbook" (R-7.1). Is it the playbook's latest published version, or the version a redline in the same conversation was built on? (Left open by the book review, finding r3.02.)
options: [the latest published version, named in the output | the version the conversation's redline was built on, when there is one; else the latest published version]
recommended: the latest published version, named in the output
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "the latest published version, named in the output": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook
```

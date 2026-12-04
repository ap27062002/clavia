---
id: chat-turn.switch-on-the-deck-tool
kind: action
thing: chat-turn
verb: domain
title: Switch on the agent's deck tool, and tell it how a job's deck is laid out
feature: feat.chat-flows.scope.foundation-deck-tool
who_may: [actor.clavia]
started_from: []
started_by: [chat-turn.build-a-deck]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-turn.build-a-deck.r.the-agent-may-build-a-deck -> chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck]
---

# Switch on the agent's deck tool, and tell it how a job's deck is laid out

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-switch-on-the-deck-tool.md](../../answers/chat-turn-switch-on-the-deck-tool.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). The deck tool is set up on the Clavia agent when the agent is built and
saved, not by a person in the app. It switches on Slides Studio, the platform's deck tool, and adds to the
agent's instructions what a job's deck holds. Every deck that chat-turn.build-a-deck builds uses it, so
that action starts it: a deck cannot be built until this is done.

The platform offers its deck tool only to an agent that has a PowerPoint template set. Setting that
template is its own action, chat-turn.upload-the-deck-template. What the deck holds, slide by slide, stays
on chat-turn.build-a-deck.

## 2. Rules

#### chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck · The agent has the deck tool switched on, so it can build a deck
**The system shall** turn on Slides Studio, the platform's deck tool, on the Clavia agent and tell it how a pack's deck is laid out, so the pack's deck can be made.

```rule
id: chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-19.chat-outputs-are-platform-artifacts
questions: []
examples: [chat-turn.build-a-deck.x.a-pack-gets-its-deck, chat-turn.switch-on-the-deck-tool.x.the-deck-tool-is-on]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
```

**Slides Studio is off today.** chat-turn.conflict.the-agent-has-one-of-the-four-output-tools
quotes the agent's saved setup, which has no deck tool.


## 3. Examples

```example
id: chat-turn.switch-on-the-deck-tool.x.the-deck-tool-is-on
rules: [chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck]
case: outside
states: []
given:
  - the Clavia agent is saved with Slides Studio switched on and a PowerPoint template set
when: a lawyer asks for the deal review pack on a redline with nine changes
then:
  - the agent calls Slides Studio once, and the reply has a deck card
  - read back: the agent's saved setup lists Slides Studio among its tools, and the run's trace shows the call
proof: none
```

## 4. Ripple
None: this action changes no link. It changes the agent's own setup on the platform, which is no thing of
this book.

## 5. People part way through
None: nobody is part way through anything when the agent's setup is saved. A reply already running
keeps the setup it started with.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.switch-on-the-deck-tool.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.switch-on-the-deck-tool.k.copy | copy | n/a: nothing of this app is stored, so nothing is copied |
| chat-turn.switch-on-the-deck-tool.k.outside | outside | chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck |
| chat-turn.switch-on-the-deck-tool.k.who-may | who-may | n/a: started only by chat-turn.build-a-deck through the agent's saved setup, never by a person in the app |
| chat-turn.switch-on-the-deck-tool.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.switch-on-the-deck-tool.k.empty-input | empty-input | n/a: with no template set the platform does not offer the tool at all, which chat-turn.upload-the-deck-template answers |
| chat-turn.switch-on-the-deck-tool.k.outside-value | outside-value | n/a: the agent's setup names the platform's own tool, and no value of an outside system is sent |
| chat-turn.switch-on-the-deck-tool.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |
| chat-turn.switch-on-the-deck-tool.k.deleted-link | deleted-link | n/a: it reads no record of this app |

## 7. Screen text that must match
None: this setup draws nothing in the app.

## 8. Open questions
None: what the deck holds is chat-turn.build-a-deck's, and which template is q.chat-turn-build-a-deck-which-template, on chat-turn.upload-the-deck-template.

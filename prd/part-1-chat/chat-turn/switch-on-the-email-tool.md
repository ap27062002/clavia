---
id: chat-turn.switch-on-the-email-tool
kind: action
thing: chat-turn
verb: domain
title: Switch on the agent's email tool, and tell it what each job's email says
feature: feat.chat-flows.scope.foundation-email-tool
who_may: [actor.clavia]
started_from: []
started_by: [chat-turn.draft-an-email]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-turn.draft-an-email.r.the-agent-may-draft-an-email -> chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email]
---

# Switch on the agent's email tool, and tell it what each job's email says

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-switch-on-the-email-tool.md](../../answers/chat-turn-switch-on-the-email-tool.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A developer does this once, on the Clavia agent's saved setup, and no
person in the app sees it. It switches on Compose Email, the platform's email tool, and adds to
the agent's instructions what a pack's email must say and what a summary's email carries. Every draft
that chat-turn.draft-an-email makes uses it, so that action starts it.

The draft is only a draft. Clavia never sends it (chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends).
The platform's draft sends only through a connected mailbox. Connecting a mailbox is not written here: see
Intake part 2's connect-* actions (connect-outlook-mailbox and connect-gmail-mailbox, on branch
`book/intake-channels-actions`), linked after both branches merge. Whether a job's email is really sent is
q.chat-thread-a-job-email-is-really-sent.

## 2. Rules

#### chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email · The agent has the email tool switched on, so it can draft an email
**The system shall** enable Compose Email, the platform's email tool, for the Clavia agent, with what a pack's email must say and what a summary's email carries, so each can be drafted.

```rule
id: chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-19.chat-outputs-are-platform-artifacts
questions: []
examples: [chat-turn.draft-an-email.x.a-pack-gets-its-email, chat-turn.draft-an-email.x.a-summary-is-emailed, chat-turn.switch-on-the-email-tool.x.the-email-tool-is-on]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:request-2026-11-18-chat-prd.md "R-7.4 Follow-up: email the summary to a named person."
```

**Compose Email is not on the agent today**, as chat-turn.conflict.the-agent-has-one-of-the-four-output-tools
shows from its saved setup.

## 3. Examples

```example
id: chat-turn.switch-on-the-email-tool.x.the-email-tool-is-on
rules: [chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email]
case: outside
states: []
given:
  - the Clavia agent is saved with Compose Email switched on
when: a lawyer asks for the deal review pack on a redline with nine changes
then:
  - the agent calls the email tool once, and the reply has an email card
  - nothing is sent: the draft waits beside the chat
  - read back: the agent's saved setup lists Compose Email among its tools, and the run's trace shows one call and no send
proof: none
```

## 4. Ripple
None: this action changes no link. It changes the agent's own setup on the platform, which is no thing of this book.

## 5. People part way through
None: nobody is part way through anything when the agent's setup is saved. A reply already running keeps the setup it started with.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.switch-on-the-email-tool.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.switch-on-the-email-tool.k.copy | copy | n/a: nothing of this app is stored, so nothing is copied |
| chat-turn.switch-on-the-email-tool.k.outside | outside | chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email |
| chat-turn.switch-on-the-email-tool.k.who-may | who-may | n/a: started only through the agent's saved setup, by the output action that uses it, never by a person in the app |
| chat-turn.switch-on-the-email-tool.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.switch-on-the-email-tool.k.empty-input | empty-input | q.chat-thread-build-a-deal-review-pack-nothing-to-build-from |
| chat-turn.switch-on-the-email-tool.k.deleted-link | deleted-link | n/a: it reads no record of this app; it is setup of the agent |
| chat-turn.switch-on-the-email-tool.k.outside-value | outside-value | n/a: the agent's setup names the platform's own tool, and no value of an outside system is sent |
| chat-turn.switch-on-the-email-tool.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: this setup draws nothing in the app.

## 8. Open questions
None: whether a job's email is really sent is q.chat-thread-a-job-email-is-really-sent, and what it must not hold is q.chat-thread-what-a-job-sends-out-must-not-hold, both on chat-thread.

---
id: chat-turn.press-a-suggestion
kind: action
thing: chat-turn
verb: domain
title: Press a follow-up under a reply, which sends it as your own message about its own output
feature: feat.chat-ask.scope.follow-ups
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.bot-turn.follow-up]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-turn.r.a-suggestion-carries-the-thing-it-is-about -> chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about, chat-turn.x.a-memo-suggestion-after-the-redline-was-opened -> chat-turn.press-a-suggestion.x.a-memo-suggestion-after-the-redline-was-opened]
---

# Press a follow-up under a reply, which sends it as your own message about its own output

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-press-a-suggestion.md](../../answers/chat-turn-press-a-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

A reply ends with two to six follow-ups. A press sends one as the person's own message, and it acts on the output it belongs to, whatever the panel shows. A starter pill on the home screen is not this: it stages and runs nothing (chat-thread.r.a-starter-pill-stages-and-never-runs).

## 2. Rules

#### chat-turn.press-a-suggestion.r.a-follow-up-is-sent-as-the-persons-own-message · A follow-up, once pressed, is sent as the person's own message
**When** a person presses a follow-up in a reply's Suggestions list, **the system shall** send its words as the person's own message, as if they had typed them.

```rule
id: chat-turn.press-a-suggestion.r.a-follow-up-is-sent-as-the-persons-own-message
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.press-a-suggestion.x.a-follow-up-is-sent]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "list of 2 to 6 follow-ups. Clicking one sends it as a user message."
```

#### chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about · A follow-up acts on the artifact it belongs to, not on whatever the panel happens to be showing
**When** a person presses a suggestion, **the system shall** send it as their own message and act on the artifact that suggestion belongs to, whatever the panel is showing at the time, so a memo's "Make it shorter" shortens the memo and never the redline that was opened after it.

```rule
id: chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about
ears: event
uses: [chat-turn.f.artifact]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-a-typed-instruction-acts-on-which-output]
examples: [chat-turn.press-a-suggestion.x.a-memo-suggestion-after-the-redline-was-opened]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "Suggestions should carry their target document."
```

**This one is a defect she found, written as the rule it should be.** Running the prototype she saw
it three times: in flow 13 a memo's "Make it shorter" answered with redline Change 1 once the
redline card had been opened; in flow 14 "Add owner and due date columns" did the same; and after
"Turn this redline into a template", "What does the playbook say about non-solicit?" answered about
the template's one placeholder. The developers' side of it is a finding of a later wave; this is
what the product should do.

## 3. Examples

```example
id: chat-turn.press-a-suggestion.x.a-follow-up-is-sent
rules: [chat-turn.press-a-suggestion.r.a-follow-up-is-sent-as-the-persons-own-message]
case: outside
states: []
given:
  - a redline reply that ends with the follow-up Build the deal review pack
when: the lawyer presses it
then:
  - the words Build the deal review pack appear as her own message
  - a new reply starts on them
  - read back: the conversation shows her message and the new reply, in that order
proof: none
```

```example
id: chat-turn.press-a-suggestion.x.a-memo-suggestion-after-the-redline-was-opened
rules: [chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about]
case: bad-input
states: []
given:
  - a memo was written from an NDA, and the reply offers "Make it shorter" under the memo's card
  - the lawyer then presses the redline card, so the panel is showing the redline and not the memo
when: the lawyer presses "Make it shorter"
then:
  - the memo is shortened, because the suggestion belongs to the memo
  - the redline is untouched, and the panel switches to the memo so the lawyer sees what changed
  - read back: the memo's card reopens a shorter memo, and the redline's change list is the same length it was
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.press-a-suggestion.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.press-a-suggestion.k.copy | copy | n/a: a follow-up makes no record of its own |
| chat-turn.press-a-suggestion.k.outside | outside | n/a: it sends a message inside the app |
| chat-turn.press-a-suggestion.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.press-a-suggestion.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.press-a-suggestion.k.empty-input | empty-input | q.chat-turn-every-reply-offers-follow-ups |
| chat-turn.press-a-suggestion.k.deleted-link | deleted-link | q.chat-turn-a-typed-instruction-acts-on-which-output |
| chat-turn.press-a-suggestion.k.server-check | server-check | q.chat-thread-a-job-checks-who-may-on-the-server |
| chat-turn.press-a-suggestion.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the chat-turn page.

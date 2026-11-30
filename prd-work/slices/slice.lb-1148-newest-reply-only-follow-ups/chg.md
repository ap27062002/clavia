---
id: chg.2026-11-29.lb-1148-newest-reply-only-follow-ups
kind: change
title: Only the newest reply shows follow-ups, and they go when the next message is sent (LB-1148)
slice: slice.lb-1148-newest-reply-only-follow-ups
status: open
---

# Only the newest reply shows follow-ups, and they go when the next message is sent (LB-1148)

## 1. Why
Atlas LB-1148 asked the PM whether an older reply should lose its follow-ups when a new reply starts.
The automated QA run of 2026-11-28 (case
qa.flow.chat-ask.same-time-target-follow-up-while-a-reply-runs) saw exactly that in the chat a person
reaches: one Suggestions list before the new send, under the latest reply only, and none a second
after it. The book's rule `chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs` said the
opposite — a press under an older reply is taken and starts a second reply — and had been `unknown`
since 2026-11-20, waiting on q.chat-ask-no-screen-reaches-the-chat-store-flows. Engineering decided it
on 2026-11-29 (Harshal Kotti): only the newest reply shows follow-ups, as today, and they go when the
next message is sent, no code change. The rule now says those words, its example and the rows
that point at it follow, and the decision closes that question's link for this rule alone.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs | changed | part-1-chat/chat-thread/ask.md | the rule now says only the newest reply shows follow-ups and they go when the next message is sent, so no press under an older reply starts a second reply; it is decided by dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs, its questions list is emptied, and its sources gain the lines that draw and clear the set; why: rule-differs:chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs.lb-1148, t.01, t.02, d.01 |
| chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs | changed | part-1-chat/chat-thread/ask.md | the example now shows an earlier reply with no Suggestions list and one reply running, in place of a press that started a second reply; why: t.02, d.01 |
| chat-thread.ask.k.same-time | changed | part-1-chat/chat-thread/ask.md | the same-time case row keeps naming this rule, whose words now answer it; why: t.02, d.01 |
| chat-thread.ask.k.changed-while-open | changed | part-1-chat/chat-thread/ask.md | the changed-while-open case row keeps naming this rule, whose words now answer it; why: t.02, d.01 |
| chat-thread.ask.k.input-while-busy | changed | part-1-chat/chat-thread/ask.md | the input-while-busy case row keeps naming this rule, whose words now answer it; why: t.02, d.01 |
| chat-thread.ask.t.still-answering | changed | part-1-chat/chat-thread/ask.md | its what-really-happens cell no longer says a suggestion under an older reply is taken at that same moment: only the newest reply shows follow-ups and they go when the next message is sent; why: t.01, t.02, d.01 |
| chat-thread.ask~chat-turn.s.running | changed | part-1-chat/chat-thread/ask.md | the part-way row no longer says two replies then run together: no press under an older reply starts a second run; why: t.02, d.01 |
| chat-turn.press-a-suggestion.k.same-time | changed | part-1-chat/chat-turn/press-a-suggestion.md | its same-time answer moves from the box's refusal rule to this rule, which now says what a press under an older reply does; why: t.02, d.01 |
| feat.chat-ask.scope.two-at-once | changed | part-1-chat/feature-chat-ask.md | it was in, saying two replies can be running at once because every suggestion button goes straight to the ask around it; it is now out, since the decided rule closes that way round, so nothing under an older reply can start a second reply; why: t.02, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1148-newest-reply-only-follow-ups
why: the book said a press under an older reply is taken and starts a second reply, while the chat a person reaches loses the older reply's follow-ups when the next message is sent; engineering decided on LB-1148 that only the newest reply shows follow-ups and they go when the next message is sent, and the rule now says so
bug: bug.a-press-under-an-older-reply-was-said-to-start-a-second-reply
decisions: [dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs]
added: []
changed: [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs, chat-thread.ask.k.same-time, chat-thread.ask.k.changed-while-open, chat-thread.ask.k.input-while-busy, chat-thread.ask.t.still-answering, chat-thread.ask~chat-turn.s.running, chat-turn.press-a-suggestion.k.same-time, feat.chat-ask.scope.two-at-once]
removed: []
```

### part-1-chat/chat-thread/ask.md, 2. Rules

#### chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs · Only the newest reply shows follow-ups, and they go when the next message is sent
**While** a reply in the open conversation is still running, **when** somebody looks at an earlier reply, **then the system shall** show no follow-ups under it, since only the newest reply shows its own set and that set goes when the next message is sent, so no press under an older reply can start a second reply.

### part-1-chat/chat-thread/ask.md, 3. Examples

```example
id: chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs
rules: [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs]
case: same-time
states: [chat-turn.s.running]
given:
  - Ana's conversation has an earlier reply that once offered two suggestions
  - she has just sent a new message, and its reply is running
when: Ana looks at the earlier reply
then:
  - it shows no Suggestions list, so there is nothing under it to press
  - the newest reply is the only one with a set of its own, and that set goes when the next message is sent
  - one reply is running, and no second one can be started from an older reply
  - read back: the conversation opened again from History shows the same turns, with no follow-ups under the earlier reply
proof: none
```

### part-1-chat/chat-thread/ask.md, 5. People part way through

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.ask~chat-turn.s.running | chat-turn.s.running | block | in a template's chat, somebody who types while the reply is still running keeps their words in the box, with send off until the reply ends. In a chat of the store a typed message is refused and they are told to wait (chat-thread.ask.r.one-typed-message-at-a-time), and only the newest reply shows follow-ups, so no press under an older reply starts a second run (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs) | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box | decided | see chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |

### part-1-chat/chat-thread/ask.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| chat-thread.ask.k.same-time | same-time | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs |
| chat-thread.ask.k.changed-while-open | changed-while-open | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs |
| chat-thread.ask.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs |

### part-1-chat/chat-thread/ask.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.ask.t.still-answering | screen.composer.send | Clavia is still answering — send that once it lands. | shown by the box while a reply runs (chat-thread.ask.r.one-typed-message-at-a-time), in the chat screen's own box and in the box docked under a chat. True of the box, and true of the conversation too: only the newest reply shows follow-ups, and they go when the next message is sent, so nothing under an older reply can be pressed at that same moment (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs). A template's chat shows no message at all: send is off (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box). | chat-thread.ask.r.one-typed-message-at-a-time | yes |

### part-1-chat/chat-turn/press-a-suggestion.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| chat-turn.press-a-suggestion.k.same-time | same-time | chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs |

### part-1-chat/feature-chat-ask.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-ask.scope.two-at-once | out | that two replies can be running at once | out since 2026-11-29: engineering decided on Atlas LB-1148 that only the newest reply shows follow-ups and they go when the next message is sent, so no press under an older reply can start a second reply, and now nothing starts one while another runs. The guard that refuses a second typed message is in the composer alone, which is why this row was written the other way; the decided rule closes the way round it (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs) | fe:clavia/chat/ThreadScreen.tsx "toast('Clavia is still answering — send that once it lands.')" · fe:clavia/chat/ThreadScreen.tsx "{m.suggest?.length && !suggestUsed ? (" |

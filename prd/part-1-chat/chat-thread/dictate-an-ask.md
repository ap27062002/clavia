---
id: chat-thread.dictate-an-ask
kind: action
thing: chat-thread
verb: domain
title: Dictate an ask into the box with the mic before Send
feature: feat.chat-composer.scope.dictation
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.composer.dictate]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
---

# Dictate an ask into the box with the mic before Send

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-dictate-an-ask.md](../../answers/chat-thread-dictate-an-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Pressing Dictate, the mic just before Send, and speaking: the browser's own speech service hears it, and the words land in the box at the caret. The person keeps them with Done (✓) or drops them with Cancel (✕). Nothing is sent until they press Send.

Why it is here: see dec.2026-12-01.dictate-comes-back-and-works. Dictation was out of scope until then, because the PM's PRD gave the toggle and none of what dictation does with speech (pm:request-2026-11-28-chat-composer-and-prompts.md "Dictation is a toggle with an active (green) state. The tooltip switches between Dictate and Stop."). Harshal Kotti, for the PM team, brought it back working, with the audio going to the browser's speech provider. The build copies the enterprise chat's dictation, which replaces the PRD's one Stop toggle with a Cancel and a Done.

## 2. Rules

#### chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear · Dictate sits just before Send in every box Clavia's agent answers in, and only where the browser has a speech service
**Where** the box is one Clavia's agent answers in, first turn and docked, and the browser has a speech service, **the system shall** draw Dictate, a mic with the tooltip Dictate and no label, just before Send. **Where** the browser has no speech service, **the system shall not** draw the mic, and the bar keeps its order without it. **While** Improve Prompt runs, **the system shall** grey the mic, because the rewrite replaces the box and words heard meanwhile would be lost. **The system shall not** draw the mic in a box Clavia's agent does not answer in.

```rule
id: chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear
ears: complex
uses: [screen.composer.dictate]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-12-01.dictate-comes-back-and-works
questions: [q.chat-composer-dictate-comes-back]
examples: [chat-thread.dictate-an-ask.x.grace-dictates-a-question-and-keeps-it]
proofs: []
sources:
  - pm:answers.md "Dictate comes back on the bar, the mic just before Send, and works"
  - pm:answers.md "Make mic working"
  - proto:chat-input-v1/chat-input.html "sendBtn.insertAdjacentHTML('beforebegin'"
  - fe:clavia/chat/Composer.tsx "cp && DICTATION && dictation.supported"
  - fe:clavia/chat/Composer.tsx "Improve Prompt's answer replaces the box; words heard meanwhile would be lost"
```

**No mic is better than a dead one.** A browser with no speech service could only show a mic that refuses every press, so it shows none. Where the mic is drawn the bar still keeps its order and Send never moves (chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves).

#### chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept · While it listens the box says Listening..., heard words land at the caret, and Done keeps them while Cancel drops them; nothing is sent
**When** the person presses Dictate, **the system shall** start the browser's speech recognition in English, **shall** make the box's empty line read Listening..., **and shall** put the words it hears into the box at the caret, as they are heard, after what was there; the person may go on typing while it listens. **While** it listens, **the system shall** put Cancel (✕) and Done (✓) where the mic was, **and shall** keep Send off. **When** the person presses Done, or Enter in the box, **the system shall** stop listening **and shall** keep the heard words as typed words, sending nothing. **When** the person presses Cancel, or Escape in the box, **the system shall** stop listening **and shall** take out the words heard since the last key they typed. **When** the person leaves the tab, **the system shall** stop listening and keep what was heard, as Done does. **When** the browser ends a long or quiet session while the person is still dictating, **the system shall** start listening again without a word. **If** the speech service fails after it began, **then the system shall** stop listening, keep what was heard, and play a short sound. The audio **shall** go only to the browser's speech provider; **the system shall not** receive, keep or send the audio, and only the words in the box reach Clavia, when the person presses Send.

```rule
id: chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept
ears: complex
uses: [screen.composer.dictate, screen.composer.dictate-cancel, screen.composer.dictate-accept, screen.composer.box]
cases: [outside, call-fails, empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-01.dictate-comes-back-and-works
questions: [q.chat-composer-dictate-comes-back]
examples: [chat-thread.dictate-an-ask.x.grace-dictates-a-question-and-keeps-it, chat-thread.dictate-an-ask.x.grace-cancels-what-she-said]
proofs: []
sources:
  - pm:answers.md "what the person says is written into the box through the browser's own speech service, so the audio goes to the browser's speech provider"
  - fe:clavia/chat/Composer.tsx "placeholder={dictation.listening ? 'Listening...' : (hinted?.hint ?? placeholder)}"
  - fe:clavia/chat/Composer.tsx "the last keystroke, ✓ or Enter keeps them and sends nothing (data/dictationTake.ts)"
  - fe:clavia/chat/Composer.tsx "leaving the tab keeps what was said, as Done does"
  - fe:clavia/chat/useDictation.ts "r.lang = 'en-US'"
  - fe:clavia/chat/useDictation.ts "the browser ends long or quiet sessions; while the person still records, start again"
```

**The words are the person's until Send.** Dictation writes into the box and nowhere else, so what it heard can be read, fixed or dropped before anything leaves. Send stays off while it listens, so a half-heard sentence is never sent by a stray Enter: Enter means Done there. Improve Prompt while listening shakes and says to finish dictating first (chat-thread.improve-an-ask.k.while-the-box-is-busy, dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish), and Tag, a typed @ and a pick wait (dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy).

#### chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why · A recording that cannot start says why in a popover by the mic
**If** a recording cannot start, **then the system shall** stop, keep the box as it was, **and shall** show a popover by the mic with a title and a line saying what to do: Microphone access is blocked, when the browser refuses the microphone; No microphone found, when there is none; Your microphone isn't available, when another app or a setting holds it; Dictation is having trouble connecting, when the speech service cannot be reached. **When** the person presses Dictate again or closes the popover, **the system shall** take the popover away.

```rule
id: chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why
ears: unwanted
uses: [screen.composer.dictate]
cases: [call-fails]
states: []
level: edge
status: decided
decision: dec.2026-12-01.dictate-comes-back-and-works
questions: [q.chat-composer-dictate-comes-back]
examples: [chat-thread.dictate-an-ask.x.a-blocked-microphone-says-so]
proofs: []
sources:
  - pm:answers.md "Make mic working"
  - fe:clavia/chat/useDictation.ts "title: 'Microphone access is blocked',"
  - fe:clavia/chat/useDictation.ts "'no-microphone': { title: 'No microphone found', description: 'Connect a microphone, then try again.' },"
  - fe:clavia/chat/useDictation.ts "Your microphone isn't available"
  - fe:clavia/chat/useDictation.ts "title: 'Dictation is having trouble connecting',"
```

**Working means saying why when it cannot.** A mic that does nothing when pressed is the dead control the book avoids everywhere else; the four reasons are the enterprise chat's, which the build copies.

## 3. Examples

```example
id: chat-thread.dictate-an-ask.x.grace-dictates-a-question-and-keeps-it
rules: [chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear, chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept]
case: none
states: []
given:
  - Grace (actor.lawyer) is in New Chat in a browser with a speech service and a microphone she has allowed
  - the box holds "Review the Acme NDA" with the caret at its end
when: she presses Dictate, says "and list every clause on termination", presses Done, then presses Send
then:
  - the mic sits just before Send, with the tooltip Dictate
  - while she speaks the box's empty line would read Listening..., the mic has given way to Cancel and Done, and Send is off
  - the box reads "Review the Acme NDA and list every clause on termination", the heard words after her own
  - after Done the mic is back, the words stay as typed words and nothing was sent; Send then sends them as one message
  - no audio is kept anywhere in Clavia; only her words went with the message
proof: none
```

```example
id: chat-thread.dictate-an-ask.x.grace-cancels-what-she-said
rules: [chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept]
case: empty-input
states: []
given:
  - Grace has an empty box in New Chat, in a browser with a speech service
when: she presses Dictate, says "draft a reply to Acme", presses Escape, then presses Dictate again and says nothing before pressing Done
then:
  - Escape stops the listening and takes the heard words out, so the box is empty again and nothing was sent
  - the second recording heard nothing, so Done leaves the box empty and Send stays off
proof: none
```

```example
id: chat-thread.dictate-an-ask.x.a-blocked-microphone-says-so
rules: [chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why]
case: call-fails
states: []
given:
  - Ana (actor.lawyer) has refused this site the microphone in her browser; her box holds "Check the MSA"
when: she presses Dictate
then:
  - a popover by the mic reads Microphone access is blocked, with a line telling her to allow the microphone in the browser's site settings
  - the box still reads "Check the MSA", the mic is still drawn, and nothing is listening
proof: none
```

## 4. Ripple
None: this action holds no link and writes no record. It writes words into the person's own box, and the audio goes only to the browser's speech provider.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.dictate-an-ask~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Dictation writes into the box below it and reaches no turn, so the reply goes on drawing while the person dictates the next ask | n/a: nothing this action does reaches a turn | decided | pm:answers.md "what the person says is written into the box through the browser's own speech service" |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.dictate-an-ask.k.who-may | who-may | chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear |
| chat-thread.dictate-an-ask.k.server-check | server-check | n/a: no one is refused; dictation runs in the person's own browser and calls no server of Clavia's, and the words are checked by the agent as any message is, once sent |
| chat-thread.dictate-an-ask.k.outside | outside | chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept |
| chat-thread.dictate-an-ask.k.outside-value | outside-value | n/a: nothing goes back to the speech provider but the audio, and what comes back is plain words; no status word or code from it is stored or compared |
| chat-thread.dictate-an-ask.k.call-fails | call-fails | chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why |
| chat-thread.dictate-an-ask.k.empty-input | empty-input | chat-thread.dictate-an-ask.x.grace-cancels-what-she-said |
| chat-thread.dictate-an-ask.k.deleted-link | deleted-link | n/a: dictation reads no stored thing; it hears the microphone and writes into the box |
| chat-thread.dictate-an-ask.k.same-time | same-time | chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept |
| chat-thread.dictate-an-ask.k.input-while-busy | input-while-busy | chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept |
| chat-thread.dictate-an-ask.k.copy | copy | n/a: dictating makes no record, so there is nothing to copy |
| chat-thread.dictate-an-ask.k.time | time | n/a: no deadline; a session the browser ends on its own starts again while the person dictates (chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept) |
| chat-thread.dictate-an-ask.k.read-cap | read-cap | n/a: nothing is read from a store |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.dictate-an-ask.t.listening | screen.composer.box | Listening... | right: the browser's speech service is hearing the microphone, and heard words land at the caret | chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept | yes |

## 8. Open questions
None open. Its question, q.chat-composer-dictate-comes-back, is on [feature-chat-composer.md](../feature-chat-composer.md), answered.

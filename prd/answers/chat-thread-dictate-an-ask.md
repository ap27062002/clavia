---
id: book.answer-chat-thread-dictate-an-ask
kind: generated
title: What happens when someone does this: Dictate an ask into the box with the mic before Send
status: generated
---

# What happens when: Dictate an ask into the box with the mic before Send

Action `chat-thread.dictate-an-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/dictate-an-ask.md](../part-1-chat/chat-thread/dictate-an-ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Dictate (the tooltip; the control is a mic with no label); while it listens it gives way to screen.composer.dictate-cancel and screen.composer.dictate-accept, and the box's empty line reads Listening... A recording that cannot start shows a popover by it: Microphone access is blocked, No microphone found, Your microphone isn't available or Dictation is having trouble connecting (chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why). Not drawn in a browser with no speech service. From 2026-11-30 until 2026-12-01 it was drawn on no bar (pm:answers.md "off for now"); the PRD's green Stop toggle was never built" on The ask box (just before Send, in every box Clavia's agent answers in, first turn and docked; greyed while Improve Prompt runs).
- **Where the code starts it:** `screen.composer.dictate`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Pressing Dictate, the mic just before Send, and speaking: the browser's own speech service hears it, and the words land in the box at the caret. The person keeps them with Done (✓) or drops them with Cancel (✕). Nothing is sent until they press Send.

Why it is here: see dec.2026-12-01.dictate-comes-back-and-works. Dictation was out of scope until then, because the PM's PRD gave the toggle and none of what dictation does with speech (pm:request-2026-11-28-chat-composer-and-prompts.md "Dictation is a toggle with an active (green) state. The tooltip switches between Dictate and Stop."). Harshal Kotti, for the PM team, brought it back working, with the audio going to the browser's speech provider. The build copies the enterprise chat's dictation, which replaces the PRD's one Stop toggle with a Cancel and a Done.

(from [part-1-chat/chat-thread/dictate-an-ask.md](../part-1-chat/chat-thread/dictate-an-ask.md))

## 2. Rules it follows

#### chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear · Dictate sits just before Send in every box Clavia's agent answers in, and only where the browser has a speech service
**Where** the box is one Clavia's agent answers in, first turn and docked, and the browser has a speech service, **the system shall** draw Dictate, a mic with the tooltip Dictate and no label, just before Send. **Where** the browser has no speech service, **the system shall not** draw the mic, and the bar keeps its order without it. **While** Improve Prompt runs, **the system shall** grey the mic, because the rewrite replaces the box and words heard meanwhile would be lost. **The system shall not** draw the mic in a box Clavia's agent does not answer in.
- Status: decided; answered: q.chat-composer-dictate-comes-back.
- Example chat-thread.dictate-an-ask.x.grace-dictates-a-question-and-keeps-it: Given Grace (actor.lawyer) is in New Chat in a browser with a speech service and a microphone she has allowed; the box holds "Review the Acme NDA" with the caret at its end. When she presses Dictate, says "and list every clause on termination", presses Done, then presses Send. Then the mic sits just before Send, with the tooltip Dictate; while she speaks the box's empty line would read Listening..., the mic has given way to Cancel and Done, and Send is off; the box reads "Review the Acme NDA and list every clause on termination", the heard words after her own; after Done the mic is back, the words stay as typed words and nothing was sent; Send then sends them as one message; no audio is kept anywhere in Clavia; only her words went with the message.

#### chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept · While it listens the box says Listening..., heard words land at the caret, and Done keeps them while Cancel drops them; nothing is sent
**When** the person presses Dictate, **the system shall** start the browser's speech recognition in English, **shall** make the box's empty line read Listening..., **and shall** put the words it hears into the box at the caret, as they are heard, after what was there; the person may go on typing while it listens. **While** it listens, **the system shall** put Cancel (✕) and Done (✓) where the mic was, **and shall** keep Send off. **When** the person presses Done, or Enter in the box, **the system shall** stop listening **and shall** keep the heard words as typed words, sending nothing. **When** the person presses Cancel, or Escape in the box, **the system shall** stop listening **and shall** take out the words heard since the last key they typed. **When** the person leaves the tab, **the system shall** stop listening and keep what was heard, as Done does. **When** the browser ends a long or quiet session while the person is still dictating, **the system shall** start listening again without a word. **If** the speech service fails after it began, **then the system shall** stop listening, keep what was heard, and play a short sound. The audio **shall** go only to the browser's speech provider; **the system shall not** receive, keep or send the audio, and only the words in the box reach Clavia, when the person presses Send.
- Status: decided; answered: q.chat-composer-dictate-comes-back.
- Example chat-thread.dictate-an-ask.x.grace-dictates-a-question-and-keeps-it: Given Grace (actor.lawyer) is in New Chat in a browser with a speech service and a microphone she has allowed; the box holds "Review the Acme NDA" with the caret at its end. When she presses Dictate, says "and list every clause on termination", presses Done, then presses Send. Then the mic sits just before Send, with the tooltip Dictate; while she speaks the box's empty line would read Listening..., the mic has given way to Cancel and Done, and Send is off; the box reads "Review the Acme NDA and list every clause on termination", the heard words after her own; after Done the mic is back, the words stay as typed words and nothing was sent; Send then sends them as one message; no audio is kept anywhere in Clavia; only her words went with the message.
- Example chat-thread.dictate-an-ask.x.grace-cancels-what-she-said: Given Grace has an empty box in New Chat, in a browser with a speech service. When she presses Dictate, says "draft a reply to Acme", presses Escape, then presses Dictate again and says nothing before pressing Done. Then Escape stops the listening and takes the heard words out, so the box is empty again and nothing was sent; the second recording heard nothing, so Done leaves the box empty and Send stays off.

#### chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why · A recording that cannot start says why in a popover by the mic
**If** a recording cannot start, **then the system shall** stop, keep the box as it was, **and shall** show a popover by the mic with a title and a line saying what to do: Microphone access is blocked, when the browser refuses the microphone; No microphone found, when there is none; Your microphone isn't available, when another app or a setting holds it; Dictation is having trouble connecting, when the speech service cannot be reached. **When** the person presses Dictate again or closes the popover, **the system shall** take the popover away.
- Status: decided; answered: q.chat-composer-dictate-comes-back.
- Example chat-thread.dictate-an-ask.x.a-blocked-microphone-says-so: Given Ana (actor.lawyer) has refused this site the microphone in her browser; her box holds "Check the MSA". When she presses Dictate. Then a popover by the mic reads Microphone access is blocked, with a line telling her to allow the microphone in the browser's site settings; the box still reads "Check the MSA", the mic is still drawn, and nothing is listening.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched. Dictation writes into the box below it and reaches no turn, so the reply goes on drawing while the person dictates the next ask.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why](../part-1-chat/chat-thread/dictate-an-ask.md) · A recording that cannot start says why in a popover by the mic (decided; answered: q.chat-composer-dictate-comes-back).
- **copy**: n/a, dictating makes no record, so there is nothing to copy.
- **deleted-link**: n/a, dictation reads no stored thing; it hears the microphone and writes into the box.
- **empty-input**: [chat-thread.dictate-an-ask.x.grace-cancels-what-she-said](../part-1-chat/chat-thread/dictate-an-ask.md). Given Grace has an empty box in New Chat, in a browser with a speech service. When she presses Dictate, says "draft a reply to Acme", presses Escape, then presses Dictate again and says nothing before pressing Done. Then Escape stops the listening and takes the heard words out, so the box is empty again and nothing was sent; the second recording heard nothing, so Done leaves the box empty and Send stays off.
- **input-while-busy**: [chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept](../part-1-chat/chat-thread/dictate-an-ask.md) · While it listens the box says Listening..., heard words land at the caret, and Done keeps them while Cancel drops them; nothing is sent (decided; answered: q.chat-composer-dictate-comes-back).
- **outside**: [chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept](../part-1-chat/chat-thread/dictate-an-ask.md) · While it listens the box says Listening..., heard words land at the caret, and Done keeps them while Cancel drops them; nothing is sent (decided; answered: q.chat-composer-dictate-comes-back).
- **outside-value**: n/a, nothing goes back to the speech provider but the audio, and what comes back is plain words; no status word or code from it is stored or compared.
- **read-cap**: n/a, nothing is read from a store.
- **same-time**: [chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept](../part-1-chat/chat-thread/dictate-an-ask.md) · While it listens the box says Listening..., heard words land at the caret, and Done keeps them while Cancel drops them; nothing is sent (decided; answered: q.chat-composer-dictate-comes-back).
- **server-check**: n/a, no one is refused; dictation runs in the person's own browser and calls no server of Clavia's, and the words are checked by the agent as any message is, once sent.
- **time**: n/a, no deadline; a session the browser ends on its own starts again while the person dictates (chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept).
- **who-may**: [chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear](../part-1-chat/chat-thread/dictate-an-ask.md) · Dictate sits just before Send in every box Clavia's agent answers in, and only where the browser has a speech service (decided; answered: q.chat-composer-dictate-comes-back).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-dictate-comes-back](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Dictate was kept off on 2026-11-30 (q.chat-composer-dictate-and-model-picker). Does it come back on the bar and work? Working means the browser's own speech service hears the person, so the audio goes to the browser's speech provider, a privacy door for a legal app. If no answer: wait.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

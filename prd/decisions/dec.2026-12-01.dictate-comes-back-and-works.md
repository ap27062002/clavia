---
id: dec.2026-12-01.dictate-comes-back-and-works
kind: decision
title: Dictate comes back just before Send and writes what is heard through the browser's own speech service
status: agreed
---

# Dictate comes back just before Send and writes what is heard through the browser's own speech service

## 1. Question
Does Dictate come back on the bar where Clavia's agent answers, and if so, what does it do with speech and where does the audio go? On 2026-11-30 it was kept off (pm:answers.md "off for now"), and feat.chat-composer.scope.dictation was out because the PRD gave the toggle and none of what dictation does.

## 2. Choice

```decision
id: dec.2026-12-01.dictate-comes-back-and-works
question: Does Dictate come back on the bar, and what does it do with speech?
options: [Dictate comes back, the mic just before Send, and works: what the person says is written into the box at the caret through the browser's own speech service, so the audio goes to the browser's speech provider; a browser with no speech service shows no mic | Dictate stays off every bar for now]
chosen: Dictate comes back, the mic just before Send, and works: what the person says is written into the box at the caret through the browser's own speech service, so the audio goes to the browser's speech provider; a browser with no speech service shows no mic
reason: Harshal Kotti, acting for the PM team, on 2026-12-01, pm:answers.md "Make mic working", taking the privacy call that kept it off
door: one-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-dictate-comes-back]
changes: [feat.chat-composer.scope.dictation, feat.chat-composer.scope.one-bar, feat.chat-composer.step.dictate, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear, chat-thread.dictate-an-ask.r.heard-words-land-at-the-caret-until-cancel-or-accept, chat-thread.dictate-an-ask.r.a-recording-that-cannot-start-says-why, chat-thread.dictate-an-ask.t.listening, screen.composer.dictate, screen.composer.dictate-cancel, screen.composer.dictate-accept]
may_change_if: the firm's privacy review says audio may not leave for a browser's speech provider, or a speech service of Clavia's own is chosen
```

## 3. Why
**It is a one-way door because of where the audio goes.** The browser's speech recognition sends what the microphone hears to the browser maker's own speech provider and gives back words. Clavia never receives or keeps the audio, only the words that land in the box, which are the person's own until they press Send. For a legal app that is a privacy and confidentiality question: a lawyer may say a client's name or a deal's terms aloud. That is why it was kept off on 2026-11-30. Harshal Kotti, acting for the PM team, took that call on 2026-12-01: dictation comes back and works, with the audio going to the browser's speech provider.

**What it does is the enterprise chat's dictation, which the build copies.** The mic sits just before Send, in every box Clavia's agent answers in, first turn and docked (fe:clavia/chat/Composer.tsx "cp && DICTATION && dictation.supported"). A press starts listening: the box's empty line reads Listening..., the heard words land at the caret, and the mic gives way to a cancel (✕) and a done (✓) while it records. A recording that cannot start says why in a popover. A browser with no speech service shows no mic. A press on Improve Prompt during a recording is already decided (dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish), and so is Tag, which waits (dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy). Those two decisions were written for this moment and stand as they are.

**What it overtakes.** The Dictate half of q.chat-composer-dictate-and-model-picker (pm:answers.md "off for now"), and the "no Dictate yet" half of dec.2026-11-29.the-decided-bar-reaches-every-box, which said Dictate is drawn in no box until dictation is decided. It also gives the docked box back its mic, which dec.2026-12-01.the-docked-line-drops-add-context left out because Dictate was off. A box that Clavia's agent does not answer in (a request's comments, the Projects ask box) draws no mic.

Apoorva Ankit is told in prd-work/findings/part-1-chat.md, so the firm's privacy review can weigh the speech provider.

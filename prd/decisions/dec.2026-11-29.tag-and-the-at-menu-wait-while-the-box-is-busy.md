---
id: dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy
kind: decision
title: Tag, a typed @ and a pick all wait while Improve Prompt runs or dictation records
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# Tag, a typed @ and a pick all wait while Improve Prompt runs or dictation records

## 1. Question
While Improve Prompt runs the box is read-only, and while dictation records the heard words are placed by position. The build's Tag button still writes an @ then, a typed @ still opens the menu during dictation, and a pick lands in the text. What do Tag, a typed @ and a pick do while the box is busy?

## 2. Choice

```decision
id: dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy
slice: slice.chat-thread-tag-in-an-ask
question: What do Tag, a typed @ and a pick do while Improve Prompt runs or dictation records?
options: [all three wait: Tag shakes and puts no @, no @ menu opens, and nothing is picked until the rewrite has landed or the dictation has stopped; an @ typed during dictation stays plain text, and the menu opens on the next @ typed or Tag pressed once the box is free | Tag and @ work during dictation, and the dictation's place in the text moves with each pick]
chosen: all three wait: Tag shakes and puts no @, no @ menu opens, and nothing is picked until the rewrite has landed or the dictation has stopped; an @ typed during dictation stays plain text, and the menu opens on the next @ typed or Tag pressed once the box is free
reason: the PM makes the box read-only while Improve Prompt runs, so an @ written then breaks her own line; dictation places heard words by position, and an @ or a pick moves the text under it
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-tag-in-an-ask-while-the-box-is-busy]
cases: [chat-thread.tag-in-an-ask.k.while-the-box-is-busy, hp.while-the-box-is-busy]
changes: [chat-thread.tag-in-an-ask.k.while-the-box-is-busy]
row_answer: block
reference: pm:request-2026-11-28-chat-composer-and-prompts.md "While it runs: the icon shows a working state, a progress line runs under the box, and the box is read-only."
reference_option: all three wait: Tag shakes and puts no @, no @ menu opens, and nothing is picked until the rewrite has landed or the dictation has stopped; an @ typed during dictation stays plain text, and the menu opens on the next @ typed or Tag pressed once the box is free
door_tests:
- stored data: no, the word "rewrite" here is Improve Prompt's rewrite of the box's own unsent words, which nothing stores; waiting changes only when an @ may enter those unsent words
- people part way: no, the only thing part way is the person's own rewrite or dictation, and the pick lets each finish as it does today; no reply, queue or record is touched
- deletes data: no, nothing is removed; the person's words are kept whole, which the turned-down option risks
- sends to real people: no, nothing is sent; Send stays refused while the box is busy, as today
- money: no, nothing is charged
- law or privacy: no, the pick touches only the person's own unsent words
- permissions: no, nobody gains or loses a control; Tag works again the moment the rewrite lands or the dictation stops
may_change_if: dictation learns to follow the caret through an edit, which would make option 2 safe
```

## 3. Why

### 1. Restate the case
Trigger: Grace presses Improve Prompt, then Tag while the progress line runs; later she dictates and types @ mid-dictation. Actor: Grace. Result: Tag shakes and no @ appears; the typed @ opens no menu and stays plain text; once the improved words land, or she stops dictating, a new @ or a press of Tag works. Row: chat-thread.tag-in-an-ask.k.while-the-box-is-busy. Hard part: hp.while-the-box-is-busy.

New row text for chat-thread.tag-in-an-ask.k.while-the-box-is-busy (written into chg.md section 3 by hand): while Improve Prompt runs or dictation records, Tag shakes and puts no @, a typed @ opens no menu and stays plain text, and nothing is picked; a new @ or a press of Tag works again once the improved words have landed or the dictation has stopped.

### 2. Who is hurt, and how many
Anyone who presses Tag or types @ while the box is busy: unknown, count on the tenant; Improve Prompt's work lasts under a second, dictation can last minutes. As built, the @ is lost under the improved words, or the heard words land at the wrong place.

### 3. What the reference product does
pm:request-2026-11-28-chat-composer-and-prompts.md "While it runs: the icon shows a working state, a progress line runs under the box, and the box is read-only." A Tag that writes an @ into a read-only box goes against it. The PRD says nothing of Tag during dictation; the same reason holds, since the heard words are placed by position.

### 4. What our code does today
fe:clavia/chat/Composer.tsx "const startTag = () => {" writes an @ with no check of improving or dictation; clavia/chat/Composer.tsx as it read then (changed in Atlas LB-1562) "scan(e.target.value, e.target.selectionStart)" opens the menu on a typed @ during dictation; Improve Prompt itself already waited while dictation listened, and its rewrite was held a fixed 350 ms before it landed. Since PR #1042 the rewrite waits for the model's answer, and Tag waits while the box is busy: fe:clavia/chat/Composer.tsx "const tagWait = useTagWait(improving || dictation.listening)". Dictation was off in every chat box then: clavia/chat/Composer.tsx as it read then "const DICTATION = false", until feat.chat-composer.scope.dictation was answered, so no person could be mid-dictation in the build yet. It came back on 2026-12-01 (dec.2026-12-01.dictate-comes-back-and-works): fe:clavia/chat/Composer.tsx "const DICTATION = true".

### 5. Options
1. All three wait: Tag shakes and puts no @, no menu opens, nothing is picked until the box is free. 2. Tag and @ work during dictation, and the dictation's place moves with each pick.

### 6. Cost to people part way through
A person mid-rewrite: option 1 keeps their @ out until the words land; option 2 has the @ wiped by the landing text. A person mid-dictation: option 1 makes them stop to tag; option 2 needs the dictation to follow the caret, which it does not today, so heard words can land inside the tag's place.

### 7. Data shape and undo
Nothing stored under either option; the box's words are the person's own and unsent. Undo is a redeploy. Two-way.

### 8. Law and privacy
n/a: only the person's own unsent words in their own box are touched.

### 9. Pick and why
Option 1, the PM's read-only box carried to Tag, and the same wait Improve Prompt already keeps during dictation. The pick differs from what is built: Tag, the typed-@ scan and a pick must check the busy state; that build task stays open. Pre-mortem: three months on, people dictate a long ask and cannot tag without stopping, and think Tag is broken. Guard: Tag shakes rather than doing nothing, the same signal Improve Prompt gives, and the proof checks it works the moment dictation stops.

### 10. Proof that it works
Neither half asks a person to press inside the 350 ms rewrite: the test holds the busy state open itself.

Given Grace has "review the NDA" in the box, and the test holds Improve Prompt's rewrite open (the page clock is paused once she presses Improve Prompt, so the progress line stays up and the box stays read-only until the test lets the rewrite land)
When she presses Tag while the rewrite is held, and then the test lets the rewrite land
Then Tag shook, no @ is in the box before or after the improved words land, and pressing Tag once more puts an @ at the cursor and opens the menu

Given Grace's box is held in dictation by the test (the dictation hook reports listening; the chat boxes' mic is off today, so this half runs as a component test until the mic returns)
When she presses Tag, types @, and then the test stops the dictation
Then while listening Improve Prompt is disabled, Tag shakes and puts no @, and the typed @ opens no menu; after dictation stops the typed @ is still plain text with no menu, and pressing Tag puts an @ at the cursor and opens the menu

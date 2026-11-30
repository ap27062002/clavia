---
id: dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it
kind: decision
title: A prompt is already improved when the box already reads in the five-part shape, whoever wrote it
status: agreed
---

# A prompt is already improved when the box already reads in the five-part shape, whoever wrote it

## 1. Question
Improve Prompt says "already as clear as Clavia can make it" when the prompt has already been improved. The build only knows that when the box holds exactly its last rewrite, so an edited or kept rewrite is wrapped in five parts a second time. When is a prompt already improved?

## 2. Choice

```decision
id: dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it
slice: slice.chat-thread-improve-an-ask
question: When is a prompt already improved, so Improve Prompt shakes and says it is already as clear as Clavia can make it?
options: [when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice | only when the box holds exactly the last rewrite this box made, as built]
chosen: when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice
reason: the PRD names a state of the prompt, already as clear as it can be, not a memory of the last press, and wrapping a prompt that already has the five parts doubles them, which the five-part rule never allows
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-improve-an-ask-already-improved]
cases: [chat-thread.improve-an-ask.k.already-improved, hp.already-improved]
changes: [chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why]
row_answer: keep
rule_text:
- chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why: **Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, that is the box still holds both the context sentence and the output sentence that a rewrite of its kind writes, whoever wrote or edited the words around them, so a rewrite that was edited, pasted back or kept after a send, **then the system shall** shake the icon, say the prompt is already as clear as Clavia can make it, and never wrap it twice. **When** the box holds a hand-written ask that has neither sentence, however long it is, and whatever lines, lists or labels it has, **the system shall** rewrite it as usual; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.
reference: pm:request-2026-11-28-chat-composer-and-prompts.md "Already improved: the icon shakes and a toast says the prompt is already as clear as Clavia can make it."
reference_option: when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice
door_tests:
- stored data: no, nothing is stored; the word "rewrite" here means the box's own unsent words, which live only in the box, not a stored record that is written again
- people part way: no, a box holds one person's unsent words; a reply still running is untouched, as chat-thread.improve-an-ask~chat-turn.s.running says
- deletes data: no, nothing is removed; a refused press leaves the box exactly as it was
- sends to real people: no, Improve Prompt sends nothing; the box's words go only when the person presses Send, as today
- money: no, the rewrite is rule-based and calls nothing
- law or privacy: no, it reads only the words the person typed in their own box
- permissions: no, the same people get the control as before; who they are is q.chat-composer-who-may-use-the-bar-controls
may_change_if: a real model rewrites prompts (slice.chat-thread-improve-an-ask-model-rewrite) and "already in the shape" has to be judged by the model, not by the rule-based parts
```

## 3. Why

### 1. Restate the case
Grace types "check the acme msa for anything bad about termination" and presses Improve Prompt. The box now holds the five-part rewrite, R1, about 515 characters. She adds " Also the renewal." to the end and presses again. The build compares the box with R1 word for word, finds them different, and wraps R1 plus her words again, so the box grows to 849 characters and holds the context, the audience and the output line twice. Row chat-thread.improve-an-ask.k.already-improved; hard part hp.already-improved.

### 2. Who is hurt, and how many
Every person who edits a rewrite and presses again, pastes an old rewrite back, or keeps a rewrite in the box after a send fails and the words come back (the build clears its mark on send). Count: unknown: the PRD's own metric, "Improve Prompt usage, and how often users undo it", is not measured yet. Records hurt: 0, nothing is stored; on the build's example one second press grows the box from 515 to 849 characters; the hurt is a doubled prompt sent to the agent.

### 3. What the reference product does
The PM team is the reference. pm:request-2026-11-28-chat-composer-and-prompts.md "Already improved: the icon shakes and a toast says the prompt is already as clear as Clavia can make it." The words name a state of the prompt ("the prompt is already as clear"), not a memory of the last press in this box. The same PRD's five-part line, pm:request-2026-11-28-chat-composer-and-prompts.md "The rewrite follows a five-part structure", gives one shape with each part once; a doubled prompt breaks it. So the reference's way is option 1: judge the box's words.

### 4. What our code does today
When this was decided, browser rules in clavia/chat/improvePrompt.ts called a prompt already improved only when it equalled this box's last rewrite exactly, and removed only parts equal word for word, so an edited rewrite still doubled. PR #1042 removed those rules; the model now judges the shape: be:docs/features/chat-input/automations/improve-prompt.ts "If the text ALREADY clearly contains all five parts" fe:clavia/chat/Composer.tsx "improvedText.current = beforeImprove.current = null" drops the mark on send.

### 5. Options
1. When the box already reads in the five-part shape, whoever wrote it. Grace's edited R1 shakes with the "already as clear" words; she sends it as it is. The reference's way.
2. Only when the box holds exactly the last rewrite this box made, as built. Grace's edited R1 is wrapped again and doubles.

### 6. Cost to people part way through
A box holds one person's unsent words and nothing is stored, so nobody is part way through anything this reaches. A reply still drawing in the thread is untouched under both options (chat-thread.improve-an-ask~chat-turn.s.running keeps).

### 7. Data shape and undo
Nothing is stored under either option: the change is how the box's own unsent text is judged before a rewrite. Going back to option 2 is a code change with no loss. Two-way.

### 8. Law and privacy
GDPR: n/a, the check reads only the words in the person's own box and stores nothing.

### 9. Pick and why
Option 1, the reference's. It stops the one fault the "already improved" line exists to stop, a prompt wrapped twice. It differs from what is built: the build task stays open to judge the shape, not the last rewrite. Pre-mortem: three months later a person's own long, careful prompt shakes and is refused because it happens to read like the five parts. Guard: "the five-part shape" is defined in the rule_text: the box still holds both the context sentence and the output sentence a rewrite of its kind writes. Length, line breaks, lists and labels such as "Context:" never count, so a person's own long, careful ask is rewritten; how a long ask is rewritten is dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask. The rule's second sentence and step 10's second case hold the guard, and proof.improve-an-edited-rewrite-is-already-improved-and-a-hand-written-long-ask-is-not checks it.

### 10. Proof that it works
Given Grace's box holds the five-part rewrite of "check the acme msa for anything bad about termination", and she has typed " Also the renewal." at its end; and, in a second box, Ben has typed by hand a 400-character ask that starts "Context: we are renewing the Acme MSA." and lists "1. termination", "2. liability cap" and "3. governing law" on three lines
When each presses Improve Prompt
Then Grace's icon shakes, a toast says the prompt is already as clear as Clavia can make it, and her box still holds exactly her edited text, with each of the five parts once; and Ben's box is rewritten, with no shake and no "already as clear" toast, and holds his three lines in their order

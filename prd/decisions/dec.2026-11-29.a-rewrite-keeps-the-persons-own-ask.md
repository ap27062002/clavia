---
id: dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask
kind: decision
title: A rewrite keeps the person's own words, lines and lists, never contradicts what was picked in the box, and keeps its kind's instructions at any length
status: agreed
---

# A rewrite keeps the person's own words, lines and lists, never contradicts what was picked in the box, and keeps its kind's instructions at any length

## 1. Question
The rewrite reads only the typed words. It contradicts a ticked Web source, folds a numbered list into one sentence, and drops its kind's instructions past 240 characters. What of the person's own ask must a rewrite keep?

## 2. Choice

```decision
id: dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask
slice: slice.chat-thread-improve-an-ask
question: What of the person's own ask must an Improve Prompt rewrite keep?
options: [it keeps the person's own words, line breaks and lists as the legal task, never says the opposite of a source or skill picked in the box, and keeps its kind's instructions whatever the length, and it changes only the words in the box, so every chip above the box (a tag, a source, a skill, a file) stays as it was | it reads only the typed words and folds them to one line, as built]
chosen: it keeps the person's own words, line breaks and lists as the legal task, never says the opposite of a source or skill picked in the box, and keeps its kind's instructions whatever the length, and it changes only the words in the box, so every chip above the box (a tag, a source, a skill, a file) stays as it was
reason: the PRD puts the person's ask in the five parts as the legal task and asks for a clearer prompt, and a prompt that asks for the web and then says not the open web asks two things at once
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-improve-an-ask-what-the-rewrite-keeps]
cases: [chat-thread.improve-an-ask.k.what-the-rewrite-keeps, hp.what-the-rewrite-keeps]
changes: [chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose]
row_answer: keep
rule_text:
- chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose: **When** Improve Prompt rewrites a prompt, or Write with AI builds one from a description, **the system shall** produce the same five parts in the same order — context, the legal task, the audience, the instructions, the output format — as prose, with none of the five named on screen as a header. **When** Improve Prompt rewrites a prompt, **the system shall** keep the person's own words, line breaks and lists as the legal task, never say the opposite of a source or skill picked in the box, keep its kind's instructions whatever the length, and change only the words in the box: a tag, a source, a skill or a file the person picked is a chip above the box, not words in it, so every chip stays as it was and letters typed after an @ that were never picked stay as words.
reference: silent: what of the person's own ask, its lines and lists, and the sources and skills picked in the box, a rewrite keeps
searched: [rewrite keeps, own words, numbered list, line breaks, picked source, ticked web, instructions length]
read:
- pm:request-2026-11-28-chat-composer-and-prompts.md
- pm:answers.md
reference_option: none
differs_from_reference: the reference is silent, so the pick follows the PRD's goal of a clearer prompt and its five parts, which name the person's ask as the legal task
door_tests:
- stored data: no, nothing is stored; "rewrite" and "rewrites" here mean the box's own unsent words, which live only in the box until the person presses Send
- people part way: no, a box holds one person's unsent words; a reply still running is untouched
- deletes data: no, nothing is removed; keeping the person's lines and instructions removes less than today
- sends to real people: no, the rewrite reads the picked sources and skills in the box but sends nothing anywhere
- money: no, the rewrite is rule-based and calls nothing
- law or privacy: no, it reads only what is already in the person's own box
- permissions: no, the same people get the control, and a picked source or skill is only read, never turned on or off
may_change_if: a real model rewrites prompts (slice.chat-thread-improve-an-ask-model-rewrite), which would judge kind and length itself
```

## 3. Why

### 1. Restate the case
Grace ticks the Web source and types "find recent case law on non-competes in California". She presses Improve Prompt. The rewrite says to search "our own repository, contracts and past decisions — not the open web", against the source she ticked. Ben types a 300-character ask with a numbered list of three clauses; past 240 characters the rewrite drops the review kind's playbook instructions for one generic line. Row chat-thread.improve-an-ask.k.what-the-rewrite-keeps (other end chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose); hard part hp.what-the-rewrite-keeps.

### 2. Who is hurt, and how many
Every person who ticks a source or picks a skill before improving, and every person whose ask runs past 240 characters. Count: unknown: count Improve Prompt presses with a pill in the box on the tenant. Records: none.

### 3. What the reference product does
Silent. The PM team is the reference. pm:request-2026-11-28-chat-composer-and-prompts.md gives the five parts and says the rewrite makes a prompt "clear, structured", but never says what of the person's own text, lines or picked sources it keeps. pm:answers.md holds no answer on the rewrite's content. Searched for the words listed in `searched`; neither page covers the case.

### 4. What our code does today
When this was decided, the rewrite ran on browser rules in clavia/chat/improvePrompt.ts: they said "past decisions, not the open web" whatever the box held, never read the Web or skill pills, and dropped the kind's instructions past 240 characters; line breaks already stayed. PR #1042 removed those rules. The rewrite is now the model's, in LB | Improve Prompt, which is sent the picked sources: be:docs/features/chat-input/automations/improve-prompt.ts "Picked sources: mention each picked source by its label in the context part" and be:docs/features/chat-input/automations/improve-prompt.ts "No length cap: write what the task needs, no more."

### 5. Options
1. Keep the person's own words, lines and lists as the legal task, never contradict a picked source or skill, and keep the kind's instructions at any length. Grace's rewrite no longer says "not the open web"; Ben's keeps the playbook steps and his list.
2. Read only the typed words, as built. Grace's rewrite contradicts her source; Ben's loses its kind's steps.

### 6. Cost to people part way through
A box holds one person's unsent words; nobody is part way through anything this reaches. A reply still drawing is untouched under both options.

### 7. Data shape and undo
Nothing is stored under either option: only the text placed in the box changes, and Cmd+Z puts back what the person wrote. Going back is a code change with no loss. Two-way.

### 8. Law and privacy
GDPR: n/a, the rewrite reads only the words and pills already in the person's own box and stores nothing.

### 9. Pick and why
Option 1. The PRD wants a clearer prompt, and a prompt that contradicts its own picked source is less clear, not more. It differs from what is built in two ways: picked sources and skills are not read, and instructions drop past 240 characters; the build task stays open. Line breaks already stay. Pre-mortem: three months later a rewrite with the Web source on still says "our playbook" and "our repository" and the agent searches only inside. Guard: for a picked source the kind's instruction that names where to search is left out or follows the pick, and the proof checks that Grace's rewrite holds her own sentence and never limits the search to our own repository, contracts or past decisions while Web is picked, not only that four words are gone. Tags: the @ menu turns a picked item into a chip above the box and takes its @ letters out of the words (clavia/chat/Composer.tsx as it read then (changed in Atlas LB-1562) "const rest = text.slice(0, tok.from) + text.slice(box.current.selectionStart)"), and Improve Prompt rewrites only the box's text (clavia/chat/Composer.tsx as it read then (changed in Atlas LB-1562) "setText(verdict.text)"), so no tag is ever inside the words a rewrite changes; the proof checks a tag chip is still there after the rewrite.

### 10. Proof that it works
Given Grace has ticked the Web source, tagged the Acme MSA from the @ menu so its chip sits above the box, and typed "find recent case law on non-competes in California"; and Ben's box holds a 300-character review ask with "1. termination", "2. liability cap" and "3. governing law" on three lines
When each presses Improve Prompt
Then Grace's rewrite holds her own sentence, "Find recent case law on non-competes in California", as the legal task, never limits the search to our own repository, contracts or past decisions and never says "not the open web", and the Web source and the Acme MSA chip are still above the box as before; and Ben's rewrite keeps his three lines in their order as the legal task and still says to check against our playbook, quote each clause and rate the risk

### Changed since, 2026-11-30 (Atlas LB-1562)
Its clause that every chip above the box stays as it was ended when a tag became a pill in the words. dec.2026-11-30.a-rewrite-lands-as-it-is-returned now says what a rewrite does: the attached files stay, and the box takes the rewrite as it comes back (pm:answers.md "whatever we receive from the backend, just fill in that prompt as it is").

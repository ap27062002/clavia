---
id: chat-thread.improve-an-ask
kind: action
thing: chat-thread
verb: domain
title: Improve a half-written ask into the five-part shape
feature: feat.chat-composer.scope.improve-prompt
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.improve]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: [chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why -> chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why, chat-thread.compose-an-ask.r.a-rewrite-is-five-parts-as-prose -> chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose, chat-thread.compose-an-ask.x.an-empty-box-is-told-to-write-first -> chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first, chat-thread.compose-an-ask.x.a-rough-line-becomes-five-parts -> chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts, chat-thread.compose-an-ask.k.time -> chat-thread.improve-an-ask.k.time, chat-thread.compose-an-ask.k.input-while-busy -> chat-thread.improve-an-ask.k.input-while-busy, chat-thread.compose-an-ask.k.empty-input -> chat-thread.improve-an-ask.k.empty-input, chat-thread.compose-an-ask.k.call-fails -> chat-thread.improve-an-ask.k.call-fails]
---

# Improve a half-written ask into the five-part shape

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-improve-an-ask.md](../../answers/chat-thread-improve-an-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Pressing Improve Prompt, or Cmd+J, to have a half-written question rewritten into the five-part shape, what the control says when it can do nothing, and how the rewrite lands in a box whose tags are pills in the words (since 2026-11-30, Atlas LB-1562).

Moved out of chat-thread.compose-an-ask by the split of 2026-11-29 (chg.2026-11-29.split-compose-an-ask), its two rules, their examples and four case rows unchanged but for their ids. The source is the PM's PRD of 2026-11-28; the prototype's rewrites are rule-based and call no model.

## 2. Rules

#### chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why · Improve Prompt is never disabled, and when it can do nothing it shakes and says so
**Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, **then the system shall** shake the icon and say the prompt is already as clear as Clavia can make it; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.

```rule
id: chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Never disabled."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Shortcuts: Cmd+J runs it. Cmd+Z straight afterwards restores the original text."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "While it runs: the icon shows a working state, a progress line runs under the box, and the box is read-only."
```

**A control that is never disabled has to earn it by explaining itself.** The usual way to say nothing can be done is to grey the button; the PRD takes the other road, so each of the three nothing-to-do cases has its own answer, and one of them is deliberately silent. What a real rewrite costs is open: the prototype's are rule-based and free, and the real ones read text the person can make as long as they like (q.chat-composer-cost-in-numbers).

#### chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose · A rewrite is context, legal task, audience, instructions and output format, written as prose with no headers
**When** Improve Prompt rewrites a prompt, or Write with AI builds one from a description, **the system shall** produce the same five parts in the same order — context, the legal task, the audience, the instructions, the output format — as prose, with none of the five named on screen as a header.

```rule
id: chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "The rewrite follows a five-part structure, written as prose with no visible headers: context, legal task, audience, instructions, output format."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Writing from empty builds a full five-part prompt from the user's description."
```

#### chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned · A rewrite fills the box as it comes back; attached files stay, and a pill stays only when the person had it
**When** Improve Prompt's rewrite comes back, **the system shall** fill the box with the words as they were returned, **and shall** leave every attached file in the chip row above the box as it was. A pill the person had in the box that the rewrite names again, with the same kind, id and label, **shall** stay a pill. A token the person never had, or one whose label changed, **shall** be plain words. **The system shall not** put back a pill the rewrite left out.

```rule
id: chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-30.a-rewrite-lands-as-it-is-returned
questions: [q.chat-composer-improve-lands-as-returned]
examples: [chat-thread.improve-an-ask.x.a-rewrite-drops-a-pill-and-keeps-the-files]
proofs: []
sources:
  - pm:answers.md "let attachments be kept same, at least for now"
  - pm:answers.md "whatever we receive from the backend, just fill in that prompt as it is"
```

**This ends one clause of dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask.** That decision kept every chip above the box as it was, which held while a tag was a chip. Since a tag is a pill in the words (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words), a rewrite can move it or leave it out, and Harshal Kotti, for the PM team, chose to take the rewrite as it is (dec.2026-11-30.a-rewrite-lands-as-it-is-returned).

## 3. Examples

```example
id: chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first
rules: [chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why]
case: none
states: []
given:
  - the box is empty, and Improve Prompt is drawn the same as always
when: Grace presses Improve Prompt, then types a rough question and presses Cmd+J, then presses Cmd+J again, then Cmd+Z
then:
  - the first press shakes the icon and says to write the question first; the control was never greyed
  - the Cmd+J shows the working state, runs a line under the box and leaves the box read-only until the result cross-fades in with the cursor back at the start
  - the second Cmd+J shakes and says the prompt is already as clear as Clavia can make it
  - the Cmd+Z puts back exactly what she had typed
proof: none
```

```example
id: chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts
rules: [chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose]
case: none
states: []
given:
  - Grace has typed: check the acme msa for anything bad about termination
when: she runs Improve Prompt
then:
  - the result reads as prose and carries all five parts in order: what the matter is, the legal task, who it is for, how to do it, and what to hand back
  - none of the five is named on screen as a header
proof: none
```

```example
id: chat-thread.improve-an-ask.x.a-rewrite-drops-a-pill-and-keeps-the-files
rules: [chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned]
case: none
states: []
given:
  - Grace's box reads "check @Acme NDA playbook and @Beta template for termination", both pills, and the Acme MSA Word file is attached above the box
when: she presses Improve Prompt, and the rewrite comes back naming the Acme NDA playbook token, a Gamma playbook token she never tagged, and no Beta template
then:
  - the box holds the returned words as they are
  - Acme NDA playbook is still a pill; Gamma playbook is plain words; Beta template is gone and is not put back
  - the Acme MSA file is still above the box, as it was
proof: none
```

## 4. Ripple
None: this action holds no link and writes no record, so nothing can ripple. A ripple can only
exist once there is a store, which is q.chat-composer-what-a-saved-prompt-is-stored-as.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.improve-an-ask~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches, so the reply goes on drawing into its own position | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.improve-an-ask.k.time | time | n/a: nothing here is timed; the crossfade and the working states are drawing, not deadlines |
| chat-thread.improve-an-ask.k.input-while-busy | input-while-busy | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| chat-thread.improve-an-ask.k.empty-input | empty-input | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| chat-thread.improve-an-ask.k.call-fails | call-fails | n/a: nothing is called — the rewrites are rule-based and every list is mock, so there is no call to fail; it becomes a real case with q.chat-composer-cost-in-numbers |
| chat-thread.improve-an-ask.k.same-time | same-time | n/a: a rewrite changes only one person's own box and stores nothing, so two people cannot collide |
| chat-thread.improve-an-ask.k.copy | copy | n/a: a rewrite makes no record, so there is nothing to copy |
| chat-thread.improve-an-ask.k.outside | outside | n/a: the rewrite is rule-based and nothing is sent out of the app to make it |
| chat-thread.improve-an-ask.k.who-may | who-may | n/a: anybody who may write in the box may improve what they wrote, as who_may names |
| chat-thread.improve-an-ask.k.deleted-link | deleted-link | n/a: a rewrite reads only the words in the box and no other stored thing |

## 7. Screen text that must match
None: the words on its controls are the screens page's rows.

## 8. Open questions
The question this page waits on is on [feature-chat-composer.md](../feature-chat-composer.md): what a real rewrite costs in numbers.

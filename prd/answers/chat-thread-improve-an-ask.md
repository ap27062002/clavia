---
id: book.answer-chat-thread-improve-an-ask
kind: generated
title: What happens when someone does this: Improve a half-written ask into the five-part shape
status: generated
---

# What happens when: Improve a half-written ask into the five-part shape

Action `chat-thread.improve-an-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/improve-an-ask.md](../part-1-chat/chat-thread/improve-an-ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Improve Prompt (the tooltip; the control is a pencil with no label), never disabled, and Cmd+J does the same" on The ask box (third in the control row, and on the docked line once a conversation has started).
- **Where the code starts it:** `screen.composer.improve`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Pressing Improve Prompt, or Cmd+J, to have a half-written question rewritten into the five-part shape, what the control says when it can do nothing, and how the rewrite lands in a box whose tags are pills in the words (since 2026-11-30, Atlas LB-1562).

Moved out of chat-thread.compose-an-ask by the split of 2026-11-29 (chg.2026-11-29.split-compose-an-ask), its two rules, their examples and four case rows unchanged but for their ids. The source is the PM's PRD of 2026-11-28; the prototype's rewrites are rule-based and call no model.

(from [part-1-chat/chat-thread/improve-an-ask.md](../part-1-chat/chat-thread/improve-an-ask.md))

## 2. Rules it follows

#### chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why · Improve Prompt is never disabled, and when it can do nothing it shakes and says so
**Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, **then the system shall** shake the icon and say the prompt is already as clear as Clavia can make it; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.
- Status: decided.
- Example chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first: Given the box is empty, and Improve Prompt is drawn the same as always. When Grace presses Improve Prompt, then types a rough question and presses Cmd+J, then presses Cmd+J again, then Cmd+Z. Then the first press shakes the icon and says to write the question first; the control was never greyed; the Cmd+J shows the working state, runs a line under the box and leaves the box read-only until the result cross-fades in with the cursor back at the start; the second Cmd+J shakes and says the prompt is already as clear as Clavia can make it; the Cmd+Z puts back exactly what she had typed.

#### chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose · A rewrite is context, legal task, audience, instructions and output format, written as prose with no headers
**When** Improve Prompt rewrites a prompt, or Write with AI builds one from a description, **the system shall** produce the same five parts in the same order — context, the legal task, the audience, the instructions, the output format — as prose, with none of the five named on screen as a header.
- Status: decided.
- Example chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts: Given Grace has typed: check the acme msa for anything bad about termination. When she runs Improve Prompt. Then the result reads as prose and carries all five parts in order: what the matter is, the legal task, who it is for, how to do it, and what to hand back; none of the five is named on screen as a header.

#### chat-thread.improve-an-ask.r.a-rewrite-lands-as-it-is-returned · A rewrite fills the box as it comes back; attached files stay, and a pill stays only when the person had it
**When** Improve Prompt's rewrite comes back, **the system shall** fill the box with the words as they were returned, **and shall** leave every attached file in the chip row above the box as it was. A pill the person had in the box that the rewrite names again, with the same kind, id and label, **shall** stay a pill. A token the person never had, or one whose label changed, **shall** be plain words. **The system shall not** put back a pill the rewrite left out.
- Status: decided; answered: q.chat-composer-improve-lands-as-returned.
- Example chat-thread.improve-an-ask.x.a-rewrite-drops-a-pill-and-keeps-the-files: Given Grace's box reads "check @Acme NDA playbook and @Beta template for termination", both pills, and the Acme MSA Word file is attached above the box. When she presses Improve Prompt, and the rewrite comes back naming the Acme NDA playbook token, a Gamma playbook token she never tagged, and no Beta template. Then the box holds the returned words as they are; Acme NDA playbook is still a pill; Gamma playbook is plain words; Beta template is gone and is not put back; the Acme MSA file is still above the box, as it was.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched. Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches, so the reply goes on drawing into its own position.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, nothing is called — the rewrites are rule-based and every list is mock, so there is no call to fail; it becomes a real case with q.chat-composer-cost-in-numbers.
- **copy**: n/a, a rewrite makes no record, so there is nothing to copy.
- **deleted-link**: n/a, a rewrite reads only the words in the box and no other stored thing.
- **empty-input**: [chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why](../part-1-chat/chat-thread/improve-an-ask.md) · Improve Prompt is never disabled, and when it can do nothing it shakes and says so (decided).
- **input-while-busy**: [chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why](../part-1-chat/chat-thread/improve-an-ask.md) · Improve Prompt is never disabled, and when it can do nothing it shakes and says so (decided).
- **outside**: n/a, the rewrite is rule-based and nothing is sent out of the app to make it.
- **same-time**: n/a, a rewrite changes only one person's own box and stores nothing, so two people cannot collide.
- **time**: n/a, nothing here is timed; the crossfade and the working states are drawing, not deadlines.
- **who-may**: n/a, anybody who may write in the box may improve what they wrote, as who_may names.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-cost-in-numbers](../part-1-chat/feature-chat-composer.md) (one-way door, open): What may one Improve Prompt rewrite cost, what may one Write with AI cost, and is there a ceiling per person or per workspace a day? The prototype's rewrites are rule-based and cost nothing, so there is no figure to carry, and the real ones call a model on text the person can make arbitrarily long. If no answer: wait.
- [q.chat-composer-improve-lands-as-returned](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Now that a tag is a pill inside the words, what does an Improve Prompt rewrite do to the pills and the attached files? dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask said every chip above the box stays as it was, which held while no tag sat inside the words. If no answer: the attached files stay as they are, and the words the rewrite returns fill the box as they are: a pill the person had and the rewrite names again stays a pill, and nothing the rewrite left out is put back.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: book.answer-chat-turn-press-a-suggestion
kind: generated
title: What happens when someone does this: Press a follow-up under a reply, which sends it as your own message about its own output
status: generated
---

# What happens when: Press a follow-up under a reply, which sends it as your own message about its own output

Action `chat-turn.press-a-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/press-a-suggestion.md](../part-1-chat/chat-turn/press-a-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "one follow-up, in its own words, in the Suggestions list" on One reply (ours: not built yet. Two to six of them at the foot of the reply, and up to three under a template reply (conv.template-drafting.r.up-to-three-suggestions). It is not today's screen.bot-turn.suggestion, which asks the written-out planner); the 2. Add a missing clause kind on The eight kinds of suggestion under a template reply; the 5. Add a missing field kind on The eight kinds of suggestion under a template reply; the 1. Fix a drafting mistake kind on The eight kinds of suggestion under a template reply; the 4. Improve a weak clause kind on The eight kinds of suggestion under a template reply; the 8. Simplify wording kind on The eight kinds of suggestion under a template reply; the 7. Tidy fields kind on The eight kinds of suggestion under a template reply; the 6. Turn written text into a field kind on The eight kinds of suggestion under a template reply; the 3. Update for a change in the law kind on The eight kinds of suggestion under a template reply.
- **Where the code starts it:** `screen.bot-turn.follow-up`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

A reply ends with two to six follow-ups. A reply in a template flow carries up to three instead, after a template is made and after each Edit with Chat change, written by Clavia from the template as it now reads: how many and of which kinds is conv.template-drafting.r.up-to-three-suggestions, with the kinds on kind.template-suggestion. A press works the same under either: it sends one as the person's own message, and it acts on the output it belongs to, whatever the panel shows. In a template's conversation anyone who may send there may press, a Non-legal person shared on the template as Editor too (chat-turn.press-a-suggestion.r.in-a-templates-conversation-whoever-may-send-may-press). A starter pill on the home screen is not this: it stages and runs nothing (chat-thread.r.a-starter-pill-stages-and-never-runs).

(from [part-1-chat/chat-turn/press-a-suggestion.md](../part-1-chat/chat-turn/press-a-suggestion.md))

## 2. Rules it follows

#### chat-turn.press-a-suggestion.r.a-follow-up-is-sent-as-the-persons-own-message · A follow-up, once pressed, is sent as the person's own message
**When** a person presses a follow-up in a reply's Suggestions list, **the system shall** send its words as the person's own message, as if they had typed them.
- Status: decided.
- Example chat-turn.press-a-suggestion.x.a-follow-up-is-sent: Given a redline reply that ends with the follow-up Build the deal review pack. When the lawyer presses it. Then the words Build the deal review pack appear as her own message; a new reply starts on them; read back: the conversation shows her message and the new reply, in that order.

#### chat-turn.press-a-suggestion.r.in-a-templates-conversation-whoever-may-send-may-press · In a template's conversation, whoever may send there may press a suggestion
**While** a reply sits in a template's conversation, **when** someone who may send there presses one of its suggestions (the template's owner, a Legal Admin, or a person shared on it as Editor, a Non-legal Editor included: legal-template.edit-with-chat.r.who-may-send), **the system shall** send it as that person's message, so it does what their typed ask would do: an Editor's lands as suggested changes (legal-template.edit-with-chat.r.an-editors-ask-lands-as-suggestions); a Commenter, who may not send, sends nothing by a press (legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send).
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Example chat-turn.press-a-suggestion.x.matt-presses-a-suggestion-in-the-templates-conversation: Given "Customer MSA" is owned by Roger Bennett; Matt Rivera, Non-legal, is shared on it as Editor; Clavia's last reply in its conversation offers "Define Confidential Information". When Matt presses "Define Confidential Information". Then the words are sent as Matt's message, and Clavia's change lands as a suggested change marked "Matt Rivera via Clavia"; the draft itself is not changed; read back: Roger, reopening Customer MSA after a reload, sees Matt's suggestion on the definitions.

#### chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about · A follow-up acts on the artifact it belongs to, not on whatever the panel happens to be showing
**When** a person presses a suggestion, **the system shall** send it as their own message and act on the artifact that suggestion belongs to, whatever the panel is showing at the time, so a memo's "Make it shorter" shortens the memo and never the redline that was opened after it.
- Status: decided; open: q.chat-turn-a-typed-instruction-acts-on-which-output.
- Example chat-turn.press-a-suggestion.x.a-memo-suggestion-after-the-redline-was-opened: Given a memo was written from an NDA, and the reply offers "Make it shorter" under the memo's card; the lawyer then presses the redline card, so the panel is showing the redline and not the memo. When the lawyer presses "Make it shorter". Then the memo is shortened, because the suggestion belongs to the memo; the redline is untouched, and the panel switches to the memo so the lawyer sees what changed; read back: the memo's card reopens a shorter memo, and the redline's change list is the same length it was.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 2. Add a missing clause (kind.template-suggestion.add-a-missing-clause): the 2. Add a missing clause kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.add-a-missing-clause](../part-3-templates/kinds-template-suggestion.md).
- 5. Add a missing field (kind.template-suggestion.add-a-missing-field): the 5. Add a missing field kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.add-a-missing-field](../part-3-templates/kinds-template-suggestion.md).
- 1. Fix a drafting mistake (kind.template-suggestion.fix-a-drafting-mistake): the 1. Fix a drafting mistake kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.fix-a-drafting-mistake](../part-3-templates/kinds-template-suggestion.md).
- 4. Improve a weak clause (kind.template-suggestion.improve-a-weak-clause): the 4. Improve a weak clause kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.improve-a-weak-clause](../part-3-templates/kinds-template-suggestion.md).
- 8. Simplify wording (kind.template-suggestion.simplify-wording): the 8. Simplify wording kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.simplify-wording](../part-3-templates/kinds-template-suggestion.md).
- 7. Tidy fields (kind.template-suggestion.tidy-fields): the 7. Tidy fields kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.tidy-fields](../part-3-templates/kinds-template-suggestion.md).
- 6. Turn written text into a field (kind.template-suggestion.turn-text-into-a-field): the 6. Turn written text into a field kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.turn-text-into-a-field](../part-3-templates/kinds-template-suggestion.md).
- 3. Update for a change in the law (kind.template-suggestion.update-for-the-law): the 3. Update for a change in the law kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.update-for-the-law](../part-3-templates/kinds-template-suggestion.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a follow-up makes no record of its own.
- **deleted-link**: [q.chat-turn-a-typed-instruction-acts-on-which-output](../part-1-chat/chat-turn/00-about.md). Open question: chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about settles a pressed suggestion. A typed instruction such as "make it shorter" is not settled. In the shared Chat prototype it acts on the output open in the panel, or on the newest output whose name it uses ("the issues list"). A memo's chat works only while the memo is open, and a summary's while the summary or its contract is open. The PM's first prototype issue is that acting on whatever the panel shows went wrong for suggestions. Which output does a typed instruction act on?
- **empty-input**: [q.chat-turn-every-reply-offers-follow-ups](../part-1-chat/chat-turn/00-about.md). Open question: chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts says every reply outside the template flows ends with two to six suggestions. In the shared Chat prototype a reply with nothing to work on has none: a redline with no changes, a comparison of two versions that are the same, and a reply that only asks a question. Which holds for those replies? The template flows are settled apart, by the Templates request: up to three, and none rather than filler when Clavia has just asked a question, its last step failed or nothing is worth suggesting (conv.template-drafting.r.up-to-three-suggestions, conv.template-drafting.r.none-rather-than-filler), whatever this question's answer.
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **outside**: n/a, it sends a message inside the app.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-turn-a-typed-instruction-acts-on-which-output](../part-1-chat/chat-turn/00-about.md) (two-way door, open): chat-turn.press-a-suggestion.r.a-suggestion-carries-the-thing-it-is-about settles a pressed suggestion. A typed instruction such as "make it shorter" is not settled. In the shared Chat prototype it acts on the output open in the panel, or on the newest output whose name it uses ("the issues list"). A memo's chat works only while the memo is open, and a summary's while the summary or its contract is open. The PM's first prototype issue is that acting on whatever the panel shows went wrong for suggestions. Which output does a typed instruction act on? If no answer: the output its words name; when they name none, the output the last reply was about, whatever the panel shows.
- [q.chat-turn-every-reply-offers-follow-ups](../part-1-chat/chat-turn/00-about.md) (two-way door, open): chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts says every reply outside the template flows ends with two to six suggestions. In the shared Chat prototype a reply with nothing to work on has none: a redline with no changes, a comparison of two versions that are the same, and a reply that only asks a question. Which holds for those replies? The template flows are settled apart, by the Templates request: up to three, and none rather than filler when Clavia has just asked a question, its last step failed or nothing is worth suggesting (conv.template-drafting.r.up-to-three-suggestions, conv.template-drafting.r.none-rather-than-filler), whatever this question's answer. If no answer: the Chat PRD: every reply outside the template flows offers two to six follow-ups, even with nothing to change.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

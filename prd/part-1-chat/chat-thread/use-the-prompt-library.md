---
id: chat-thread.use-the-prompt-library
kind: action
thing: chat-thread
verb: domain
title: Use, keep, share or delete a prompt in the prompt library
feature: feat.chat-composer.scope.prompt-library
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.composer.prompts]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: [chat-thread.compose-an-ask.t.who-has-access -> chat-thread.use-the-prompt-library.t.who-has-access, chat-thread.compose-an-ask.t.nobody-yet -> chat-thread.use-the-prompt-library.t.nobody-yet, chat-thread.compose-an-ask.t.house-delete -> chat-thread.use-the-prompt-library.t.house-delete, chat-thread.compose-an-ask.r.using-a-prompt-selects-its-first-placeholder -> chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, chat-thread.compose-an-ask.r.editing-a-house-prompt-makes-the-persons-own-copy -> chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy, chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit -> chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit, chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete -> chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete, chat-thread.compose-an-ask.r.the-save-offer-comes-after-sending-and-once -> chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once, chat-thread.compose-an-ask.r.a-shared-copy-replaces-the-house-prompt-for-its-readers -> chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers, chat-thread.compose-an-ask.r.a-shared-prompt-says-what-the-reader-could-not-reach -> chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach, chat-thread.compose-an-ask.x.a-prompt-opens-with-its-first-blank-selected -> chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected, chat-thread.compose-an-ask.x.a-house-prompt-is-edited-into-a-copy -> chat-thread.use-the-prompt-library.x.a-house-prompt-is-edited-into-a-copy, chat-thread.compose-an-ask.x.a-reader-may-use-a-shared-prompt-and-not-change-it -> chat-thread.use-the-prompt-library.x.a-reader-may-use-a-shared-prompt-and-not-change-it, chat-thread.compose-an-ask.x.return-does-not-delete-a-prompt -> chat-thread.use-the-prompt-library.x.return-does-not-delete-a-prompt, chat-thread.compose-an-ask.x.a-short-message-gets-no-offer -> chat-thread.use-the-prompt-library.x.a-short-message-gets-no-offer, chat-thread.compose-an-ask.x.a-juniors-copy-becomes-the-firms-prompt -> chat-thread.use-the-prompt-library.x.a-juniors-copy-becomes-the-firms-prompt, chat-thread.compose-an-ask.x.a-reader-is-told-what-the-prompt-could-not-reach -> chat-thread.use-the-prompt-library.x.a-reader-is-told-what-the-prompt-could-not-reach, chat-thread.compose-an-ask.k.who-may -> chat-thread.use-the-prompt-library.k.who-may, chat-thread.compose-an-ask.k.same-time -> chat-thread.use-the-prompt-library.k.same-time, chat-thread.compose-an-ask.k.copy -> chat-thread.use-the-prompt-library.k.copy, chat-thread.compose-an-ask.k.outside-must-not-hold -> chat-thread.use-the-prompt-library.k.outside-must-not-hold, chat-thread.compose-an-ask.k.changed-while-open -> chat-thread.use-the-prompt-library.k.changed-while-open, chat-thread.compose-an-ask.k.server-check -> chat-thread.use-the-prompt-library.k.server-check, chat-thread.compose-an-ask.k.confirm-first -> chat-thread.use-the-prompt-library.k.confirm-first, chat-thread.compose-an-ask.k.part-done -> chat-thread.use-the-prompt-library.k.part-done, chat-thread.compose-an-ask~chat-turn.s.running -> chat-thread.use-the-prompt-library~chat-turn.s.running]
---

# Use, keep, share or delete a prompt in the prompt library

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-use-the-prompt-library.md](../../answers/chat-thread-use-the-prompt-library.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Opening Prompts to reuse a prompt, and keeping, editing, sharing or deleting one, including the offer to keep a sent message as a prompt.

The biggest part of chat-thread.compose-an-ask, split from it on 2026-11-29 (chg.2026-11-29.split-compose-an-ask): seven rules, their examples, eight case rows, the part-way row and the three screen text rows moved whole under new ids. The source is the PM's PRD of 2026-11-28 and her answers of the same day; a prompt is one record with an audience, and nothing builds it yet.

## 2. Rules

#### chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line; a pinned row **shall** always show its pin, filled, at its right, and Edit, Delete and Pin **shall** show on the row the pointer is on, on the row the keyboard is inside, and on the row the keyboard has moved to, as the prototype draws them, with the room for the pin held for it; a pin or an unpin **shall** be remembered and confirmed with a toast.

```rule
id: chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-01.the-prompt-row-buttons-match-the-prototype
questions: []
examples: [chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected]
proofs: [proof.library-a-pinned-prompt-fills-the-box-and-selects-its-first-placeholder]
sources:
  - pm:engineering-2026-12-01-lb-1754.md "a pinned prompt's row always shows its solid pin on the right, without hover"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Using a prompt fills the box, closes the library and selects the first [placeholder]."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Pinned prompts sit above a divider and the rest below it."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Pin and unpin are remembered and confirmed with a toast."
  - pm:engineering-2026-12-01-lb-1753.md "the Prompts row's Edit, Delete and Pin buttons match the prototype exactly"
  - proto:chat-input-v1/chat-input.html "#plmenu .pr:hover .acts,#plmenu .pr.k .acts{visibility:visible}"
  - proto:chat-input-v1/chat-input.html "pinned{visibility:visible;color:var(--ink-2)!important}"
  - proto:chat-input-v1/chat-input.html "#plmenu .pr:has(.pinned) .t1{padding-right:30px}"
```

**Remembered where is the open part.** A pin is per person and outlives one sitting, which the prototype cannot do at all, and that is the same door as the rest of the library: q.chat-composer-what-a-saved-prompt-is-stored-as.

#### chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy · Editing one of the firm's prompts saves the person's own copy in its place
**When** a person edits a house prompt — one the firm ships rather than one they wrote — **the system shall** save their edit as their own copy and show it in that prompt's place for them, leaving the firm's prompt as it is for everybody else. A prompt is saved only with a name (chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name).

```rule
id: chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy
ears: event
uses: []
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.use-the-prompt-library.x.a-house-prompt-is-edited-into-a-copy]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Editing a built-in (house) prompt saves the user's own copy in its place."
```

**The copy can end up wearing the firm's name.** Share that copy with everyone and two rows read alike, one of them somebody else's edit of a house prompt. The PRD named this as a known gap in its own words, and the PM settled it on 2026-11-28 under dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches: the copy replaces the firm's prompt for everybody it reaches, which chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers carries.

#### chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit · A prompt is Only me, Restricted or Everyone, and nobody it reaches may edit it or reach it by a link
**The system shall** give every prompt one of three scopes — Only me, which is the default; Restricted to named people; or Everyone at the workspace — set from a row inside the prompt's own window rather than a window stacked on it. **The system shall** show, for Restricted, a Who has access list naming the Owner and each person by name and email, with no Can use label and a remove beside each, **and shall** keep that list when the scope goes back to Only me. **The system shall not** let anybody a prompt is shared with edit it, and **shall not** offer a link to anybody outside the firm.

```rule
id: chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-28.a-prompt-is-one-record-with-an-audience
questions: [q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to, q.chat-composer-what-a-saved-prompt-is-stored-as, q.chat-composer-who-has-access-rows]
examples: [chat-thread.use-the-prompt-library.x.a-reader-may-use-a-shared-prompt-and-not-change-it]
proofs: []
sources:
  - pm:answers.md "OK"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Options: Only me (the default), Restricted (named people), Everyone at the workspace."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "No link sharing, and no edit rights for others."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Switching back to Only me keeps the Restricted list."
```

**Settled on 2026-11-28, and still not built.** A prompt is one record with an audience (dec.2026-11-28.a-prompt-is-one-record-with-an-audience), so there is something for a scope to be written on and a server to check it against. Nothing checks it yet: the prototype keeps no record, and the thing page the record now needs is owed (f.2026-11-28-the-prompt-thing-page-is-owed). One consequence of one record rather than a copy each: the owner's later edits reach everybody it is shared with, so a prompt a reader relies on can change under them. **What a shared prompt does not carry is the trap.** Sharing it shares the words, not the playbooks, matters or documents the words name, so a reader runs it with their own permissions and parts of it quietly do nothing — and the PRD says the UI does not tell them. Whether it should is q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to.

#### chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete · The delete card names the prompt, focuses Cancel, and no key confirms it
**When** a person asks to delete a prompt, **the system shall** show a card of its own naming that prompt, with focus on Cancel, **and shall** word it differently for the person's own prompt, which goes for good, and for a house prompt, which goes for that person only. **The system shall not** let any key confirm the delete: Escape **shall** cancel, Return **shall** do nothing, and a click on the backdrop **shall** cancel. **When** the delete is taken, **the system shall** confirm it with a toast. The card's words **shall** be the prototype's: the title Delete “<name>”?, the body It goes off your shelf for good. This cannot be undone. for the person's own prompt and It goes off your shelf. It stays with everyone else. for a house prompt, the buttons Cancel and a red Delete prompt, and the toast “<name>” removed from your prompts. (chat-thread.use-the-prompt-library.t.own-delete, chat-thread.use-the-prompt-library.t.house-delete).

```rule
id: chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete
ears: complex
uses: []
cases: []
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-delete-card-words]
examples: [chat-thread.use-the-prompt-library.x.return-does-not-delete-a-prompt]
proofs: []
sources:
  - pm:answers.md "same as protoytype"
  - proto:chat-input-v1/chat-input.html "It goes off your shelf. It stays with everyone else."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Cancel has focus by default. No key confirms the delete: Escape cancels and Return does nothing."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Its wording differs for the user's own prompts (permanent) and house prompts (removed only for the user)."
```

**This is the one keyboard decision here that cannot be taken back.** Everywhere else in the feature Return commits and Escape steps back; on this card Return is deliberately inert, because the thing behind it is a permanent delete of the person's own writing.

#### chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new
**While** the person is writing, **the system shall not** put a save control beside Send, and **shall not** signal anything beyond the Save as prompt button after Improve Prompt (chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words). **When** a message is sent, **the system shall** fade in a small grey offer to keep it as a prompt under that message, with a dismiss beside it, **only** for the first message in the session of at least 22 characters and at least 4 words that is not already in the library. **When** the person accepts, **the system shall** open the create window with that message filled in. **When** the person accepts the offer, **the system shall** retire it for good. **When** the person dismisses it, **the system shall** offer it again after three weeks, on the next message that passes the same two tests, and **shall** go on doing so until it is accepted.

```rule
id: chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.use-the-prompt-library.x.a-short-message-gets-no-offer]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "It appears once per session, on the first message of at least 22 characters and 4 words that isn't already in the library."
  - pm:answers.md "it comes back after a few weeks, as the PRD suggests; she named no exact interval, so the book carries three weeks as a default and the figure stays hers to set"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "No save button next to Send, and nothing signals while the user types."
```

**It no longer fires only once.** The PRD retired the offer on a dismissal as well as on an acceptance, and the PM had written her own worry about that into it: the offer is the only thing in the product that tells a person prompts can be saved, so a reflex dismissal hid the library for ever. On 2026-11-28 she took her own suggestion and it now comes back. **Three weeks is this book's number, not hers** — she said "a few weeks" and named no figure, so the rule carries three so that there is something to build to, and the figure is hers to set whenever she wants to.

#### chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers · A shared copy of a house prompt replaces the firm's prompt for everybody it reaches, and nobody is gated from doing it
**When** a person shares their edited copy of a house prompt beyond Only me, **the system shall** show that copy in the firm's prompt's place in the library of every person it reaches, so no library ever holds two rows of one name, **and shall not** test who the sharer is: any signed-in person may do it, whatever their side or level (chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library), and the last share to go out is the one everybody sees.

```rule
id: chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers
ears: event
uses: []
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-12-01.prompts-are-for-every-signed-in-person
questions: [q.chat-composer-a-shared-name-clashes-with-the-house-prompt, q.chat-composer-who-may-replace-a-house-prompt-for-everyone, q.chat-composer-prompts-for-every-signed-in-person]
examples: [chat-thread.use-the-prompt-library.x.a-juniors-copy-becomes-the-firms-prompt]
proofs: []
sources:
  - pm:answers.md "a shared copy replaces the house prompt in the library of anyone it reaches, so there are never two rows with one name"
  - pm:answers.md "any role can create and edit prompts: no gate on replacing, so any legal person's shared copy replaces the house prompt for everyone it reaches and the last share wins"
  - pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user"
```

**Since 2026-12-01 the sharer may be anyone signed in** (dec.2026-12-01.prompts-are-for-every-signed-in-person). The PM's answer said "any role"; the book had read it as any legal role, because the library was the legal side's. Harshal Kotti, for the PM team, gave the library to every signed-in person, so a requester's shared copy of a house prompt replaces it too.

**Both halves are the PM's, chosen against the recommendation, and a reader should see what they mean together.** She was asked each separately on 2026-11-28 and shown the consequence in those words both times. A Legal Junior may edit the firm's NDA prompt, share it to Everyone at the workspace, and it becomes the firm's prompt for every reader — with nobody's approval, no record of whose edit it was on the row, and no way for the firm to put its own back except by sharing over it. The recommendation was to gate the replacement to a Legal Admin and let anybody else's copy sit alongside; she declined. This is deliberate, and it is written plainly here so the devs build it knowing rather than query it as a mistake.

#### chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach · A reply to a shared prompt names what the reader could not open, and why
**When** a reply is given to a prompt somebody else shared, and the prompt named a playbook, a matter or a document the reader may not open, **the system shall** name in the reply what it could not reach and why, so the reader can tell an answer that ran thin from one that was blocked, **and shall not** widen what they may read: their own permissions still decide, as they do everywhere.

```rule
id: chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach
ears: event
uses: []
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.use-the-prompt-library.x.a-reader-is-told-what-the-prompt-could-not-reach]
proofs: []
sources:
  - pm:answers.md "say it when they run it: the reply names what was skipped and why, so a reader of a shared prompt can tell a thin answer from a blocked one"
```

**Sharing a prompt shares the words and nothing else.** Whatever the words name is still reached as the reader, not as the owner — the PM's ruling of 2026-11-18 that every read uses the signed-in person's own permissions, which this rule leaves exactly as it was. What changes is that the gap is said out loud instead of leaving a thin answer looking like a whole one. The PRD had named the silence as a known gap in its own words.

#### chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words · Save as prompt shows after Improve Prompt once the box holds 20 characters, and opens New prompt with the box's words
**Where** the box is the one Clavia's agent answers in and its bar is not docked under a conversation, **the system shall** show Save as prompt after Improve Prompt once the box holds 20 characters or more, counted after trimming, **and shall** hide it while the box's words, trimmed, are already the body of a prompt in the person's library. **While** the person is typing, **the system shall** keep the button as it was, shown or hidden, **and shall** show or hide it only once the typing rests and the library check answers; below 20 characters it hides at once. **The system shall not** show it on the docked bar. **When** the person presses it, **the system shall** open the prompt window as New prompt with the box's words as its body.

```rule
id: chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-save-as-prompt-button, q.chat-composer-bar-labels, q.chat-composer-save-as-prompt-stays-while-typing]
remembers: whether the button is shown, kept in the open box, until the typing rests and the library check answers, or the page reloads
examples: [chat-thread.use-the-prompt-library.x.save-as-prompt-opens-new-prompt]
proofs: []
sources:
  - pm:answers.md "12 ok , also add in prd"
  - pm:answers.md "once it becomes visible, it should remain visible. It should only hide, unhide when I stop typing"
  - pm:answers.md "the + reads Add files and the @ control reads Add context"
  - proto:chat-input-v1/chat-input.html "Save as prompt"
```

**Twenty is the prototype's number, which the answer took as it stands.** The PM's PRD had said no save button at all while the person types; q.chat-composer-bar-labels and q.chat-composer-save-as-prompt-button changed that on 2026-11-30.

#### chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name · Create and Save stay greyed until the Name holds text, and no name is made up
**While** the prompt window's Name holds no text but spaces, **the system shall** keep Create (New prompt) or Save (Edit prompt) greyed, **and shall not** make up a name. **When** Write with AI or Edit with AI fills the prompt, **the system shall not** fill or suggest the Name: the person types it.

```rule
id: chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name
ears: state
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-a-prompt-needs-a-name, q.chat-composer-write-with-ai-fills-the-name]
examples: [chat-thread.use-the-prompt-library.x.save-as-prompt-opens-new-prompt, chat-thread.use-the-prompt-library.x.a-house-prompt-is-edited-into-a-copy]
proofs: []
sources:
  - pm:answers.md "save button disabled if name not given"
  - pm:answers.md "no"
  - fe:clavia/chat/prompts/PromptEditor.tsx "Write with AI never fills it"
```

**This replaces the PRD's line that a blank name takes the first sentence.** **Write with AI fills no Name either** (q.chat-composer-write-with-ai-fills-the-name, 2026-11-30): for a few hours that day it filled an empty Name from what was asked, and Harshal Kotti, for the PM team, took that back. chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy carried that line until 2026-11-30.

#### chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing · One prompt window creates and edits, its share control turns the same window over, and Escape steps back
**When** the prompt window opens, **the system shall** title it New prompt or Edit prompt, with a borderless Name, the prompt in a box with Write with AI (empty body) or Edit with AI (body with text) at its foot, and a foot holding the share control (the scope, Only me to begin with, and a chevron), Cancel and Create or Save. **While** Write with AI or Edit with AI works, **the system shall** show that box the same working look the chat box shows (chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why): a thin blue line with a soft glow sweeping along the foot of the prompt box and the prompt's words shimmering, and **when** the written prompt lands **the system shall** wash over the words once; under reduced motion it **shall** show none of the three (dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation). **When** the person presses the share control, **the system shall** turn the same window to Who can use this prompt? with Only me, Restricted and Everyone at <the workspace>; **when** they pick Restricted, **the system shall** turn it to the people screen, with Add people by name or email, a Who has access list that starts with the owner's row, and, while nobody is added, Only you can use this prompt for now. Add the people who should have it. **When** the person presses Escape, **the system shall** step back one screen at a time before it closes the window, and Cmd+Return **shall** save from the first screen.

```rule
id: chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation
questions: [q.chat-composer-who-has-access-rows]
examples: [chat-thread.use-the-prompt-library.x.save-as-prompt-opens-new-prompt]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "A single row in the prompt window shows the scope and a summary. Opening it changes the same window rather than stacking a new one."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Cmd+Return saves. Escape steps back one screen at a time. The button reads Create or Save depending on the mode."
  - proto:chat-input-v1/chat-input.html "Who can use this prompt?"
  - proto:chat-input-v1/chat-input.html "Add people by name or email"
  - proto:chat-input-v1/chat-input.html "cmpshim"
  - proto:chat-input-v1/chat-input.html "cmpink"
```

**The words are the prototype's; what they do is the PM's PRD.** The screen text is in section 7.

**The prompt window's working look is the chat box's own, reused rather than drawn again.** The AI button here does the rewrite Improve Prompt does (chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose), and the chat box already answers that wait with the prototype's ink, its shimmer and its one wash (chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why), so this window shows the same animation rather than a second copy of it. Harshal Kotti decided it for engineering on 2026-12-01, on Atlas LB-1759: the same colours, thickness, glow, speed, easing and timing, and none of it under reduced motion (dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation, a two-way door).

#### chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast · A create, a save, a pin, an unpin and Write or Edit with AI each say so in a toast
**When** a prompt is created, saved, pinned or unpinned, or Write with AI or Edit with AI finishes, **the system shall** show a toast: Prompt created., Prompt saved., Pinned to the top., Unpinned., Prompt written and Prompt updated, in that order.

```rule
id: chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-prompt-toasts]
examples: [chat-thread.use-the-prompt-library.x.save-as-prompt-opens-new-prompt]
proofs: []
sources:
  - pm:answers.md "same as prototype"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Pin and unpin are remembered and confirmed with a toast."
  - proto:chat-input-v1/chat-input.html "Pinned to the top."
```

#### chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library · Prompts, Save as prompt and the save offer are offered to every signed-in person, and no prompt call refuses a person for their side
**Where** a box shows Prompts, Save as prompt or the save offer, **the system shall** offer them to every signed-in person, on the legal side or not, **and shall not** hide them from a person because they are not on the legal side. **When** a signed-in person lists, saves, pins or deletes a prompt, or the save offer is read or retired for them, **the system shall not** refuse the call because of the person's side or level; it still refuses a person who is not signed in, and an edit or a delete of a prompt the person does not own (chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit).

```rule
id: chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library
ears: complex
uses: [screen.composer.prompts, screen.composer.save-as-prompt]
cases: [who-may, server-check]
states: []
level: main
status: decided
decision: dec.2026-12-01.prompts-are-for-every-signed-in-person
questions: [q.chat-composer-prompts-for-every-signed-in-person]
examples: [chat-thread.use-the-prompt-library.x.a-requester-saves-and-uses-a-prompt]
proofs: []
sources:
  - pm:answers.md "any role can create and edit prompts"
  - pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user, and the server list stops refusing non-legal users"
```

**This was a book error, fixed on 2026-12-01.** Until then this page's who_may gave the library to the legal side only, with no PM source, and the build followed it: the screen hid Prompts and the offer from a Non-Legal person, and every prompt call answered NOT_ALLOWED. prd-work/findings/part-1-chat.md says which step should have caught it.

## 3. Examples

```example
id: chat-thread.use-the-prompt-library.x.save-as-prompt-opens-new-prompt
rules: [chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words, chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name, chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing, chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast]
case: empty-input
states: []
given:
  - Grace is on New Chat with an empty box, and no prompt in her library has the words she is about to type
when: she types "Check the Acme MSA for termination", presses Save as prompt, presses Only me, picks Restricted, presses Escape twice, types the name Acme termination and presses Create
then:
  - Save as prompt was not on the bar until her words reached 20 characters, and then it sat after Improve Prompt
  - the window was titled New prompt, its body held her words, and Create stayed greyed while the Name was empty
  - Only me turned the same window to Who can use this prompt?, and Restricted turned it to the people screen, which said Only you can use this prompt for now. Add the people who should have it.
  - each Escape stepped back one screen, and the window stayed open on New prompt
  - Create saved it and the toast read Prompt created.; with the same words in the box, Save as prompt is hidden now
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected
rules: [chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder]
case: none
states: []
given:
  - Grace has a pinned prompt whose first line names a placeholder for the counterparty
when: she opens Prompts and clicks that row
then:
  - the pinned prompt sat above the divider, the rest below it
  - its row showed its pin, filled, at its right, with no pointer on it
  - the box fills with the prompt, the library closes, and the first placeholder is selected so her next keystroke replaces it
  - had the pointer been on the row instead, edit, delete and pin would have shown on it, on the row the keyboard is inside just the same, and on the row the keyboard has moved to even with the pointer elsewhere, and the pinned prompt's pin stays in sight while its row is not hovered
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.a-house-prompt-is-edited-into-a-copy
rules: [chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy, chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name]
case: none
states: []
given:
  - the firm ships a house prompt for an NDA review, and Tom has never edited it
when: Tom edits it, clears its name, and saves
then:
  - his edit is saved as his own copy and shows in that prompt's place for him
  - the firm's prompt is unchanged for everybody else
  - while the name was blank Save stayed greyed, so he typed a name before saving
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.a-reader-may-use-a-shared-prompt-and-not-change-it
rules: [chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit]
case: who-may
states: []
given:
  - Grace owns a prompt, and it starts at Only me
when: she opens its sharing row, picks Restricted, adds Tom, then switches back to Only me, then opens it again
then:
  - the sharing screens change the same window rather than stacking new ones, and the draft is never lost
  - the Who has access list named Grace as Owner and showed Tom by his name and email, with a remove and no Can use label
  - switching to Only me kept Tom on the Restricted list, so picking Restricted again still has him
  - Tom may use the prompt and may not edit it, and no link to it exists for anyone outside the firm
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.return-does-not-delete-a-prompt
rules: [chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete]
case: none
states: []
given:
  - Grace owns a prompt called Acme renewal check, and Tom is looking at a house prompt
when: Grace asks to delete hers and presses Return, then Escape; and Tom asks to delete the house one and reads the card
then:
  - the card names Acme renewal check, focus is on Cancel, the Return does nothing, and the Escape cancels
  - clicking the backdrop would have cancelled too
  - Grace's card reads Delete “Acme renewal check”? and It goes off your shelf for good. This cannot be undone., with Cancel and a red Delete prompt
  - Tom's card reads It goes off your shelf. It stays with everyone else.
  - once a delete is really taken, the toast reads “Acme renewal check” removed from your prompts.
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.a-short-message-gets-no-offer
rules: [chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once]
case: none
states: [chat-turn.s.running]
given:
  - Grace has just opened Clavia, and nothing in her library matches what she is about to write
when: she sends thanks, then sends a four-line question about the Acme renewal, then sends another long question
then:
  - nothing beside Send offered to save a prompt while she typed; only Save as prompt, after Improve Prompt, showed once her words reached 20 characters
  - thanks got no offer: it is under 22 characters and under 4 words
  - the Acme question got the grey offer under her own message, with a dismiss beside it, and it was drawn while Clavia was still writing its reply — the offer waits for the send, not for the reply to land, and the running reply goes on drawing into its own position untouched
  - she dismissed it, and the second long question got no offer; the offer comes back three weeks later, on the next message that passes the same two tests, and goes on coming back until she accepts it
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.a-juniors-copy-becomes-the-firms-prompt
rules: [chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers]
case: who-may
states: []
given:
  - the firm ships a house prompt called NDA first pass, and Priya holds the Legal access and Junior level roles
when: Priya edits it, keeps its name, sets its scope to Everyone at the workspace, and saves
then:
  - her copy shows in the firm's prompt's place for everybody in the workspace, and no library holds two rows called NDA first pass
  - nothing refused her: being a Junior is not tested, and no admin was asked
  - had Tom then shared his own edit of the same house prompt, his would be the one everybody saw instead
  - the firm cannot put its own back except by sharing over it again
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.a-reader-is-told-what-the-prompt-could-not-reach
rules: [chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach]
case: who-may
states: []
given:
  - Grace shared a prompt with Tom that names the Acme playbook and the Acme matter, and Tom may open the matter but not the playbook
when: Tom uses the prompt and sends it
then:
  - the reply answers from the matter, and names the Acme playbook as something it could not open for him
  - nothing from the playbook reaches him: his own permissions still decide
  - he can tell that the answer is thin because he lacks access, not because there was nothing to find
proof: none
```

```example
id: chat-thread.use-the-prompt-library.x.a-requester-saves-and-uses-a-prompt
rules: [chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library]
case: who-may
states: []
given:
  - Priya (actor.requester, Non-Legal Juniors) opens New Chat; she has no prompts of her own
when: she types "Summarise the key dates in this agreement for me", presses Save as prompt, names it "Key dates", presses Create, then opens Prompts and clicks Key dates
then:
  - Prompts shows under the box and Save as prompt shows after Improve Prompt once her words reach 20 characters, as they do for a lawyer
  - the prompt is created with the toast Prompt created., and no call answers NOT_ALLOWED
  - Prompts lists Key dates with the house prompts, and clicking it fills the box
proof: none
```

## 4. Ripple
None: this action holds no link and writes no record, so nothing can ripple. A ripple can only
exist once there is a store, which is q.chat-composer-what-a-saved-prompt-is-stored-as.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.use-the-prompt-library~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Everything this action does happens in the box below it — attaching a chip, tagging at the cursor, a rewrite, opening the library, keeping a prompt — and none of it reaches a turn, so the reply goes on drawing into its own position while the person writes the next ask over it. Two things follow and are deliberate: Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches; and the save-prompt offer under the message that started that reply is drawn as soon as the message is sent, not when the reply ends | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.use-the-prompt-library.k.who-may | who-may | chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library |
| chat-thread.use-the-prompt-library.k.same-time | same-time | n/a: nothing is stored, so two people cannot write over each other; dec.2026-11-28.a-prompt-is-one-record-with-an-audience answered q.chat-composer-what-a-saved-prompt-is-stored-as, so one record with an audience is what two writers will contend over, and this becomes a real case once that record exists |
| chat-thread.use-the-prompt-library.k.copy | copy | chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy |
| chat-thread.use-the-prompt-library.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing is sent out of the workspace by this action, and no link to a prompt exists for anybody outside the firm |
| chat-thread.use-the-prompt-library.k.changed-while-open | changed-while-open | n/a: nothing is stored, so nothing can change under an open window, and the sharing screens keep the draft while they step back and forth |
| chat-thread.use-the-prompt-library.k.server-check | server-check | chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library |
| chat-thread.use-the-prompt-library.k.confirm-first | confirm-first | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete |
| chat-thread.use-the-prompt-library.k.part-done | part-done | n/a: nothing writes, so nothing can stop half written |
| chat-thread.use-the-prompt-library.k.outside | outside | n/a: nothing leaves the workspace; a prompt is shared only inside the firm, with no link for anybody outside it |
| chat-thread.use-the-prompt-library.k.time | time | chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once |
| chat-thread.use-the-prompt-library.k.empty-input | empty-input | chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name |
| chat-thread.use-the-prompt-library.k.deleted-link | deleted-link | chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.use-the-prompt-library.t.who-has-access | screen.composer.prompt-people | each person's name and email on the Who has access list, with no Can use label (Can use until 2026-11-30; pm:answers.md "OK") | right: a person a prompt is shared with may use it and may not edit it, which the rule says and the row need not; it is one record they read, per dec.2026-11-28.a-prompt-is-one-record-with-an-audience | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | yes |
| chat-thread.use-the-prompt-library.t.nobody-yet | screen.composer.prompt-people | Only you can use this prompt for now. Add the people who should have it., when Restricted has no people on it (the PRD's Nobody yet - choose who) | right: the scope is set and the list is empty, so the prompt reaches nobody but its owner, and the line says to pick somebody rather than claiming it is shared. The list it fills is the one record's audience, per dec.2026-11-28.a-prompt-is-one-record-with-an-audience | chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | yes |
| chat-thread.use-the-prompt-library.t.house-delete | screen.composer.prompt-delete | It goes off your shelf. It stays with everyone else. | right, and the reason the card has two wordings: a house prompt is the firm's, so one person's delete cannot take it from everybody | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | yes |
| chat-thread.use-the-prompt-library.t.own-delete | screen.composer.prompt-delete | Delete “<name>”? over It goes off your shelf for good. This cannot be undone., with Cancel and a red Delete prompt | right: the person's own prompt is deleted for good | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | yes |
| chat-thread.use-the-prompt-library.t.delete-toast | screen.composer.prompt-delete | “<name>” removed from your prompts. | right: shown once the delete is taken | chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete | yes |
| chat-thread.use-the-prompt-library.t.toasts | screen.composer.prompt-save | Prompt created., Prompt saved., Pinned to the top., Unpinned., Prompt written, Prompt updated | right: each after the change it names | chat-thread.use-the-prompt-library.r.each-prompt-change-says-so-in-a-toast | yes |
| chat-thread.use-the-prompt-library.t.who-can-use | screen.composer.prompt-share | Who can use this prompt?, over Only me (Nobody else can see it), Restricted (Only the people you choose) and Everyone at <the workspace> (Anyone signed in to your workspace) | right: the three scopes | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | yes |

## 8. Open questions
The questions this page waits on are on [feature-chat-composer.md](../feature-chat-composer.md): what a saved prompt is stored as, the name clash a shared copy of a house prompt can make, and who may replace a house prompt for everyone.

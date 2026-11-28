---
id: chat-thread.compose-an-ask
kind: action
thing: chat-thread
verb: domain
title: Write an ask with its context, improve it, and keep it as a prompt
feature: feat.chat-composer.scope.one-bar
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.add, screen.composer.tag, screen.composer.improve, screen.composer.prompts]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Write an ask with its context, improve it, and keep it as a prompt

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-compose-an-ask.md](../../answers/chat-thread-compose-an-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Everything a person does in the ask box before they send: attaching files and sources from any origin, tagging people and resources at the cursor, having a half-written question rewritten into the five-part shape, and reaching the prompt library to reuse, keep, share or delete a prompt. It comes whole from the PM's PRD of 2026-11-28 (pm:request-2026-11-28-chat-composer-and-prompts.md), carried under dec.2026-10-27.pm-is-the-reference.

**Nothing here is stored, and nothing here calls a model.** The PRD says so in its own words: the rewrites are rule-based and all the data is mock. So no rule on this page names a stored field, a shape or a record, and every list a picker shows is written out rather than read. What a saved prompt would actually hold is q.chat-composer-what-a-saved-prompt-is-stored-as, and until it is answered no slice of this can be built past its screens.

**The PM handed it over unsigned-off.** Her last line of the overview is that the final product decisions are still the PM team's to make. The rules below are `decided` because the PRD is the reference for what is wanted, not because the team has agreed the product — ten questions on feat.chat-composer carry what it leaves open, four of them one-way.

## 2. Rules

#### chat-thread.compose-an-ask.r.the-bar-keeps-its-order-and-send-never-moves · The bar is Add, Tag, Improve Prompt, a gap, Dictate and Send, and nothing moves as the person types
**Where** the composer is drawn, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text, the mic and Send.

```rule
id: chat-thread.compose-an-ask.r.the-bar-keeps-its-order-and-send-never-moves
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-28.the-new-composer-replaces-the-old-one
questions: [q.chat-composer-replaces-the-model-picker-and-apps]
examples: [chat-thread.compose-an-ask.x.the-bar-docks-once-a-conversation-starts]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Send stays at the far right, and controls don't move while the user types."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send."
```

**Settled on 2026-11-28: this bar is the bar.** The PM replaced the old box with it and took the model picker and the Apps menu out (dec.2026-11-28.the-new-composer-replaces-the-old-one), so these six controls are all of it. chat-thread.ask.r.the-model-choice-never-reaches-the-turn and chat-thread.ask.r.the-apps-menu-connects-nothing are removed with them, and q.chat-model-picker-does-nothing is answered by the same ruling. **The order is the whole rule.** A bar whose controls shift as the box grows is a bar whose Send gets mis-pressed, which on this surface sends a half-written question. The model picker and the Apps menu the book already describes beside this box are named nowhere in the PRD, and whether this bar replaces them is q.chat-composer-replaces-the-model-picker-and-apps — a one-way door, because taking the picker out closes q.chat-model-picker-does-nothing with it.

#### chat-thread.compose-an-ask.r.every-attachment-is-the-same-chip · A file or source becomes the same chip whatever it came from, and Backspace at the start takes the last one off
**When** a person attaches anything from the Add menu — a file or folder from their disk, a document from the Repository, or a file from SharePoint, Google Drive, OneDrive or Dropbox — **the system shall** put it in the box as the same chip, with nothing on it naming which origin it came from, **and shall** show a toast with the count when several arrive at once. **When** the person presses Backspace with the cursor at the start of the box, **the system shall** remove the last chip.

```rule
id: chat-thread.compose-an-ask.r.every-attachment-is-the-same-chip
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-drive-file-and-a-repository-paper-look-alike]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Every selection lands in the box as the same chip, whatever its source."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Pressing Backspace at the start of the box removes the last attached pill."
```

**One chip is the point of the Add menu.** The person picked a place because that is where the paper was, not because they want the box to keep saying so. What the upload will accept is still open and is a cost and safety question as much as a product one: anything goes today, which the PRD names as a gap (q.chat-composer-which-file-types-upload-accepts).

#### chat-thread.compose-an-ask.r.a-group-heading-takes-the-whole-group · In the Repository picker a group heading selects or deselects its whole group, and a part-selected group shows a dash
**When** a person clicks a group heading in the Repository picker, **the system shall** select every document in that group, or deselect every one when the group is already whole, **and shall** show a dash rather than a tick while only some of the group is selected. The confirm button **shall** stay dead until something is selected and **shall** name the count once more than one is. A search **shall** match a document's name, its counterparty and its type, and **shall** show a flat list of what it found; **if** nothing matches, **then the system shall** say so in different words from an empty repository.

```rule
id: chat-thread.compose-an-ask.r.a-group-heading-takes-the-whole-group
ears: complex
uses: []
cases: []
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-counterpartys-whole-file-in-one-click]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Clicking a group heading selects or deselects the whole group. A partly selected group shows a dash rather than a tick."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "The confirm button is disabled until something is selected"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Searching matches name, counterparty and type, and shows a flat list of results."
```

#### chat-thread.compose-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out · Typing @ opens a menu at the cursor whose first rows are the people in this thread, and Agents and Skills are not in it
**When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing the people in the current thread first and then two items per resource kind under a heading each, with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the source picker. **The system shall not** list Agents, Skills or Projects, each of which has its own way in. **When** the person chooses an item, **the system shall** replace the @ text with a tag.

```rule
id: chat-thread.compose-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-skills-left-out-against-the-skill-chip]
examples: [chat-thread.compose-an-ask.x.a-tag-replaces-what-was-typed]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Typing @ opens a menu at the cursor, opening downward and kept on screen."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "People in the current thread come first, then two items per resource kind under headings. Agents and Skills are left out."
```

**Leaving Skills out collides with what the ask already does.** chat-thread.ask.r.a-picked-skill-is-loaded carries a skill as its own chip whose id travels with the message, and feat.chat-ask.scope.pills-are-only-words names it as the one chip that is not decoration. So one page says a skill is not offered here and another says a skill is the only thing here that is really read. Which stands is q.chat-composer-skills-left-out-against-the-skill-chip, and it is written as a collision rather than smoothed over.

#### chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why · Improve Prompt is never disabled, and when it can do nothing it shakes and says so
**Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, **then the system shall** shake the icon and say the prompt is already as clear as Clavia can make it; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.

```rule
id: chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.an-empty-box-is-told-to-write-first]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Never disabled."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Shortcuts: Cmd+J runs it. Cmd+Z straight afterwards restores the original text."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "While it runs: the icon shows a working state, a progress line runs under the box, and the box is read-only."
```

**A control that is never disabled has to earn it by explaining itself.** The usual way to say nothing can be done is to grey the button; the PRD takes the other road, so each of the three nothing-to-do cases has its own answer, and one of them is deliberately silent. What a real rewrite costs is open: the prototype's are rule-based and free, and the real ones read text the person can make as long as they like (q.chat-composer-cost-in-numbers).

#### chat-thread.compose-an-ask.r.a-rewrite-is-five-parts-as-prose · A rewrite is context, legal task, audience, instructions and output format, written as prose with no headers
**When** Improve Prompt rewrites a prompt, or Write with AI builds one from a description, **the system shall** produce the same five parts in the same order — context, the legal task, the audience, the instructions, the output format — as prose, with none of the five named on screen as a header.

```rule
id: chat-thread.compose-an-ask.r.a-rewrite-is-five-parts-as-prose
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-rough-line-becomes-five-parts]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "The rewrite follows a five-part structure, written as prose with no visible headers: context, legal task, audience, instructions, output format."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Writing from empty builds a full five-part prompt from the user's description."
```

#### chat-thread.compose-an-ask.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line, with edit, delete and pin appearing on hover; a pin or an unpin **shall** be remembered and confirmed with a toast.

```rule
id: chat-thread.compose-an-ask.r.using-a-prompt-selects-its-first-placeholder
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-prompt-opens-with-its-first-blank-selected]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Using a prompt fills the box, closes the library and selects the first [placeholder]."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Pinned prompts sit above a divider and the rest below it."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Pin and unpin are remembered and confirmed with a toast."
```

**Remembered where is the open part.** A pin is per person and outlives one sitting, which the prototype cannot do at all, and that is the same door as the rest of the library: q.chat-composer-what-a-saved-prompt-is-stored-as.

#### chat-thread.compose-an-ask.r.editing-a-house-prompt-makes-the-persons-own-copy · Editing one of the firm's prompts saves the person's own copy in its place
**When** a person edits a house prompt — one the firm ships rather than one they wrote — **the system shall** save their edit as their own copy and show it in that prompt's place for them, leaving the firm's prompt as it is for everybody else. A prompt saved with a blank name **shall** be named after its first sentence.

```rule
id: chat-thread.compose-an-ask.r.editing-a-house-prompt-makes-the-persons-own-copy
ears: event
uses: []
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-house-prompt-is-edited-into-a-copy]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Editing a built-in (house) prompt saves the user's own copy in its place."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "If it's left blank, the prompt is named after its first sentence."
```

**The copy can end up wearing the firm's name.** Share that copy with everyone and two rows read alike, one of them somebody else's edit of a house prompt. The PRD named this as a known gap in its own words, and the PM settled it on 2026-11-28 under dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches: the copy replaces the firm's prompt for everybody it reaches, which chat-thread.compose-an-ask.r.a-shared-copy-replaces-the-house-prompt-for-its-readers carries.

#### chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit · A prompt is Only me, Restricted or Everyone, and nobody it reaches may edit it or reach it by a link
**The system shall** give every prompt one of three scopes — Only me, which is the default; Restricted to named people; or Everyone at the workspace — set from a row inside the prompt's own window rather than a window stacked on it. **The system shall** show, for Restricted, a Who has access list naming the Owner and each person as Can use, with a remove beside each, **and shall** keep that list when the scope goes back to Only me. **The system shall not** let anybody a prompt is shared with edit it, and **shall not** offer a link to anybody outside the firm.

```rule
id: chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-28.a-prompt-is-one-record-with-an-audience
questions: [q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to, q.chat-composer-what-a-saved-prompt-is-stored-as]
examples: [chat-thread.compose-an-ask.x.a-reader-may-use-a-shared-prompt-and-not-change-it]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Options: Only me (the default), Restricted (named people), Everyone at the workspace."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "No link sharing, and no edit rights for others."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Switching back to Only me keeps the Restricted list."
```

**Settled on 2026-11-28, and still not built.** A prompt is one record with an audience (dec.2026-11-28.a-prompt-is-one-record-with-an-audience), so there is something for a scope to be written on and a server to check it against. Nothing checks it yet: the prototype keeps no record, and the thing page the record now needs is owed (f.2026-11-28-the-prompt-thing-page-is-owed). One consequence of one record rather than a copy each: the owner's later edits reach everybody it is shared with, so a prompt a reader relies on can change under them. **What a shared prompt does not carry is the trap.** Sharing it shares the words, not the playbooks, matters or documents the words name, so a reader runs it with their own permissions and parts of it quietly do nothing — and the PRD says the UI does not tell them. Whether it should is q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to.

#### chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete · The delete card names the prompt, focuses Cancel, and no key confirms it
**When** a person asks to delete a prompt, **the system shall** show a card of its own naming that prompt, with focus on Cancel, **and shall** word it differently for the person's own prompt, which goes for good, and for a house prompt, which goes for that person only. **The system shall not** let any key confirm the delete: Escape **shall** cancel, Return **shall** do nothing, and a click on the backdrop **shall** cancel. **When** the delete is taken, **the system shall** confirm it with a toast.

```rule
id: chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete
ears: complex
uses: []
cases: []
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.return-does-not-delete-a-prompt]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Cancel has focus by default. No key confirms the delete: Escape cancels and Return does nothing."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Its wording differs for the user's own prompts (permanent) and house prompts (removed only for the user)."
```

**This is the one keyboard decision here that cannot be taken back.** Everywhere else in the feature Return commits and Escape steps back; on this card Return is deliberately inert, because the thing behind it is a permanent delete of the person's own writing.

#### chat-thread.compose-an-ask.r.the-save-offer-comes-after-sending-and-once · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new
**While** the person is writing, **the system shall not** show any way to save a prompt beside Send, and **shall not** signal anything. **When** a message is sent, **the system shall** fade in a small grey offer to keep it as a prompt under that message, with a dismiss beside it, **only** for the first message in the session of at least 22 characters and at least 4 words that is not already in the library. **When** the person accepts, **the system shall** open the create window with that message filled in. **When** the person accepts the offer, **the system shall** retire it for good. **When** the person dismisses it, **the system shall** offer it again after three weeks, on the next message that passes the same two tests, and **shall** go on doing so until it is accepted.

```rule
id: chat-thread.compose-an-ask.r.the-save-offer-comes-after-sending-and-once
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-short-message-gets-no-offer]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "It appears once per session, on the first message of at least 22 characters and 4 words that isn't already in the library."
  - pm:answers.md "it comes back after a few weeks, as the PRD suggests; she named no exact interval, so the book carries three weeks as a default and the figure stays hers to set"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "No save button next to Send, and nothing signals while the user types."
```

**It no longer fires only once.** The PRD retired the offer on a dismissal as well as on an acceptance, and the PM had written her own worry about that into it: the offer is the only thing in the product that tells a person prompts can be saved, so a reflex dismissal hid the library for ever. On 2026-11-28 she took her own suggestion and it now comes back. **Three weeks is this book's number, not hers** — she said "a few weeks" and named no figure, so the rule carries three so that there is something to build to, and the figure is hers to set whenever she wants to.

#### chat-thread.compose-an-ask.r.every-menu-opens-downward-and-every-list-takes-the-keyboard · Menus open downward and pin when space is short, Escape steps back before it closes, and every list takes the arrows, Enter and Escape
**When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward. **The system shall** narrow a list with tabs rather than filters, **shall** put All first showing a sample rather than a full inventory, and **shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.

```rule
id: chat-thread.compose-an-ask.r.every-menu-opens-downward-and-every-list-takes-the-keyboard
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-short-window-pins-the-menu-and-scrolls-it]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Menus always open downward, pinning and scrolling when space is short."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Escape steps back before it closes. Arrow keys, Enter and Escape work in every list, with no on-screen key hints."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "prefers-reduced-motion turns off all animations."
```

**Written as cross-cutting, so a page that breaks one of these is wrong rather than different.** The reduced-motion line matters more here than it looks: the feature uses motion to say that something worked — the crossfade after a rewrite, the gold flash after Write with AI — so switching motion off must leave the result visible, not silent.

#### chat-thread.compose-an-ask.r.a-shared-copy-replaces-the-house-prompt-for-its-readers · A shared copy of a house prompt replaces the firm's prompt for everybody it reaches, and nobody is gated from doing it
**When** a person shares their edited copy of a house prompt beyond Only me, **the system shall** show that copy in the firm's prompt's place in the library of every person it reaches, so no library ever holds two rows of one name, **and shall not** test who the sharer is: any person on the legal side may do it, whatever their level, and the last share to go out is the one everybody sees.

```rule
id: chat-thread.compose-an-ask.r.a-shared-copy-replaces-the-house-prompt-for-its-readers
ears: event
uses: []
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches
questions: [q.chat-composer-a-shared-name-clashes-with-the-house-prompt, q.chat-composer-who-may-replace-a-house-prompt-for-everyone]
examples: [chat-thread.compose-an-ask.x.a-juniors-copy-becomes-the-firms-prompt]
proofs: []
sources:
  - pm:answers.md "a shared copy replaces the house prompt in the library of anyone it reaches, so there are never two rows with one name"
  - pm:answers.md "any role can create and edit prompts: no gate on replacing, so any legal person's shared copy replaces the house prompt for everyone it reaches and the last share wins"
```

**Both halves are the PM's, chosen against the recommendation, and a reader should see what they mean together.** She was asked each separately on 2026-11-28 and shown the consequence in those words both times. A Legal Junior may edit the firm's NDA prompt, share it to Everyone at the workspace, and it becomes the firm's prompt for every reader — with nobody's approval, no record of whose edit it was on the row, and no way for the firm to put its own back except by sharing over it. The recommendation was to gate the replacement to a Legal Admin and let anybody else's copy sit alongside; she declined. This is deliberate, and it is written plainly here so the devs build it knowing rather than query it as a mistake.

#### chat-thread.compose-an-ask.r.a-shared-prompt-says-what-the-reader-could-not-reach · A reply to a shared prompt names what the reader could not open, and why
**When** a reply is given to a prompt somebody else shared, and the prompt named a playbook, a matter or a document the reader may not open, **the system shall** name in the reply what it could not reach and why, so the reader can tell an answer that ran thin from one that was blocked, **and shall not** widen what they may read: their own permissions still decide, as they do everywhere.

```rule
id: chat-thread.compose-an-ask.r.a-shared-prompt-says-what-the-reader-could-not-reach
ears: event
uses: []
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compose-an-ask.x.a-reader-is-told-what-the-prompt-could-not-reach]
proofs: []
sources:
  - pm:answers.md "say it when they run it: the reply names what was skipped and why, so a reader of a shared prompt can tell a thin answer from a blocked one"
```

**Sharing a prompt shares the words and nothing else.** Whatever the words name is still reached as the reader, not as the owner — the PM's ruling of 2026-11-18 that every read uses the signed-in person's own permissions, which this rule leaves exactly as it was. What changes is that the gap is said out loud instead of leaving a thin answer looking like a whole one. The PRD had named the silence as a known gap in its own words.

## 3. Examples

```example
id: chat-thread.compose-an-ask.x.the-bar-docks-once-a-conversation-starts
rules: [chat-thread.compose-an-ask.r.the-bar-keeps-its-order-and-send-never-moves]
case: none
states: []
given:
  - Grace is on the home screen with an empty box
when: she types a long question that wraps to three lines, then sends it and looks at the box again
then:
  - while she types, Add, Tag and Improve Prompt stay where they were and Send stays at the far right
  - hovering Improve Prompt tints it, and the tint stays while its menu is open
  - after the send, the box keeps the text area, the mic and Send, and Add, Improve Prompt and Prompts have moved to a line underneath
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-drive-file-and-a-repository-paper-look-alike
rules: [chat-thread.compose-an-ask.r.every-attachment-is-the-same-chip]
case: none
states: []
given:
  - Grace has the box open and nothing attached
when: she adds the Acme MSA from the Repository, then three files from Google Drive, then presses Backspace with the cursor at the start
then:
  - the MSA and the three Drive files are four chips of one shape, and none of them says where it came from
  - a toast names the count when the three arrive together
  - the Backspace takes off the last chip and leaves the other three
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-counterpartys-whole-file-in-one-click
rules: [chat-thread.compose-an-ask.r.a-group-heading-takes-the-whole-group]
case: none
states: []
given:
  - the Repository picker is open on the Counterparty tab, and Acme has nine documents
when: Grace clicks the Acme heading, then unticks one row, then searches for a word that matches nothing
then:
  - the first click selects all nine and the confirm names nine
  - after the untick the Acme heading shows a dash rather than a tick, and the confirm names eight
  - the search that matches nothing says so in words of its own, not the words an empty repository would get
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-tag-replaces-what-was-typed
rules: [chat-thread.compose-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out]
case: none
states: []
given:
  - Grace is typing in a thread that Priya and Tom are on
when: she types @pri and picks Priya from the menu
then:
  - the menu opened at the cursor, downward, with Priya and Tom above the resource headings
  - pri was mirrored as the search line at the top while she typed
  - no Agent, Skill or Project was listed anywhere in it
  - choosing Priya replaced the @pri she typed with a tag, leaving the rest of the line alone
proof: none
```

```example
id: chat-thread.compose-an-ask.x.an-empty-box-is-told-to-write-first
rules: [chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why]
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
id: chat-thread.compose-an-ask.x.a-rough-line-becomes-five-parts
rules: [chat-thread.compose-an-ask.r.a-rewrite-is-five-parts-as-prose]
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
id: chat-thread.compose-an-ask.x.a-prompt-opens-with-its-first-blank-selected
rules: [chat-thread.compose-an-ask.r.using-a-prompt-selects-its-first-placeholder]
case: none
states: []
given:
  - Grace has a pinned prompt whose first line names a placeholder for the counterparty
when: she opens Prompts and clicks that row
then:
  - the pinned prompt sat above the divider, the rest below it
  - the box fills with the prompt, the library closes, and the first placeholder is selected so her next keystroke replaces it
  - had she hovered the row instead, edit, delete and pin would have appeared on it
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-house-prompt-is-edited-into-a-copy
rules: [chat-thread.compose-an-ask.r.editing-a-house-prompt-makes-the-persons-own-copy]
case: none
states: []
given:
  - the firm ships a house prompt for an NDA review, and Tom has never edited it
when: Tom edits it, clears its name, and saves
then:
  - his edit is saved as his own copy and shows in that prompt's place for him
  - the firm's prompt is unchanged for everybody else
  - his copy is named after its first sentence, because he left the name blank
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-reader-may-use-a-shared-prompt-and-not-change-it
rules: [chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit]
case: who-may
states: []
given:
  - Grace owns a prompt, and it starts at Only me
when: she opens its sharing row, picks Restricted, adds Tom, then switches back to Only me, then opens it again
then:
  - the sharing screens change the same window rather than stacking new ones, and the draft is never lost
  - the Who has access list named Grace as Owner and Tom as Can use, each with a remove
  - switching to Only me kept Tom on the Restricted list, so picking Restricted again still has him
  - Tom may use the prompt and may not edit it, and no link to it exists for anyone outside the firm
proof: none
```

```example
id: chat-thread.compose-an-ask.x.return-does-not-delete-a-prompt
rules: [chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete]
case: none
states: []
given:
  - Grace owns a prompt called Acme renewal check, and Tom is looking at a house prompt
when: Grace asks to delete hers and presses Return, then Escape; and Tom asks to delete the house one and reads the card
then:
  - the card names Acme renewal check, focus is on Cancel, the Return does nothing, and the Escape cancels
  - clicking the backdrop would have cancelled too
  - Tom's card says the house prompt is removed for him only, in different words from Grace's, whose own prompt would go for good
  - a toast confirms it once a delete is really taken
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-short-message-gets-no-offer
rules: [chat-thread.compose-an-ask.r.the-save-offer-comes-after-sending-and-once]
case: none
states: [chat-turn.s.running]
given:
  - Grace has just opened Clavia, and nothing in her library matches what she is about to write
when: she sends thanks, then sends a four-line question about the Acme renewal, then sends another long question
then:
  - nothing offered to save a prompt while she typed, and there was no save button beside Send
  - thanks got no offer: it is under 22 characters and under 4 words
  - the Acme question got the grey offer under her own message, with a dismiss beside it, and it was drawn while Clavia was still writing its reply — the offer waits for the send, not for the reply to land, and the running reply goes on drawing into its own position untouched
  - she dismissed it, and the second long question got no offer; the offer comes back three weeks later, on the next message that passes the same two tests, and goes on coming back until she accepts it
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-short-window-pins-the-menu-and-scrolls-it
rules: [chat-thread.compose-an-ask.r.every-menu-opens-downward-and-every-list-takes-the-keyboard]
case: none
states: []
given:
  - Grace has a short browser window, and her system asks for reduced motion
when: she opens the Add menu near the bottom of the screen, then opens the Repository picker and walks it with the arrow keys
then:
  - the menu opened downward, pinned to a place that fits, and scrolled inside itself rather than flipping upward
  - the arrows moved the focus, the focused row stayed scrolled into view, Enter selected and Escape stepped back before anything closed
  - no key hints were drawn on screen, and counts sat right-aligned beside what they counted with no coloured badges
  - nothing animated: the rewrite she ran afterwards landed with its result plainly in the box rather than cross-fading
proof: none
```

```example
id: chat-thread.compose-an-ask.x.a-juniors-copy-becomes-the-firms-prompt
rules: [chat-thread.compose-an-ask.r.a-shared-copy-replaces-the-house-prompt-for-its-readers]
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
id: chat-thread.compose-an-ask.x.a-reader-is-told-what-the-prompt-could-not-reach
rules: [chat-thread.compose-an-ask.r.a-shared-prompt-says-what-the-reader-could-not-reach]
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

## 4. Ripple
None: this action holds no link and writes no record, so nothing can ripple. A ripple can only
exist once there is a store, which is q.chat-composer-what-a-saved-prompt-is-stored-as.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.compose-an-ask~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Everything this action does happens in the box below it — attaching a chip, tagging at the cursor, a rewrite, opening the library, keeping a prompt — and none of it reaches a turn, so the reply goes on drawing into its own position while the person writes the next ask over it. Two things follow and are deliberate: Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches; and the save-prompt offer under the message that started that reply is drawn as soon as the message is sent, not when the reply ends | chat-thread.compose-an-ask.r.the-save-offer-comes-after-sending-and-once | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

Nobody else is left part way through anything here: every other step is in front of one person in
one box, and nothing in it waits on anybody else.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.compose-an-ask.k.who-may | who-may | chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit |
| chat-thread.compose-an-ask.k.same-time | same-time | n/a: nothing is stored, so two people cannot write over each other; dec.2026-11-28.a-prompt-is-one-record-with-an-audience answered q.chat-composer-what-a-saved-prompt-is-stored-as, so one record with an audience is what two writers will contend over, and this becomes a real case once that record exists |
| chat-thread.compose-an-ask.k.copy | copy | chat-thread.compose-an-ask.r.editing-a-house-prompt-makes-the-persons-own-copy |
| chat-thread.compose-an-ask.k.outside | outside | n/a: no cloud picker really reads an account; each is styled as its service and shows a written-out list, and feat.chat-composer.scope.cloud-pickers-in-detail puts the real reads out of scope |
| chat-thread.compose-an-ask.k.outside-value | outside-value | n/a: nothing leaves the box; an attachment is a chip in the person's own message until they send it |
| chat-thread.compose-an-ask.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing is sent out of the workspace by this action, and no link to a prompt exists for anybody outside the firm |
| chat-thread.compose-an-ask.k.time | time | n/a: nothing here is timed; the crossfade and the working states are drawing, not deadlines |
| chat-thread.compose-an-ask.k.changed-while-open | changed-while-open | n/a: nothing is stored, so nothing can change under an open window, and the sharing screens keep the draft while they step back and forth |
| chat-thread.compose-an-ask.k.input-while-busy | input-while-busy | chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| chat-thread.compose-an-ask.k.empty-input | empty-input | chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| chat-thread.compose-an-ask.k.deleted-link | deleted-link | n/a: a chip holds no id this action reads again, so a document deleted after it was attached is the send's problem, not the composer's |
| chat-thread.compose-an-ask.k.read-cap | read-cap | n/a: every list a picker shows is written out and short; a real cap arrives with q.chat-composer-load-in-numbers |
| chat-thread.compose-an-ask.k.server-check | server-check | n/a: there is no server in this feature, dec.2026-11-28.a-prompt-is-one-record-with-an-audience settled that there is a record for a scope to be written on and a server to check, and nothing checks it yet |
| chat-thread.compose-an-ask.k.confirm-first | confirm-first | chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete |
| chat-thread.compose-an-ask.k.part-done | part-done | n/a: nothing writes, so nothing can stop half written |
| chat-thread.compose-an-ask.k.call-fails | call-fails | n/a: nothing is called — the rewrites are rule-based and every list is mock, so there is no call to fail; it becomes a real case with q.chat-composer-cost-in-numbers |
| chat-thread.compose-an-ask.k.wrong-file | wrong-file | n/a: the upload accepts any file type with no filter, which the PRD names as its own gap; dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling answered q.chat-composer-which-file-types-upload-accepts: any type, with only a size ceiling, and no figure for the ceiling yet |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.compose-an-ask.t.who-has-access | n/a: no screen id yet; the sharing screens are not in the screens inventory | Can use, beside each person on the Who has access list | exactly right, and deliberately so: a person a prompt is shared with may use it and may not edit it, and the row says only the thing they may do. Since dec.2026-11-28.a-prompt-is-one-record-with-an-audience it is one record they are reading, so the owner's later edits reach them while Can use stays true | chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | yes |
| chat-thread.compose-an-ask.t.nobody-yet | n/a: no screen id yet; the sharing screens are not in the screens inventory | Nobody yet - choose who, when Restricted has no people on it | right: the scope is set and the list is empty, so the prompt reaches nobody but its owner, and the line says to pick somebody rather than claiming it is shared. The list it fills is the one record's audience, per dec.2026-11-28.a-prompt-is-one-record-with-an-audience | chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit | yes |
| chat-thread.compose-an-ask.t.house-delete | n/a: no screen id yet; the delete card is not in the screens inventory | the house-prompt wording, that it is removed for this person only | right, and the reason the card has two wordings: a house prompt is the firm's, so one person's delete cannot take it from everybody | chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete | yes |

## 8. Open questions
Every open question this page waits on is written on [feature-chat-composer.md](../feature-chat-composer.md), because each of them is about the feature rather than one rule: the depth, what a saved prompt is stored as, the collision with the skill chip, whether this bar replaces the model picker and the Apps menu, the name clash a shared copy of a house prompt can make, what a shared prompt says about what it links to, whether the save offer comes back, which file types an upload takes, and the load and cost numbers. Four of them are one-way doors.

---
id: chat-thread.attach-context
kind: action
thing: chat-thread
verb: domain
title: Attach files and sources to an ask from the Add menu
feature: feat.chat-composer.scope.one-chip
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.add]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: [chat-thread.compose-an-ask.r.the-bar-keeps-its-order-and-send-never-moves -> chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.compose-an-ask.r.every-attachment-is-the-same-chip -> chat-thread.attach-context.r.every-attachment-is-the-same-chip, chat-thread.compose-an-ask.r.a-group-heading-takes-the-whole-group -> chat-thread.attach-context.r.a-group-heading-takes-the-whole-group, chat-thread.compose-an-ask.r.every-menu-opens-downward-and-every-list-takes-the-keyboard -> chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, chat-thread.compose-an-ask.x.the-bar-docks-once-a-conversation-starts -> chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts, chat-thread.compose-an-ask.x.a-drive-file-and-a-repository-paper-look-alike -> chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike, chat-thread.compose-an-ask.x.a-counterpartys-whole-file-in-one-click -> chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click, chat-thread.compose-an-ask.x.a-short-window-pins-the-menu-and-scrolls-it -> chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it, chat-thread.compose-an-ask.k.outside -> chat-thread.attach-context.k.outside, chat-thread.compose-an-ask.k.outside-value -> chat-thread.attach-context.k.outside-value, chat-thread.compose-an-ask.k.deleted-link -> chat-thread.attach-context.k.deleted-link, chat-thread.compose-an-ask.k.read-cap -> chat-thread.attach-context.k.read-cap, chat-thread.compose-an-ask.k.wrong-file -> chat-thread.attach-context.k.wrong-file]
---

# Attach files and sources to an ask from the Add menu

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-attach-context.md](../../answers/chat-thread-attach-context.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Pressing Add and bringing a file or source into the box from any origin: a disk, the Repository, SharePoint, Google Drive, OneDrive or Dropbox. It also holds the two rules about the bar and its menus as a whole, the order of the bar's controls and how every menu opens and takes the keyboard, because Add is the bar's first control and its menu is the first one a person opens.

It came out of chat-thread.compose-an-ask when that page was split on 2026-11-29 (chg.2026-11-29.split-compose-an-ask), with its rules, examples and case rows moved whole under new ids. The source is the PM's PRD of 2026-11-28, and every picker list is still written out rather than read.

## 2. Rules

#### chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves · The bar is Add, Tag, Improve Prompt, a gap, Dictate and Send, and nothing moves as the person types
**Where** the composer is drawn, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text, the mic and Send. **Where** the box is the one Clavia's agent answers in, **the system shall** draw the first-turn bar as Add files (+), Add context, Improve Prompt, Save as prompt (only while chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words lets it), the gap and Send, **and shall not** draw Dictate or the Auto model picker on any bar. **When** a conversation has started in that box, **the system shall** dock it with Add files (+), Add context, Improve Prompt and Prompts on the line underneath, in that order, and no Save as prompt there, **and shall** keep the text and Send in the box, with no mic.

```rule
id: chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-28.the-new-composer-replaces-the-old-one
questions: [q.chat-composer-replaces-the-model-picker-and-apps, q.chat-composer-bar-labels, q.chat-composer-save-as-prompt-button, q.chat-composer-dictate-and-model-picker]
examples: [chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Send stays at the far right, and controls don't move while the user types."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send."
  - pm:answers.md "the + reads Add files and the @ control reads Add context"
  - pm:answers.md "12 ok , also add in prd"
  - pm:answers.md "off for now"
  - proto:chat-input-v1/chat-input.html ".chdock #svp{display:none!important}"
```

**Changed on 2026-11-30 (Atlas LB-1562).** Apoorva Ankit let the bar carry the chat input prototype's labels and a Save as prompt control (q.chat-composer-bar-labels), and Harshal Kotti, for the PM team, put Save as prompt after Improve Prompt (q.chat-composer-save-as-prompt-button) and kept Dictate and the Auto model picker off (q.chat-composer-dictate-and-model-picker). **Settled on 2026-11-28: this bar is the bar.** The PM replaced the old box with it and took the model picker and the Apps menu out (dec.2026-11-28.the-new-composer-replaces-the-old-one), so these six controls are all of it. chat-thread.ask.r.the-model-choice-never-reaches-the-turn and chat-thread.ask.r.the-apps-menu-connects-nothing are removed with them, and q.chat-model-picker-does-nothing is answered by the same ruling. **The order is the whole rule.** A bar whose controls shift as the box grows is a bar whose Send gets mis-pressed, which on this surface sends a half-written question. The model picker and the Apps menu the book already describes beside this box are named nowhere in the PRD, and whether this bar replaces them is q.chat-composer-replaces-the-model-picker-and-apps — a one-way door, because taking the picker out closes q.chat-model-picker-does-nothing with it.

#### chat-thread.attach-context.r.every-attachment-is-the-same-chip · A file or source becomes the same chip whatever it came from, and Backspace at the start takes the last one off
**When** a person attaches anything from the Add menu — a file or folder from their disk, a document from the Repository, or a file from SharePoint, Google Drive, OneDrive or Dropbox — **the system shall** put it in the chip row above the box as the same chip, with nothing on it naming which origin it came from; a tagged playbook, template, review table or artifact is not a chip there but a pill in the words (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words), **and shall** show a toast with the count when several arrive at once. **When** the person presses Backspace with the cursor at the very start of the box and no text selected, an empty box included, **the system shall** take off the one chip added last above the box, whatever its kind, and leave the words as they are (dec.2026-11-29.backspace-takes-off-the-chip-added-last).

```rule
id: chat-thread.attach-context.r.every-attachment-is-the-same-chip
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-tags-inline-or-chips]
examples: [chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike]
proofs: []
sources:
  - pm:answers.md "only the attachment will go like cheap over the box"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Every selection lands in the box as the same chip, whatever its source."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Pressing Backspace at the start of the box removes the last attached pill."
  - fe:clavia/chat/Composer.tsx "backspace at the very start takes off the last chip in the row"
```

**One chip is the point of the Add menu.** The person picked a place because that is where the paper was, not because they want the box to keep saying so. What the upload will accept is still open and is a cost and safety question as much as a product one: anything goes today, which the PRD names as a gap (q.chat-composer-which-file-types-upload-accepts).

#### chat-thread.attach-context.r.a-group-heading-takes-the-whole-group · In the Repository picker a group heading selects or deselects its whole group, and a part-selected group shows a dash
**When** a person clicks a group heading in the Repository picker, **the system shall** select every document in that group, or deselect every one when the group is already whole, **and shall** show a dash rather than a tick while only some of the group is selected. The confirm button **shall** stay dead until something is selected and **shall** name the count once more than one is. A search **shall** match a document's name, its counterparty and its type, and **shall** show a flat list of what it found; **if** nothing matches, **then the system shall** say so in different words from an empty repository.

```rule
id: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group
ears: complex
uses: []
cases: []
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Clicking a group heading selects or deselects the whole group. A partly selected group shows a dash rather than a tick."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "The confirm button is disabled until something is selected"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Searching matches name, counterparty and type, and shows a flat list of results."
```

#### chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard · Menus open downward and pin when space is short, Escape steps back before it closes, and every list takes the arrows, Enter and Escape
**When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward. **The system shall** narrow a list with tabs rather than filters, **shall** put All first showing a sample rather than a full inventory (in the Add context window, the three most recent of each kind, chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked), and **shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.

```rule
id: chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Menus always open downward, pinning and scrolling when space is short."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Escape steps back before it closes. Arrow keys, Enter and Escape work in every list, with no on-screen key hints."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "prefers-reduced-motion turns off all animations."
  - pm:answers.md "So only the recent three items of each kind."
```

**Written as cross-cutting, so a page that breaks one of these is wrong rather than different.** The reduced-motion line matters more here than it looks: the feature uses motion to say that something worked — the crossfade after a rewrite, the gold flash after Write with AI — so switching motion off must leave the result visible, not silent.

## 3. Examples

```example
id: chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts
rules: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves]
case: none
states: []
given:
  - Grace is on the home screen with an empty box
when: she types a long question that wraps to three lines, then sends it and looks at the box again
then:
  - the bar reads Add files, Add context and Improve Prompt, with no Dictate and no model picker, and Save as prompt appears after Improve Prompt once her words reach 20 characters
  - while she types, Add files, Add context, Improve Prompt and Save as prompt stay where they were and Send stays at the far right
  - hovering Improve Prompt tints it, and the tint stays while its menu is open
  - after the send, the box keeps the text area and Send, with no mic, and Add files, Add context, Improve Prompt and Prompts have moved, in that order, to a line underneath, with no Save as prompt there
proof: none
```

```example
id: chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike
rules: [chat-thread.attach-context.r.every-attachment-is-the-same-chip]
case: none
states: []
given:
  - Grace has the box open and nothing attached
when: she adds the Acme MSA from the Repository, then three files from Google Drive, then presses Backspace with the cursor at the start
then:
  - the MSA and the three Drive files are four chips of one shape in the row above the box, and none of them says where it came from
  - a toast names the count when the three arrive together
  - the Backspace takes off the chip added last, one of the Drive files, and leaves the other three
proof: none
```

```example
id: chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click
rules: [chat-thread.attach-context.r.a-group-heading-takes-the-whole-group]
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
id: chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it
rules: [chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard]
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

## 4. Ripple
None: this action holds no link and writes no record, so nothing can ripple. A ripple can only
exist once there is a store, which is q.chat-composer-what-a-saved-prompt-is-stored-as.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.attach-context~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Attaching a chip happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person brings the next ask's papers in | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.attach-context.k.outside | outside | n/a: no cloud picker really reads an account; each is styled as its service and shows a written-out list, and feat.chat-composer.scope.cloud-pickers-in-detail puts the real reads out of scope |
| chat-thread.attach-context.k.outside-value | outside-value | n/a: nothing leaves the box; an attachment is a chip in the person's own message until they send it |
| chat-thread.attach-context.k.deleted-link | deleted-link | n/a: a chip holds no id this action reads again, so a document deleted after it was attached is the send's problem, not the composer's |
| chat-thread.attach-context.k.read-cap | read-cap | n/a: every list a picker shows is written out and short; a real cap arrives with q.chat-composer-load-in-numbers |
| chat-thread.attach-context.k.wrong-file | wrong-file | n/a: the upload accepts any file type with no filter, which the PRD names as its own gap; dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling answered q.chat-composer-which-file-types-upload-accepts: any type, with only a size ceiling, and no figure for the ceiling yet |
| chat-thread.attach-context.k.same-time | same-time | n/a: nothing is stored, so two people cannot write over each other; the chips sit in one person's own box |
| chat-thread.attach-context.k.copy | copy | n/a: attaching makes no record, so there is nothing to copy |
| chat-thread.attach-context.k.who-may | who-may | n/a: anybody who may write in the box may attach, as who_may names; the chips are part of their own unsent message |
| chat-thread.attach-context.k.time | time | n/a: nothing here is timed; the toast and the menus are drawing, not deadlines |
| chat-thread.attach-context.k.empty-input | empty-input | chat-thread.attach-context.r.a-group-heading-takes-the-whole-group |

## 7. Screen text that must match
None: the words on its controls are the screens page's rows.

## 8. Open questions
The questions this page waits on are on [feature-chat-composer.md](../feature-chat-composer.md): which file types an upload takes, whether this bar replaces the model picker and the Apps menu, and the load numbers a real picker would need.

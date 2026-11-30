---
id: book.answer-chat-thread-attach-context
kind: generated
title: What happens when someone does this: Attach files and sources to an ask from the Add menu
status: generated
---

# What happens when: Attach files and sources to an ask from the Add menu

Action `chat-thread.attach-context`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/attach-context.md](../part-1-chat/chat-thread/attach-context.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add files (the tooltip; the control is a + with no label); until Atlas LB-1562 the tooltip said Add (pm:answers.md "the + reads Add files and the @ control reads Add context")" on The ask box (first in the box's control row); "Upload files" on The ask box (first item of the add menu (dec.2026-11-29.the-add-menu-holds-the-pms-list)).
- **Where the code starts it:** `screen.composer.add`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Pressing Add and bringing a file or source into the box from any origin: a disk, the Repository, SharePoint, Google Drive, OneDrive or Dropbox. It also holds the two rules about the bar and its menus as a whole, the order of the bar's controls and how every menu opens and takes the keyboard, because Add is the bar's first control and its menu is the first one a person opens.

It came out of chat-thread.compose-an-ask when that page was split on 2026-11-29 (chg.2026-11-29.split-compose-an-ask), with its rules, examples and case rows moved whole under new ids. The source is the PM's PRD of 2026-11-28, and every picker list is still written out rather than read.

(from [part-1-chat/chat-thread/attach-context.md](../part-1-chat/chat-thread/attach-context.md))

## 2. Rules it follows

#### chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves · The bar is Add, Tag, Improve Prompt, a gap, Dictate and Send, and nothing moves as the person types
**Where** the composer is drawn, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text, the mic and Send. **Where** the box is the one Clavia's agent answers in, **the system shall** draw the first-turn bar as Add files (+), Add context, Improve Prompt, Save as prompt (only while chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words lets it), the gap and Send, **and shall not** draw Dictate or the Auto model picker on any bar. **When** a conversation has started in that box, **the system shall** dock it with Add files (+), Add context, Improve Prompt and Prompts on the line underneath, in that order, and no Save as prompt there, **and shall** keep the text and Send in the box, with no mic.
- Status: decided; answered: q.chat-composer-replaces-the-model-picker-and-apps, q.chat-composer-bar-labels, q.chat-composer-save-as-prompt-button, q.chat-composer-dictate-and-model-picker.
- Example chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts: Given Grace is on the home screen with an empty box. When she types a long question that wraps to three lines, then sends it and looks at the box again. Then the bar reads Add files, Add context and Improve Prompt, with no Dictate and no model picker, and Save as prompt appears after Improve Prompt once her words reach 20 characters; while she types, Add files, Add context, Improve Prompt and Save as prompt stay where they were and Send stays at the far right; hovering Improve Prompt tints it, and the tint stays while its menu is open; after the send, the box keeps the text area and Send, with no mic, and Add files, Add context, Improve Prompt and Prompts have moved, in that order, to a line underneath, with no Save as prompt there.

#### chat-thread.attach-context.r.every-attachment-is-the-same-chip · A file or source becomes the same chip whatever it came from, and Backspace at the start takes the last one off
**When** a person attaches anything from the Add menu — a file or folder from their disk, a document from the Repository, or a file from SharePoint, Google Drive, OneDrive or Dropbox — **the system shall** put it in the chip row above the box as the same chip, with nothing on it naming which origin it came from; a tagged playbook, template, review table or artifact is not a chip there but a pill in the words (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words), **and shall** show a toast with the count when several arrive at once. **When** the person presses Backspace with the cursor at the very start of the box and no text selected, an empty box included, **the system shall** take off the one chip added last above the box, whatever its kind, and leave the words as they are (dec.2026-11-29.backspace-takes-off-the-chip-added-last).
- Status: decided; answered: q.chat-composer-tags-inline-or-chips.
- Example chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike: Given Grace has the box open and nothing attached. When she adds the Acme MSA from the Repository, then three files from Google Drive, then presses Backspace with the cursor at the start. Then the MSA and the three Drive files are four chips of one shape in the row above the box, and none of them says where it came from; a toast names the count when the three arrive together; the Backspace takes off the chip added last, one of the Drive files, and leaves the other three.

#### chat-thread.attach-context.r.a-group-heading-takes-the-whole-group · In the Repository picker a group heading selects or deselects its whole group, and a part-selected group shows a dash
**When** a person clicks a group heading in the Repository picker, **the system shall** select every document in that group, or deselect every one when the group is already whole, **and shall** show a dash rather than a tick while only some of the group is selected. The confirm button **shall** stay dead until something is selected and **shall** name the count once more than one is. A search **shall** match a document's name, its counterparty and its type, and **shall** show a flat list of what it found; **if** nothing matches, **then the system shall** say so in different words from an empty repository.
- Status: decided.
- Example chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click: Given the Repository picker is open on the Counterparty tab, and Acme has nine documents. When Grace clicks the Acme heading, then unticks one row, then searches for a word that matches nothing. Then the first click selects all nine and the confirm names nine; after the untick the Acme heading shows a dash rather than a tick, and the confirm names eight; the search that matches nothing says so in words of its own, not the words an empty repository would get.

#### chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard · Menus open downward and pin when space is short, Escape steps back before it closes, and every list takes the arrows, Enter and Escape
**When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward. **The system shall** narrow a list with tabs rather than filters, **shall** put All first showing a sample rather than a full inventory (in the Add context window, the three most recent of each kind, chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked), and **shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.
- Status: decided.
- Example chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it: Given Grace has a short browser window, and her system asks for reduced motion. When she opens the Add menu near the bottom of the screen, then opens the Repository picker and walks it with the arrow keys. Then the menu opened downward, pinned to a place that fits, and scrolled inside itself rather than flipping upward; the arrows moved the focus, the focused row stayed scrolled into view, Enter selected and Escape stepped back before anything closed; no key hints were drawn on screen, and counts sat right-aligned beside what they counted with no coloured badges; nothing animated: the rewrite she ran afterwards landed with its result plainly in the box rather than cross-fading.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched. Attaching a chip happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person brings the next ask's papers in.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, attaching makes no record, so there is nothing to copy.
- **deleted-link**: n/a, a chip holds no id this action reads again, so a document deleted after it was attached is the send's problem, not the composer's.
- **empty-input**: [chat-thread.attach-context.r.a-group-heading-takes-the-whole-group](../part-1-chat/chat-thread/attach-context.md) · In the Repository picker a group heading selects or deselects its whole group, and a part-selected group shows a dash (decided).
- **outside**: n/a, no cloud picker really reads an account; each is styled as its service and shows a written-out list, and feat.chat-composer.scope.cloud-pickers-in-detail puts the real reads out of scope.
- **outside-value**: n/a, nothing leaves the box; an attachment is a chip in the person's own message until they send it.
- **read-cap**: n/a, every list a picker shows is written out and short; a real cap arrives with q.chat-composer-load-in-numbers.
- **same-time**: n/a, nothing is stored, so two people cannot write over each other; the chips sit in one person's own box.
- **time**: n/a, nothing here is timed; the toast and the menus are drawing, not deadlines.
- **who-may**: n/a, anybody who may write in the box may attach, as who_may names; the chips are part of their own unsent message.
- **wrong-file**: n/a, the upload accepts any file type with no filter, which the PRD names as its own gap; dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling answered q.chat-composer-which-file-types-upload-accepts: any type, with only a size ceiling, and no figure for the ceiling yet.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-load-in-numbers](../part-1-chat/feature-chat-composer.md) (one-way door, open): How many people compose an ask at once, how many prompts does one person's library hold, how many does the firm's shared set hold, and how big may one attachment set be? Nothing can be read off the prototype, whose lists are all mock. The PM named prompts saved per active user as a metric she wants, which needs a number to size against. If no answer: wait.
- [q.chat-composer-replaces-the-model-picker-and-apps](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Does this composer replace the one the book already describes? feat.chat-ask.scope.composer covers today's box, whose pills are flattened into the text, and beside it sit a model picker that is never read when a message is sent (q.chat-model-picker-does-nothing) and an Apps menu whose ticks no record backs. This PRD names none of the three: its bar is Add, Tag, Improve Prompt, Dictate and Send. Either the new bar is what the old one becomes, and those two controls go, or both bars exist and the book must say which screen has which. If no answer: wait.
- [q.chat-composer-which-file-types-upload-accepts](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Which file types may be attached? Uploads accept anything today, with no filter, which the PRD names as a known gap. A legal ask that carries a .exe or a 2 GB video is a cost and a safety question as much as a product one. If no answer: wait.
- [q.chat-composer-bar-labels](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The chat input prototype (prototype/chat-input-v1, Atlas LB-1562) draws the bar as Add files, Add context, Improve prompt, Save as prompt, Dictate, Send, with a Save as prompt control beside Send while the person writes. The book says Add, Tag, Improve Prompt, a flexible gap, Dictate, Send, and chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once shows no way to save while writing. Should the book change? If no answer: no, drop the Save as prompt control and the new labels and keep the six decided controls.
- [q.chat-composer-dictate-and-model-picker](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The prototype's bar carries Dictate (a mic) and an Auto model picker. The book keeps dictation out of scope and took the model picker out on 2026-11-28. Do they come back on the bar? If no answer: both stay off the bar for now.
- [q.chat-composer-save-as-prompt-button](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The prototype draws a Save as prompt button on the bar, after Improve Prompt, once the box holds 20 characters or more; it hides when those words are already a saved prompt's body and never shows on the docked bar, and it opens the New prompt window with the box's words in it. The PRD says no save button and nothing while the person types. q.chat-composer-bar-labels let the bar carry it. Is this how it works? If no answer: yes, as the prototype does.
- [q.chat-composer-tags-inline-or-chips](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Where does a tagged item sit in the box? The PRD says only that choosing an item replaces the @ text with a tag, and today the book puts every chip, tag and file alike, in a row above the box. The prototype draws a tagged playbook, template, review table or artifact as a pill inside the words, at the cursor, and only an attached file as a chip above the box. If no answer: a tagged item is a pill inside the words at the cursor, and only an attached file is a chip above the box, as the prototype draws it.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

---
id: chat-thread.attach-context
kind: action
thing: chat-thread
verb: domain
title: Attach files and sources to an ask from the Add menu
feature: feat.chat-composer.scope.one-chip
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.add, screen.composer.drive-recent-file, screen.composer.create-document, screen.composer.create-presentation, screen.composer.create-sheet, screen.composer.create-app]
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

It came out of chat-thread.compose-an-ask when that page was split on 2026-11-29 (chg.2026-11-29.split-compose-an-ask), with its rules, examples and case rows moved whole under new ids. The source is the PM's PRD of 2026-11-28, with the Repository picker since 2026-12-01 the chat input prototype's window (dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window).

## 2. Rules

#### chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves · The bar is Add, Tag, Improve Prompt, a gap, Dictate and Send, and nothing moves as the person types
**Where** the composer is drawn, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text, the mic and Send. **Where** the box is the one Clavia's agent answers in, **the system shall** draw the first-turn bar as Add files (+), Add context, Improve Prompt, Save as prompt (only while chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words lets it), the gap, Dictate and Send, with Dictate (a mic) just before Send wherever the browser has a speech service (chat-thread.dictate-an-ask.r.the-mic-sits-before-send-where-the-browser-can-hear). **When** a conversation has started in that box, **the system shall** dock it with Add files (+), Improve Prompt and Prompts on the line underneath, in that order, and no Add context and no Save as prompt there, **and shall** keep only the words, Dictate and Send in the box, Send at its bottom-right with the mic just before it; typing @ in the docked box still opens the @ menu. **Under** that box, first-turn and docked alike, **the system shall** draw Prompts ⌄ at the left and the model button at the right (chat-thread.pick-a-model.r.the-model-button-sits-under-the-box-for-everyone).

```rule
id: chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-01.dictate-comes-back-and-works
questions: [q.chat-composer-replaces-the-model-picker-and-apps, q.chat-composer-bar-labels, q.chat-composer-save-as-prompt-button, q.chat-composer-dictate-and-model-picker, q.chat-composer-model-picker-comes-back, q.chat-composer-docked-box-holds-only-the-words-and-send, q.chat-composer-dictate-comes-back]
examples: [chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Send stays at the far right, and controls don't move while the user types."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send."
  - pm:answers.md "the + reads Add files and the @ control reads Add context"
  - pm:answers.md "12 ok , also add in prd"
  - pm:answers.md "Dictate comes back on the bar, the mic just before Send, and works"
  - pm:answers.md "picker under the box like the prototype (Auto + tenant's enabled models)"
  - proto:chat-input-v1/chat-input.html ".chdock #svp{display:none!important}"
  - proto:chat-input-v1/chat-input.html "mdl2n"
  - pm:answers.md "no Add context button there, while typing @ still tags"
  - proto:chat-input-v1/chat-input.html ".chdock #plus,.chdock #atb,.chdock #pen,.chdock #mdl{display:none!important}"
```

**Dictate came back on 2026-12-01.** Harshal Kotti, for the PM team, brought the mic back just before Send and made it work, taking the privacy call that kept it off (dec.2026-12-01.dictate-comes-back-and-works); it is in the docked box too, which until then held only the words and Send. What it does is chat-thread.dictate-an-ask. **Also on 2026-12-01** Harshal Kotti took Add context off the docked line, as the prototype draws it: once a conversation starts the box holds only the words and Send, and the line under it holds Add files, Improve Prompt, Prompts and the model button; the @ typed in the words still tags (dec.2026-12-01.the-docked-line-drops-add-context). **On 2026-12-01 (Atlas LB-1562)** Harshal Kotti, for the PM team, brought a model choice back as a new control under the box (dec.2026-12-01.a-model-choice-comes-back-under-the-box), which ends the model half of q.chat-composer-dictate-and-model-picker; Dictate stayed off until later that day. Its rules are on chat-thread.pick-a-model. **Changed on 2026-11-30 (Atlas LB-1562).** Apoorva Ankit let the bar carry the chat input prototype's labels and a Save as prompt control (q.chat-composer-bar-labels), and Harshal Kotti, for the PM team, put Save as prompt after Improve Prompt (q.chat-composer-save-as-prompt-button) and kept Dictate and the Auto model picker off (q.chat-composer-dictate-and-model-picker). **Settled on 2026-11-28: this bar is the bar.** The PM replaced the old box with it and took the model picker and the Apps menu out (dec.2026-11-28.the-new-composer-replaces-the-old-one), so these six controls are all of it. chat-thread.ask.r.the-model-choice-never-reaches-the-turn and chat-thread.ask.r.the-apps-menu-connects-nothing are removed with them, and q.chat-model-picker-does-nothing is answered by the same ruling. **The order is the whole rule.** A bar whose controls shift as the box grows is a bar whose Send gets mis-pressed, which on this surface sends a half-written question. The model picker and the Apps menu the book already describes beside this box are named nowhere in the PRD, and whether this bar replaces them is q.chat-composer-replaces-the-model-picker-and-apps — a one-way door, because taking the picker out closes q.chat-model-picker-does-nothing with it.

#### chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall · The empty New Chat box is 113 pixels tall, with a two-line floor for the text, and grows to the same cap
**Where** the box is New Chat's greeting box, **the system shall** draw it empty at 113 pixels tall, with the text area never shorter than two lines of text, 52 pixels in all, and the buttons row under it, **and shall** grow it with each line past two up to the 168 pixel cap, then scroll inside it. **The system shall not** change the box docked under a conversation: it starts at one line and grows to the same cap.

```rule
id: chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall
ears: complex
uses: [screen.composer.box]
cases: []
states: []
status: decided
decision: dec.2026-12-01.the-new-chat-box-opens-two-lines-tall
questions: [q.chat-composer-home-box-two-lines-tall]
examples: [chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts]
proofs: []
sources:
  - pm:answers.md "I think it is 113 pixel in prototype while it is just 91 in our case so please make it same as the prototype"
  - pm:answers.md "the empty home box is 113px tall with a two-line (52px) floor, grows with text to the same max, and the docked conversation box is unchanged"
  - pm:answers.md "let it be kept similar to as PM."
```

**It replaces one line with two** (dec.2026-12-01.the-new-chat-box-opens-two-lines-tall, which replaces the one-line decision of Atlas LB-1409). The numbers are the prototype's, measured at 1280 by 800; the cap is the PM's 168 pixels.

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

#### chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list · The Repository picker is a search and five filters over one flat list, newest first, with no tabs and no group headings
**When** a person picks Add from Repository in the box Clavia's agent answers in, **the system shall** open a window with a search, Search by name, counterparty or type, or paste a link, then the filters Counterparty, Type, Format, Owner and Modified, in that order, then a line that counts what is listed, then one flat list of the documents the person may open in the Repository, most recently changed first, with no tabs and no group headings. Each row **shall** carry a tick, the file's mark by its format, the document's name, and under it a grey line, counterparty · type · the owner's first name · the day it last changed (as 25 Nov, with the year when it is not this year). The count line **shall** read N documents · most recent first while nothing narrows the list, and just N documents once a search or a filter does. A search **shall** match a document's name, its counterparty and its type, and **shall** narrow the same flat list. **When** the person opens Counterparty, Type, Format or Owner, **the system shall** open a menu of every value any listed document has, each with a tick box and the count of documents the search and the other filters leave for it, most documents first and then A to Z, a value with 0 listed greyed, **and shall** keep the menu open while the person ticks values. Format values **shall** be PDF and DOC (doc and docx), any other format its extension in capitals, and a document with no format **shall** count as PDF; Owner values **shall** be people, shown by name. A chip with one value ticked **shall** read that value, and a chip with several **shall** read its name and the number, as Counterparty · 3. Modified **shall** offer one choice of Any time, Last 7 days, Last 30 days and Last 12 months, and **shall** close on a pick. An active chip **shall** carry an ✕ that clears it, and Clear filters **shall** show while any filter is on and clear them all. The confirm **shall** stay dead until something is ticked, **shall** read Add to chat for one and Add N to chat past one, **and shall not** let more be ticked than the box still has room for (30 files in all); a tick past that **shall** be refused with You can add up to N documents at a time. **If** nothing matches, **then the system shall** say Nothing matches “q” with these filters. (or Nothing matches with these filters. when nothing is typed), with a Clear filters link that clears the filters and the search too; **if** the Repository has no documents, **then the system shall** say The Repository has no documents yet., words that differ from the no-match line. **While** the window is open, **the system shall** highlight the first row from the start, move the highlight with the arrow keys and stop at the ends, tick the highlighted row on Enter from the search, **and shall** let Escape close an open filter menu first, then clear a typed search, and only then close the window.

```rule
id: chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list
ears: complex
uses: []
cases: [empty-input]
states: []
level: main
status: decided
decision: dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window
questions: [q.chat-composer-repository-picker-is-the-prototype-window]
examples: [chat-thread.attach-context.x.grace-narrows-the-repository-to-acme-and-ticks-from-one-list]
proofs: []
sources:
  - pm:answers.md "the Counterparty, Type, Format, Owner and Modified filters, each a menu of its values with a count, Clear filters"
  - pm:answers.md "one flat list most recently changed first whose rows read counterparty · type · owner · day, and Cancel / Add to chat; no tabs and no group headings"
  - pm:answers.md "please match them exactly"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "The confirm button is disabled until something is selected"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Searching matches name, counterparty and type, and shows a flat list of results."
  - proto:chat-input-v1/chat-input.html "Search by name, counterparty or type, or paste a link"
  - proto:chat-input-v1/chat-input.html "const MOD=[['any','Any time'],['7','Last 7 days'],['30','Last 30 days'],['365','Last 12 months']];"
  - proto:chat-input-v1/chat-input.html "const FL=[['cp','Counterparty'],['t','Type'],['k','Format'],['own','Owner'],['m','Modified']];"
  - fe:clavia/chat/repositoryPickerModel.ts "empty: 'The Repository has no documents yet.',"
  - fe:data/composerAttachments.ts "export const MAX_FILES = 30"
```

**New on 2026-12-01: filters, not tabs.** It takes the place of chat-thread.attach-context.r.a-group-heading-takes-the-whole-group, removed below: the PRD's All, Counterparty and Type tabs, and a group heading that ticked its whole group and showed a dash when part-ticked. Harshal Kotti, for the PM team, made the picker the chat input prototype's window (dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window). The PRD's confirm, its search and its two empty lines stand. The counts, the value order, the chip words, the format and owner values and the keys are the prototype's, which the answer asked to match exactly. The list, the filtering and every count come from the server's Repository read (be:docs/features/chat-input/automations/legal-repository-groups.ts), so the menus count what the person may open and nothing else. The cap of 30 is the box's own file cap, shared with every other way to attach.

#### chat-thread.attach-context.r.a-group-heading-takes-the-whole-group · Removed 2026-12-01: the Repository picker has no group headings and no tabs
**Removed.** Harshal Kotti, for the PM team, made the Repository picker the chat input prototype's filter window on 2026-12-01 (dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window), so there are no group headings to click. Its confirm, its search and its two empty lines moved to chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list. What it said is kept below as the record.
**When** a person clicks a group heading in the Repository picker, **the system shall** select every document in that group, or deselect every one when the group is already whole, **and shall** show a dash rather than a tick while only some of the group is selected. The confirm button **shall** stay dead until something is selected and **shall** name the count once more than one is. A search **shall** match a document's name, its counterparty and its type, and **shall** show a flat list of what it found; **if** nothing matches, **then the system shall** say so in different words from an empty repository.

```rule
id: chat-thread.attach-context.r.a-group-heading-takes-the-whole-group
ears: complex
uses: []
cases: []
states: []
level: main
status: removed
decision: dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window
questions: [q.chat-composer-repository-picker-is-the-prototype-window]
examples: [chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Clicking a group heading selects or deselects the whole group. A partly selected group shows a dash rather than a tick."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "The confirm button is disabled until something is selected"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Searching matches name, counterparty and type, and shows a flat list of results."
```

#### chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard · Menus open downward and pin when space is short, Escape steps back before it closes, and every list takes the arrows, Enter and Escape
**When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward. **The system shall** narrow the Add context window's list with tabs rather than filters, **shall** put All first there showing a sample rather than a full inventory (the three most recent of each kind, chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked); the Repository picker is the one list narrowed by filters instead, with no tabs (chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list). **The system shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.

```rule
id: chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window
questions: [q.chat-composer-repository-picker-is-the-prototype-window]
examples: [chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Menus always open downward, pinning and scrolling when space is short."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Escape steps back before it closes. Arrow keys, Enter and Escape work in every list, with no on-screen key hints."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "prefers-reduced-motion turns off all animations."
  - pm:answers.md "So only the recent three items of each kind."
  - pm:answers.md "no tabs and no group headings"
```

**Written as cross-cutting, so a page that breaks one of these is wrong rather than different.** The reduced-motion line matters more here than it looks: the feature uses motion to say that something worked — the crossfade after a rewrite, the gold flash after Write with AI — so switching motion off must leave the result visible, not silent.

#### chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse · A connected drive's row opens Recent in that drive and Browse; a drive not connected keeps Connect
**Where** the box is the one Clavia's agent answers in and a drive is connected — the organization's one Google Drive, OneDrive, Dropbox or SharePoint connection (chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections) — **the system shall** draw that drive's row in the Add menu with a › at its right, **and shall** open a submenu beside the row when the person hovers it or presses the Right arrow on it. The submenu **shall** be headed RECENT IN and the drive's name, list the 3 files of that account changed most recently, each with its file mark and name, then a divider and Browse and the drive's name. **When** the person chooses a recent file, **the system shall** add it to the chat the same way a pick in that drive's picker adds it. **When** the person chooses Browse, **the system shall** open that drive's picker. **When** the account has no recent file, **the system shall** show only Browse; **when** the recent files cannot be read, **the system shall** show a one-line reason in place of the file rows and keep Browse. **Where** the drive is SharePoint, whose files Clavia reads only through Microsoft's own picker, **the system shall** show Browse only in its submenu, with no recent rows, until a recent read for SharePoint is decided. **Where** the drive is not connected, **the system shall** keep its row as Connect and the drive's name, with no submenu, and choosing it opens Settings › Connectors on that drive's row.

```rule
id: chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse
ears: complex
uses: [screen.composer.drive-row, screen.composer.drive-recent-file, screen.composer.drive-browse]
cases: [empty-input, read-cap]
states: []
status: decided
decision: dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse
questions: [q.chat-composer-a-connected-drive-opens-recent-and-browse]
examples: [chat-thread.attach-context.x.grace-takes-a-recent-drive-file-in-two-moves]
proofs: []
sources:
  - pm:answers.md "build the submenu: Recent in <drive>"
  - proto:chat-input-v1/chat-input.html "Recent in ${nm}"
  - proto:chat-input-v1/chat-input.html "Browse ${nm}"
  - fe:clavia/chat/Composer.tsx "reads files only through Microsoft's picker, so it has no recent list to show"
  - pm:answers.md "all of this will be org level connections for now"
```

**Two moves, not a picker, for the file just worked on.** The prototype lists the newest files of a drive beside its row, so the paper someone saved a minute ago is one hover away. The picker behind Browse is unchanged, and how it reads each account stays out of scope (feat.chat-composer.scope.cloud-pickers-in-detail). SharePoint is the exception for now: Clavia reads a SharePoint file only once the person picks it in Microsoft's picker, so it has no list of recent files to show without a new read of the person's SharePoint, which is a privacy door for a person; it is asked in prd-work/findings/part-1-chat.md.

#### chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections · Google Drive, OneDrive and Dropbox are read through the organization's one connection each; with none, Connect opens Settings
**Where** the box is the one Clavia's agent answers in, **the system shall** read Google Drive, OneDrive and Dropbox only through the organization's one connection for each, the one the settings row names (legal-intake-settings.f.google-drive, legal-intake-settings.f.one-drive, legal-intake-settings.f.dropbox), as SharePoint is read through the organization's one SharePoint connection: the drive's recent files, its Browse picker and the copy of every picked file into the chat **shall** all go through it, for every signed-in person alike, **and shall not** use a connection of the person's own or any connection the browser names. **The system shall** count a drive as connected only when that connection is named and is active, as Settings › Connectors shows it. **While** a drive's organization connection is missing or not active, **the system shall** draw its row as Connect and the drive's name, **and when** the person chooses it, **the system shall** open Settings › Connectors on that drive's row, which reads Not connected and Ask your admin to set this up., for a legal admin as for everyone; **the system shall not** offer a connect page for any of the three anywhere in the app. **When** the status of the organization's connections cannot be read, **the system shall** draw each of the three rows greyed as that drive isn’t available, as SharePoint's row is drawn. **If** a list or a copy is asked for while the drive has no organization connection, **then the system shall** refuse it with that drive is not connected and copy nothing.

```rule
id: chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections
ears: complex
uses: [screen.composer.drive-row, screen.composer.drive-recent-file, screen.composer.drive-browse, screen.settings.connectors-not-connected, screen.settings.connectors-connected]
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-01.the-drives-are-the-organizations-connections
questions: [q.settings-app-cloud-drives-are-the-organizations]
examples: [chat-thread.attach-context.x.grace-picks-from-the-organizations-google-drive]
proofs: []
sources:
  - pm:answers.md "all of this will be org level connections for now"
  - pm:request-2026-12-01-org-drive-connectors.md "please add those connectors also in also in settings"
  - fe:data/connectors.ts "export type OrganizationConnectorKey"
```

**One account per drive, for everyone, for now.** Harshal Kotti put the three drives where SharePoint already was (dec.2026-11-16.connector-levels): one connection each, set by an admin outside the app, so the menu, the picker and the copy all read the same account whoever is signed in. That is a privacy effect a person must weigh: every signed-in person sees that account's three newest files and may attach anything it can open. It is written for Apoorva Ankit in prd-work/findings/part-1-chat.md. The words "for now" are kept in the decision's may_change_if.

#### chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section · The Add menu ends with Create: Document, Presentation, Sheet and App, each putting the box in its Create mode
**Where** the box is New Chat's, at home or docked, **the system shall** end the Add menu with a Create heading and four rows, Document, Presentation, Sheet and App, each with its kind's mark. **When** the person chooses one, **the system shall** close the menu, put the box in that kind's Create mode, **and shall** put the cursor back in the box. The mode is not a chip and is not in the chip row above the box: it is the kind's own mark, the same one its menu row shows, then the words Create document, Create presentation, Create sheet or Create app, in the accent colour, with no border and no background. It stands in the bar right after its left buttons (after Improve Prompt); on the docked box it stands on the line under the box, right after Improve Prompt. The box holds one mode at a time: choosing another kind replaces it, and choosing the same kind again keeps it. **While** a mode is on, the box's empty line reads Describe the document you want, Describe the presentation you want, Describe the sheet you want or Describe the app you want. **When** the person points at the mode or moves the focus to it, its mark turns into an ×, and pressing it takes the mode off; it is a button named Remove Create document (and so on). Backspace at the start of the box takes the mode off when it is the last thing added, as it takes the last chip. The mode alone is enough to send. **When** the message is sent, its words lead with the mode, as Create document — and the words typed, or Create document alone with no words, **and** the box has no mode after it. **The system shall not** make or reserve anything when the row is chosen.

```rule
id: chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section
ears: complex
uses: [screen.composer.create-document, screen.composer.create-presentation, screen.composer.create-sheet, screen.composer.create-app]
cases: []
states: []
status: decided
decision: dec.2026-12-01.create-shows-as-a-mode-in-the-box
questions: [q.chat-composer-the-create-section-comes-in, q.chat-composer-create-shows-as-a-mode-in-the-box]
examples: [chat-thread.attach-context.x.grace-puts-the-box-in-create-document-mode]
proofs: []
sources:
  - pm:answers.md "need to add those 'Create' section (Document, Presentation, Sheet, App) too"
  - pm:answers.md "only the text should shown and also the image in the front should change"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "then a Create section with Document, Presentation, Sheet and App."
  - proto:chat-input-v1/chat-input.html "CMPX.add('doc','New '+k.slice(4).toLowerCase()"
```

**The mode, not what comes of it.** Harshal Kotti brought the section in as the prototype draws it, where each row only adds a chip, then the same day asked for the pick to show as a mode in the box, the kind's mark and its Create words only, as the "Create image" mode of another chat he gave as the look (q.chat-composer-create-shows-as-a-mode-in-the-box). Where it stands in the bar, one mode at a time, the × on hover, the empty line's words and the sent words are ours, decided from his ask (dec.2026-12-01.create-shows-as-a-mode-in-the-box). What Clavia makes once a message with a Create mode is sent (a document, a deck, a sheet or an app, and where it lands) is not decided; it is asked in prd-work/findings/part-1-chat.md. The Projects ask box keeps its own Create list (chat-thread.ask.r.a-create-pill-only-changes-the-words).

## 3. Examples

```example
id: chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts
rules: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.r.the-new-chat-box-opens-two-lines-tall]
case: none
states: []
given:
  - Grace is on the home screen with an empty box, in a browser that has a speech service
when: she types a long question that wraps to three lines, then sends it and looks at the box again
then:
  - before she types, the empty box is 113 pixels tall with room for two lines of text, and it grows by one line when her question wraps to a third
  - the bar reads Add files, Add context and Improve Prompt, then the gap, Dictate and Send, and Save as prompt appears after Improve Prompt once her words reach 20 characters; under the box Prompts sits at the left and the model button, reading Auto, at the right
  - while she types, Add files, Add context, Improve Prompt, Save as prompt and Dictate stay where they were and Send stays at the far right
  - hovering Improve Prompt tints it, and the tint stays while its menu is open
  - after the send, the box keeps only the text area, Dictate and Send, Send at its bottom-right with the mic just before it, and Add files, Improve Prompt and Prompts have moved, in that order, to a line underneath, with no Add context and no Save as prompt there and the model button still at the right of that line; typing @ in the docked box still opens the @ menu
  - the docked box starts one line tall again, not two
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
id: chat-thread.attach-context.x.grace-narrows-the-repository-to-acme-and-ticks-from-one-list
rules: [chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list]
case: empty-input
states: []
given:
  - Grace may open 21 documents in the Repository; nine are Acme's, two of them DOC and seven PDF
  - she has nothing attached in the box
when: she picks Add from Repository, opens Counterparty and ticks Acme, opens Format, ticks DOC, presses Escape, ticks both rows, then types a word that matches nothing
then:
  - the window opens with no tabs and no group headings; the line reads 21 documents · most recent first, and the newest document is the first row, already highlighted
  - the Counterparty menu lists Acme with 9, most documents first, and stays open when she ticks it; the chip then reads Acme and carries an ✕, Clear filters shows, and the line reads 9 documents
  - the Format menu counts what Acme leaves: DOC 2 and PDF 7; after the tick the list holds the two Acme DOC rows, each with its mark and a grey line like Acme · MSA · Maya · 25 Nov
  - Escape closed only the Format menu, and the window stayed open
  - the confirm, dead before any tick, reads Add 2 to chat once both are ticked
  - the search that matches nothing says Nothing matches “zqx” with these filters. with a Clear filters link, not The Repository has no documents yet.; the link clears the search and both filters, and the line reads 21 documents · most recent first again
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

```example
id: chat-thread.attach-context.x.grace-takes-a-recent-drive-file-in-two-moves
rules: [chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse]
case: none
states: []
given:
  - Grace has Google Drive connected and has changed four files there today, the newest last; Dropbox is not connected
when: she opens the Add menu, hovers Google Drive, chooses the newest file, then opens the Add menu again and looks at Dropbox
then:
  - the Google Drive row carries a › and its submenu reads RECENT IN GOOGLE DRIVE, then the three files she changed last, newest first, each with its mark, then a divider and Browse Google Drive
  - the fourth file is not listed
  - choosing the newest file closes the menu and puts it in the chip row as one chip, as a pick in the Google Drive picker would
  - the Dropbox row reads Connect Dropbox and opens no submenu
proof: none
```

```example
id: chat-thread.attach-context.x.grace-picks-from-the-organizations-google-drive
rules: [chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections]
case: who-may
states: []
given:
  - the settings row names an active Google Drive connection for the organization, and none for Dropbox
  - Grace has her own Dropbox connection on the platform
when: she opens the Add menu, hovers Google Drive and chooses a recent file, then chooses Connect Dropbox
then:
  - the Google Drive submenu lists the organization account's three newest files, the same three any other signed-in person would see
  - the file she chose is copied through the organization's Google Drive connection and lands as one chip
  - the Dropbox row reads Connect Dropbox although she has her own Dropbox connection
  - choosing it opens Settings › Connectors with the Dropbox row pointed at, reading Not connected and Ask your admin to set this up., with no Connect button
proof: none
```

```example
id: chat-thread.attach-context.x.grace-puts-the-box-in-create-document-mode
rules: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section]
case: none
states: []
given:
  - Grace is in New Chat with an empty box
when: she opens the Add menu and chooses Document under Create, then chooses Sheet the same way, then presses Backspace with the cursor at the start of the box
then:
  - the menu ends with Create, then Document, Presentation, Sheet and App, each with its mark
  - choosing Document closes the menu and shows the document mark and Create document in the bar after Improve Prompt, with no chip above the box; the box's empty line reads Describe the document you want, and the cursor is in the box
  - choosing Sheet replaces it with the sheet mark and Create sheet, and the empty line reads Describe the sheet you want
  - no document or sheet exists anywhere yet
  - the Backspace takes the mode off, and the empty line reads as before
proof: none
```

## 4. Ripple
None: this action holds no link and writes no record, so nothing can ripple. A ripple can only
exist once there is a store, which is q.chat-composer-what-a-saved-prompt-is-stored-as. It reads
the organization's drive connections the settings row names, and changes none of them: a
connection an admin removes or turns off on the platform simply turns that drive's row back to
Connect and its name (chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections).

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.attach-context~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Attaching a chip happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person brings the next ask's papers in | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.attach-context.k.outside | outside | n/a: nothing goes out to anyone; a drive's recent list, its picker and a picked file's copy read the organization's account through its one connection (chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections), and the pickers' own reads stay out of scope (feat.chat-composer.scope.cloud-pickers-in-detail) |
| chat-thread.attach-context.k.outside-value | outside-value | n/a: nothing leaves the box; an attachment is a chip in the person's own message until they send it |
| chat-thread.attach-context.k.deleted-link | deleted-link | n/a: a chip holds no id this action reads again, so a document deleted after it was attached is the send's problem, not the composer's |
| chat-thread.attach-context.k.read-cap | read-cap | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse |
| chat-thread.attach-context.k.wrong-file | wrong-file | n/a: the upload accepts any file type with no filter, which the PRD names as its own gap; dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling answered q.chat-composer-which-file-types-upload-accepts: any type, with only a size ceiling, and no figure for the ceiling yet |
| chat-thread.attach-context.k.same-time | same-time | n/a: nothing is stored, so two people cannot write over each other; the chips sit in one person's own box |
| chat-thread.attach-context.k.copy | copy | n/a: attaching makes no record, so there is nothing to copy |
| chat-thread.attach-context.k.who-may | who-may | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections |
| chat-thread.attach-context.k.time | time | n/a: nothing here is timed; the toast and the menus are drawing, not deadlines |
| chat-thread.attach-context.k.empty-input | empty-input | chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list |

## 7. Screen text that must match
None: the words on its controls are the screens page's rows.

## 8. Open questions
The questions this page waits on are on [feature-chat-composer.md](../feature-chat-composer.md): which file types an upload takes, whether this bar replaces the model picker and the Apps menu (it does; a new model button came back under the box on 2026-12-01, chat-thread.pick-a-model), and the load numbers a real picker would need.

---
id: book.answer-chat-thread-tag-in-an-ask
kind: generated
title: What happens when someone does this: Tag a person or a resource at the cursor in an ask
status: generated
---

# What happens when: Tag a person or a resource at the cursor in an ask

Action `chat-thread.tag-in-an-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/tag-in-an-ask.md](../part-1-chat/chat-thread/tag-in-an-ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "@ typed at the start of a word: a menu at the cursor with headings Playbooks, Templates, Review tables and Artifacts, two items each, newest first, the typed words as a search line, and View all at its foot; no Web; no people in the New Chat box, where Clavia's agent answers, and the thread's people first in every other chat box" on The ask box (at the cursor, opening downward); "Add to chat, greyed while nothing is picked; Add <n> to chat once n is 2 or more; <n> selected at the left of the foot, empty while none" on The ask box (the foot of screen.composer.source-window); "no visible title: the top row is the search, Search your playbooks, templates and documents, with the close at its right, and the window is named Add context for screen readers only (pm:answers.md "Why do we have an add context header here that is not even present in prototype?"); under it the tabs All, Playbooks, Templates, Review tables and Artifacts, each with its count; no Web and no Projects tab. Until 2026-12-01 this row said Add context was the window's title, which the prototype never drew" on The ask box (a window over the chat, opened by Add context on the bar or View all in the @ menu); "Add context (the tooltip) in the box where Clavia's agent answers, drawn as the chat input prototype's context mark, and Tag drawn as an @ in every other box; the control has no label, and until Atlas LB-1562 it was an @ with the tooltip Tag everywhere (pm:answers.md "the + reads Add files and the @ control reads Add context")" on The ask box (second in the control row. In the box where Clavia's agent answers, Add context opens the Add context window (screen.composer.source-window), not the @ menu (pm:answers.md "Sixth one is correct."); in every other box Tag writes an @ at the caret, which opens the @ menu (screen.composer.at-menu)).
- **Where the code starts it:** `screen.composer.tag`.
- **Its own rules:** 8 (8 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Typing @, pressing Tag, or pressing Add context and picking in the Add context window, to tag a resource at the cursor as the ask is written. Since 2026-11-30 (Atlas LB-1562, Harshal Kotti's answers for the PM team) a tag is a pill in the words, the New Chat box's @ menu lists no people (every other box keeps the thread's people first), no box lists Web, every kind is listed newest first, and the Add context window's tabs, search and confirm follow the chat input prototype.

Its single rule and that rule's example left chat-thread.compose-an-ask in the split of 2026-11-29 (chg.2026-11-29.split-compose-an-ask), whole but for their ids. The source is the PM's PRD of 2026-11-28.

(from [part-1-chat/chat-thread/tag-in-an-ask.md](../part-1-chat/chat-thread/tag-in-an-ask.md))

## 2. Rules it follows

#### chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out · Typing @ opens a menu at the cursor: no people in the New Chat box, the thread's people first in every other box, and never Web, Agents, Skills or Projects
**When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing two items per resource kind — Playbooks, Templates, Review tables, Artifacts — under a heading each, with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the Add context window. **Where** the box is the one Clavia's agent answers in, the New Chat box, docked or not, **the system shall not** list people. **Where** the box is any other chat box, **the system shall** list the people on the thread first, above the resource kinds. **The system shall not** list Web, Agents, Skills or Projects in any box. **When** the person chooses an item, **the system shall** replace the @ text with a tag (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words).
- Status: decided; answered: q.chat-composer-skills-left-out-against-the-skill-chip, q.chat-composer-at-menu-lists-people, q.chat-composer-at-menu-people-in-other-boxes, q.chat-composer-web-in-add-context.
- Example chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed: Given Grace is typing in the New Chat box, where Clavia's agent answers, in a conversation that Priya and Tom are on, and the Acme NDA playbook exists. When she types "check @acm" and picks Acme NDA playbook from the menu, then types " for termination". Then the menu opened at the cursor, downward, with headings for Playbooks, Templates, Review tables and Artifacts only; no person (not Priya, not Tom), no Web, and no Agent, Skill or Project was listed anywhere in it; acm was mirrored as the search line at the top while she typed; the @acm became an Acme NDA playbook pill inside the words, between "check" and "for termination", and nothing new appeared in the chip row above the box.
- Example chat-thread.tag-in-an-ask.x.another-box-lists-the-threads-people-first: Given Grace is typing in a chat box where no agent answers, on a thread that Priya and Tom are on, and the Acme NDA playbook exists. When she types @. Then the menu lists Priya and Tom first, above the Playbooks heading; no Web, Agent, Skill or Project is listed.

#### chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words · A tagged item is a pill inside the words, at the cursor; only an attached file sits above the box
**When** a person picks a playbook, a template, a review table or an artifact, from the @ menu or from the Add context window, **the system shall** put it in the words as a pill at the cursor, where the @ text was or where the cursor stood, **and shall** keep it there as the person types around it. **The system shall not** put a tagged item in the chip row above the box; that row holds attached files only (chat-thread.attach-context.r.every-attachment-is-the-same-chip).
- Status: decided; answered: q.chat-composer-tags-inline-or-chips.
- Example chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed: Given Grace is typing in the New Chat box, where Clavia's agent answers, in a conversation that Priya and Tom are on, and the Acme NDA playbook exists. When she types "check @acm" and picks Acme NDA playbook from the menu, then types " for termination". Then the menu opened at the cursor, downward, with headings for Playbooks, Templates, Review tables and Artifacts only; no person (not Priya, not Tom), no Web, and no Agent, Skill or Project was listed anywhere in it; acm was mirrored as the search line at the top while she typed; the @acm became an Acme NDA playbook pill inside the words, between "check" and "for termination", and nothing new appeared in the chip row above the box.

#### chat-thread.tag-in-an-ask.r.backspace-takes-a-whole-pill · Backspace just after a pill in the words takes the whole pill off in one press
**When** the person presses Backspace with no text selected and the cursor just after a pill in the words, or after the one space that follows it, **the system shall** take the whole pill off in that one press, with that space, **and shall not** leave part of the pill's name behind as words.
- Status: decided; answered: q.chat-composer-tags-inline-or-chips.
- Example chat-thread.tag-in-an-ask.x.backspace-takes-the-pill-whole: Given Grace's New Chat box reads "check ", then an Acme NDA playbook pill, then " now". When she puts the cursor just after the pill and presses Backspace once. Then the whole pill is gone, and the box reads "check  now" with no letter of Acme NDA left.

#### chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill · A tag stays one whole pill in the sent message, even with no space before it, and the chat's name shows its label without the @
**When** a person sends words that hold a tagged playbook, template or artifact, **the system shall** draw that tag in the sent message as one pill with the item's whole name, as soon as it is sent and again after the page is reloaded, wherever the pill stood in the words, right after a word with no space between them included, **and shall not** draw it as an @ followed by the name as loose words, or a pill of its first word only. **Where** a chat is named after its first message, **the system shall** show each tagged item in the chat's name, in the header and in the chat lists, as its label without the @. The send carries a space before a pill that touches the word before it.
- Status: decided; answered: q.chat-composer-tags-inline-or-chips.
- Example chat-thread.tag-in-an-ask.x.a-tag-after-a-word-is-one-pill-when-sent: Given Grace is on New Chat, and the playbook "QA test only - part-2-playbooks-screens - 5" exists and she may open it. When she adds that playbook from Add context, puts the cursor before its pill, types "Give me sumary of this laybook" so the words touch the pill, and sends, then reloads the page. Then the sent message reads "Give me sumary of this laybook", a space, then one pill reading "QA test only - part-2-playbooks-screens - 5", both at once and after the reload; no "@" shows in the sent message, and no word of the playbook's name shows outside the pill; the chat's name in the header and in History reads "Give me sumary of this laybook QA test only - part-2-playbooks-screens - 5", with no @; Clavia's reply reads the tagged playbook, as before.

#### chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window · Add context on the bar opens the Add context window, not the @ menu
**When** a person presses Add context on the bar of the box where Clavia's agent answers, **the system shall** open the Add context window, the same window View all opens, **and shall not** write an @ into the words. Typing @ still opens the @ menu at the cursor.
- Status: decided; answered: q.chat-composer-add-context-opens-the-source-window, q.chat-composer-bar-labels.
- Example chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks: Given Grace may open five playbooks and two templates; she is on New Chat with the cursor in the box. When she presses Add context, looks at All, opens Playbooks, searches "acme", ticks two playbooks and presses the confirm. Then the Add context window opened and no @ was written into the words; the tabs read All, Playbooks, Templates, Review tables, Artifacts; there is no Web tab and no Projects tab; All showed her three newest playbooks and both templates, each under its heading and newest first; before she ticked anything the confirm read Add to chat, greyed, and the foot's left said nothing; the search on Playbooks showed playbooks only; after two ticks the foot said 2 selected and the confirm read Add 2 to chat; the two playbooks landed as pills in the words at the cursor, and the window closed.

#### chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked · The Add context window has five tabs, All shows the three newest of each kind, search stays in the open tab, and Add to chat counts what is picked
**When** the Add context window opens, **the system shall** show the tabs All, Playbooks, Templates, Review tables and Artifacts, in that order, with no Web tab and no Projects tab. On All **the system shall** show the three most recent items of each kind under its heading; a kind's own tab **shall** list every item of that kind. **When** the person searches, **the system shall** look in the open tab only, and on All in every kind. **When** the person presses Escape while the search holds words, **the system shall** clear the search and keep the window open; **when** they press Escape with the search empty, **the system shall** close the window. **The system shall** say n selected at the left of the foot while n items are picked, and nothing while none are; the confirm **shall** read Add to chat and stay greyed while nothing is picked, and read Add n to chat once n is 2 or more. **When** the person confirms, **the system shall** put each picked item in the words as a pill (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words) and close the window.
- Status: decided; answered: q.chat-composer-add-context-confirm-words, q.chat-composer-add-context-search-scope, q.chat-composer-add-context-projects-tab, q.chat-composer-add-context-all-tab, q.chat-composer-web-in-add-context.
- Example chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks: Given Grace may open five playbooks and two templates; she is on New Chat with the cursor in the box. When she presses Add context, looks at All, opens Playbooks, searches "acme", ticks two playbooks and presses the confirm. Then the Add context window opened and no @ was written into the words; the tabs read All, Playbooks, Templates, Review tables, Artifacts; there is no Web tab and no Projects tab; All showed her three newest playbooks and both templates, each under its heading and newest first; before she ticked anything the confirm read Add to chat, greyed, and the foot's left said nothing; the search on Playbooks showed playbooks only; after two ticks the foot said 2 selected and the confirm read Add 2 to chat; the two playbooks landed as pills in the words at the cursor, and the window closed.

#### chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first · In the Add context window and the @ menu every kind's items are listed newest first, on every tab
**When** the Add context window or the @ menu lists a kind's items, on All, on the kind's own tab, under a search, or under the @ menu's heading, **the system shall** list them newest first: playbooks by their last change, artifacts by when they were made, and templates newest first.
- Status: decided; answered: q.chat-composer-items-newest-first, q.chat-composer-add-context-all-tab.
- Example chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks: Given Grace may open five playbooks and two templates; she is on New Chat with the cursor in the box. When she presses Add context, looks at All, opens Playbooks, searches "acme", ticks two playbooks and presses the confirm. Then the Add context window opened and no @ was written into the words; the tabs read All, Playbooks, Templates, Review tables, Artifacts; there is no Web tab and no Projects tab; All showed her three newest playbooks and both templates, each under its heading and newest first; before she ticked anything the confirm read Add to chat, greyed, and the foot's left said nothing; the search on Playbooks showed playbooks only; after two ticks the foot said 2 selected and the confirm read Add 2 to chat; the two playbooks landed as pills in the words at the cursor, and the window closed.

#### chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag · Web is not a kind in the @ menu or the Add context window; Web search is a tool in the + menu only
**The system shall not** offer Web as a kind to tag: the @ menu has no Web heading and the Add context window has no Web tab. Web search **shall** stay a tool in the + menu, as a chip above the box, and ticking it **shall** turn web search on for the message it is sent with, as screen.composer.web-search does (dec.2026-12-02.web-search-and-deep-research-reach-the-agent).
- Status: decided; answered: q.chat-composer-web-in-add-context.
- Example chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks: Given Grace may open five playbooks and two templates; she is on New Chat with the cursor in the box. When she presses Add context, looks at All, opens Playbooks, searches "acme", ticks two playbooks and presses the confirm. Then the Add context window opened and no @ was written into the words; the tabs read All, Playbooks, Templates, Review tables, Artifacts; there is no Web tab and no Projects tab; All showed her three newest playbooks and both templates, each under its heading and newest first; before she ticked anything the confirm read Add to chat, greyed, and the foot's left said nothing; the search on Playbooks showed playbooks only; after two ticks the foot said 2 selected and the confirm read Add 2 to chat; the two playbooks landed as pills in the words at the cursor, and the window closed.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched. Tagging at the cursor happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person tags in the next ask.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, tagging makes no record, so there is nothing to copy.
- **deleted-link**: n/a, a tag holds no id this action reads again; what the send does with it is the send's.
- **empty-input**: [chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked](../part-1-chat/chat-thread/tag-in-an-ask.md) · The Add context window has five tabs, All shows the three newest of each kind, search stays in the open tab, and Add to chat counts what is picked (decided; answered: q.chat-composer-add-context-confirm-words, q.chat-composer-add-context-search-scope, q.chat-composer-add-context-projects-tab, q.chat-composer-add-context-all-tab, q.chat-composer-web-in-add-context).
- **outside**: n/a, a tag stays in the person's own box, and nothing goes out of the workspace by tagging.
- **same-time**: n/a, a tag is stored nowhere, so two people cannot write over each other's.
- **time**: n/a, nothing in tagging turns on a date or a timer.
- **who-may**: n/a, anybody who may write in the box may tag, as who_may names; the tag is part of their own unsent message.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-add-context-all-tab](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The PRD says All shows a few items per kind, a sample and not a full list. The prototype's All lists every item of each kind under its heading. Which? If no answer: every item of each kind on All, as the prototype does.
- [q.chat-composer-add-context-confirm-words](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The PRD's source window confirms with Use none, Use 1 source or Use n sources. The prototype's reads Add to chat, greyed while nothing is picked, Add n to chat once 2 or more are, and says n selected at the left. Which words? If no answer: the prototype's: Add to chat, Add n to chat and n selected.
- [q.chat-composer-add-context-opens-the-source-window](../part-1-chat/feature-chat-composer.md) (two-way door, answered): What does the Add context control on the bar open? The book's screen row says the @ control opens the same menu as typing @ at the cursor. The prototype's Add context opens the Add context window, the one View all opens. If no answer: the Add context window, as the prototype does.
- [q.chat-composer-add-context-projects-tab](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The prototype's Add context window has a Projects tab. The PRD leaves Projects out of the @ menu and the source window. Is there a Projects tab? If no answer: no Projects tab.
- [q.chat-composer-add-context-search-scope](../part-1-chat/feature-chat-composer.md) (two-way door, answered): What does a search in the Add context window look through? The PRD says a flat list across all kinds. The prototype searches the tab that is open, and every kind on All. If no answer: the open tab only, and every kind on All, as the prototype does.
- [q.chat-composer-at-menu-lists-people](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Does the chat box's @ menu list people? The PRD puts the people in the thread first, and the prototype draws a People heading too. If no answer: yes: the people in the thread come first, as the PRD and the prototype have it.
- [q.chat-composer-at-menu-people-in-other-boxes](../part-1-chat/feature-chat-composer.md) (two-way door, answered): q.chat-composer-at-menu-lists-people took people out of the @ menu of the box where Clavia's agent answers, the New Chat box. Should every other chat box lose people under @ too? If no answer: no: only the New Chat box, where Clavia's agent answers, lists no people; every other chat box keeps the thread's people first under @.
- [q.chat-composer-bar-labels](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The chat input prototype (prototype/chat-input-v1, Atlas LB-1562) draws the bar as Add files, Add context, Improve prompt, Save as prompt, Dictate, Send, with a Save as prompt control beside Send while the person writes. The book says Add, Tag, Improve Prompt, a flexible gap, Dictate, Send, and chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once shows no way to save while writing. Should the book change? If no answer: no, drop the Save as prompt control and the new labels and keep the six decided controls.
- [q.chat-composer-items-newest-first](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Should templates come newest first in the Add context window and the @ menu, as playbooks and artifacts do? If no answer: yes: every kind's items are listed newest first, on every tab.
- [q.chat-composer-skills-left-out-against-the-skill-chip](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The PRD leaves Agents and Skills out of the @ menu and the source window, because each has its own way in. But the ask already carries a picked skill as its own chip whose id is sent with the message, and the agent really reads it (chat-thread.ask.r.a-picked-skill-is-loaded, feat.chat-ask.scope.pills-are-only-words). So one page says a skill is not offered here and another says a skill is the one chip that is not decoration. Which stands? If no answer: the skill library keeps its own entry point and stays out of the @ menu, as this PRD has it, and the skill chip keeps working from where it is.
- [q.chat-composer-tags-inline-or-chips](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Where does a tagged item sit in the box? The PRD says only that choosing an item replaces the @ text with a tag, and today the book puts every chip, tag and file alike, in a row above the box. The prototype draws a tagged playbook, template, review table or artifact as a pill inside the words, at the cursor, and only an attached file as a chip above the box. If no answer: a tagged item is a pill inside the words at the cursor, and only an attached file is a chip above the box, as the prototype draws it.
- [q.chat-composer-web-in-add-context](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Is Web a kind in the Add context window and the @ menu? The PRD's source window has a Web tab (pm:request-2026-11-28-chat-composer-and-prompts.md "Tabs: All, Web, Playbooks, Templates, Review tables, Artifacts."). The prototype has no Web tab and offers Web search only as a tool in the + menu (proto:chat-input-v1/chat-input.html "['globe','Web search','web:Web search']"). The build leaves Web out of both today. If no answer: leave Web out of the Add context window and the @ menu, and keep Web search as a + menu tool, as the prototype does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).

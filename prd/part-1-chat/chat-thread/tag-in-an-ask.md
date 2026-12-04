---
id: chat-thread.tag-in-an-ask
kind: action
thing: chat-thread
verb: domain
title: Tag a person or a resource at the cursor in an ask
feature: feat.chat-composer.scope.inline-tagging
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.tag]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: [chat-thread.compose-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out -> chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, chat-thread.compose-an-ask.x.a-tag-replaces-what-was-typed -> chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed]
---

# Tag a person or a resource at the cursor in an ask

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-tag-in-an-ask.md](../../answers/chat-thread-tag-in-an-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Typing @, pressing Tag, or pressing Add context and picking in the Add context window, to tag a resource at the cursor as the ask is written. Since 2026-11-30 (Atlas LB-1562, Harshal Kotti's answers for the PM team) a tag is a pill in the words, the New Chat box's @ menu lists no people (every other box keeps the thread's people first), no box lists Web, every kind is listed newest first, and the Add context window's tabs, search and confirm follow the chat input prototype.

Its single rule and that rule's example left chat-thread.compose-an-ask in the split of 2026-11-29 (chg.2026-11-29.split-compose-an-ask), whole but for their ids. The source is the PM's PRD of 2026-11-28.

## 2. Rules

#### chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out · Typing @ opens a menu at the cursor: no people in the New Chat box, the thread's people first in every other box, and never Web, Agents, Skills or Projects
**When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing two items per resource kind — Playbooks, Templates, Review tables, Artifacts — under a heading each, with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the Add context window. **Where** the box is the one Clavia's agent answers in, the New Chat box, docked or not, **the system shall not** list people. **Where** the box is any other chat box, **the system shall** list the people on the thread first, above the resource kinds. **The system shall not** list Web, Agents, Skills or Projects in any box. **When** the person chooses an item, **the system shall** replace the @ text with a tag (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words).

```rule
id: chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-skills-left-out-against-the-skill-chip, q.chat-composer-at-menu-lists-people, q.chat-composer-at-menu-people-in-other-boxes, q.chat-composer-web-in-add-context]
examples: [chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed, chat-thread.tag-in-an-ask.x.another-box-lists-the-threads-people-first]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Typing @ opens a menu at the cursor, opening downward and kept on screen."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Agents and Skills are left out."
  - pm:answers.md "at the rate menu should never have people. It is mistake in the prototype"
  - pm:answers.md "no"
  - pm:answers.md "Please update the PRD that web will not be part of that context menu."
  - fe:clavia/chat/Composer.tsx "tagMenu(cp ? [] : tagReads.people, tagReads.kinds, q)"
```

**People left the New Chat box's @ menu on 2026-11-30, and only that box's.** The PRD put the people in the thread first and the prototype draws a People heading; Harshal Kotti, acting for the PM team, called that a mistake in the prototype (q.chat-composer-at-menu-lists-people), and later the same day kept the thread's people first in every other chat box (q.chat-composer-at-menu-people-in-other-boxes). The New Chat box is the one Clavia's agent answers in, which the code calls the copilot box. **Leaving Skills out collides with what the ask already does.** chat-thread.ask.r.a-picked-skill-is-loaded carries a skill as its own chip whose id travels with the message; q.chat-composer-skills-left-out-against-the-skill-chip settled it as two entry points.

#### chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words · A tagged item is a pill inside the words, at the cursor; only an attached file sits above the box
**When** a person picks a playbook, a template, a review table or an artifact, from the @ menu or from the Add context window, **the system shall** put it in the words as a pill at the cursor, where the @ text was or where the cursor stood, **and shall** keep it there as the person types around it. **The system shall not** put a tagged item in the chip row above the box; that row holds attached files only (chat-thread.attach-context.r.every-attachment-is-the-same-chip).

```rule
id: chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-tags-inline-or-chips]
examples: [chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed]
proofs: []
sources:
  - pm:answers.md "only the attachment will go like cheap over the box. Remaining pills that are tagged will remain in line"
```

#### chat-thread.tag-in-an-ask.r.backspace-takes-a-whole-pill · Backspace just after a pill in the words takes the whole pill off in one press
**When** the person presses Backspace with no text selected and the cursor just after a pill in the words, or after the one space that follows it, **the system shall** take the whole pill off in that one press, with that space, **and shall not** leave part of the pill's name behind as words.

```rule
id: chat-thread.tag-in-an-ask.r.backspace-takes-a-whole-pill
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-tags-inline-or-chips]
examples: [chat-thread.tag-in-an-ask.x.backspace-takes-the-pill-whole]
proofs: []
sources:
  - pm:answers.md "Remaining pills that are tagged will remain in line"
  - fe:clavia/chat/input/richDoc.ts "if (p) return { doc: replaceRange(doc, p.from, p.to, []), caret: p.from }"
  - fe:clavia/chat/input/RichInput.tsx "Backspace after a pill takes the whole pill"
```

**A pill is one thing, so it goes as one thing.** The PM made a tag a pill in the words; Backspace taking it letter by letter would turn it back into loose words that no longer point at anything. Written from the build on Harshal Kotti's ask that everything built be in the book.

#### chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill · A tag stays one whole pill in the sent message, even with no space before it, and the chat's name shows its label without the @
**When** a person sends words that hold a tagged playbook, template or artifact, **the system shall** draw that tag in the sent message as one pill with the item's whole name, as soon as it is sent and again after the page is reloaded, wherever the pill stood in the words, right after a word with no space between them included, **and shall not** draw it as an @ followed by the name as loose words, or a pill of its first word only. **Where** a chat is named after its first message, **the system shall** show each tagged item in the chat's name, in the header and in the chat lists, as its label without the @. The send carries a space before a pill that touches the word before it.

```rule
id: chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-tags-inline-or-chips]
examples: [chat-thread.tag-in-an-ask.x.a-tag-after-a-word-is-one-pill-when-sent]
proofs: []
sources:
  - pm:answers.md "Remaining pills that are tagged will remain in line"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Choosing an item replaces the @ text with a tag."
  - fe:clavia/chat/input/richDoc.ts "if (out && !/\s$/.test(out)) out += ' '"
  - fe:clavia/chat/Composer.tsx "const t = (cp ? sendText(doc) : text).trim()"
  - fe:data/chatCase.ts "export const caseTitle = (s: string | undefined): string | undefined =>"
```

**A tag is one thing in the box, so it is one thing once sent.** Found on QA on 2026-12-01: words typed before a pill ("…laybook" then the pill) sent "laybook@QA test only - …", and the sent message showed it as plain text and the chat's name as raw "@…". The send now puts a space before such a pill, and the sent message's renderer (the SDK patch, app/patches/sdk2/) matches each tagged item's whole name at any @, so messages already saved without the space draw whole too. Tags of a person or a review table are not sent by type and id, so they are not drawn whole after a reload; that is F-2026-12-01-310613's open stored-data question.

#### chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window · Add context on the bar opens the Add context window, not the @ menu
**When** a person presses Add context on the bar of the box where Clavia's agent answers, **the system shall** open the Add context window, the same window View all opens, **and shall not** write an @ into the words. Typing @ still opens the @ menu at the cursor.

```rule
id: chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-add-context-opens-the-source-window, q.chat-composer-bar-labels]
examples: [chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks]
proofs: []
sources:
  - pm:answers.md "Sixth one is correct."
  - pm:answers.md "the + reads Add files and the @ control reads Add context"
```

#### chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked · The Add context window has five tabs, All shows the three newest of each kind, search stays in the open tab, and Add to chat counts what is picked
**When** the Add context window opens, **the system shall** show the tabs All, Playbooks, Templates, Review tables and Artifacts, in that order, with no Web tab and no Projects tab. On All **the system shall** show the three most recent items of each kind under its heading; a kind's own tab **shall** list every item of that kind. **When** the person searches, **the system shall** look in the open tab only, and on All in every kind. **When** the person presses Escape while the search holds words, **the system shall** clear the search and keep the window open; **when** they press Escape with the search empty, **the system shall** close the window. **The system shall** say n selected at the left of the foot while n items are picked, and nothing while none are; the confirm **shall** read Add to chat and stay greyed while nothing is picked, and read Add n to chat once n is 2 or more. **When** the person confirms, **the system shall** put each picked item in the words as a pill (chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words) and close the window.

```rule
id: chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked
ears: complex
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-add-context-confirm-words, q.chat-composer-add-context-search-scope, q.chat-composer-add-context-projects-tab, q.chat-composer-add-context-all-tab, q.chat-composer-web-in-add-context]
examples: [chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks]
proofs: []
sources:
  - pm:answers.md "It should be same as the prototype."
  - pm:answers.md "search should only look in the only for the open tab. The current behavior is correct."
  - pm:answers.md "Don't have projects tab for now."
  - pm:answers.md "So only the recent three items of each kind."
  - proto:chat-input-v1/chat-input.html "addB.textContent=n>1?`Add ${n} to chat`:'Add to chat';sum.textContent=n?`${n} selected`:''"
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Escape steps back before it closes."
  - fe:clavia/chat/SourcePicker.tsx "onEscape={(close) => (query ? setQuery('') : close())}"
```

**This replaces three lines of the PRD of 2026-11-28.** Its confirm read Use none, Use 1 source or Use n sources; its search returned a flat list across all kinds; and its All showed a few items per kind, which the three most recent now make exact. Its Web tab is gone too (chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag). **Escape clearing the search first is the PRD's own step back** (chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard), written here as built.

#### chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first · In the Add context window and the @ menu every kind's items are listed newest first, on every tab
**When** the Add context window or the @ menu lists a kind's items, on All, on the kind's own tab, under a search, or under the @ menu's heading, **the system shall** list them newest first: playbooks by their last change, artifacts by when they were made, and templates newest first.

```rule
id: chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-items-newest-first, q.chat-composer-add-context-all-tab]
examples: [chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks]
proofs: []
sources:
  - pm:answers.md "yes all tabs items sorted by newest first"
  - pm:answers.md "So only the recent three items of each kind."
  - fe:clavia/chat/tagSources.ts "as the signed-in person, newest first"
```

**Templates come newest by last change too.** Playbooks come back newest by last change and artifacts by when they were made; since 2026-11-30 the source search (LB | Tag Source Search v5 on QA) asks the template read for its newest change first, before it pages, so a later page never holds a newer template.

#### chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag · Web is not a kind in the @ menu or the Add context window; Web search is a tool in the + menu only
**The system shall not** offer Web as a kind to tag: the @ menu has no Web heading and the Add context window has no Web tab. Web search **shall** stay a tool in the + menu, as a chip above the box, and ticking it **shall** turn web search on for the message it is sent with, as screen.composer.web-search does (dec.2026-12-02.web-search-and-deep-research-reach-the-agent).

```rule
id: chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.web-search-and-deep-research-reach-the-agent
questions: [q.chat-composer-web-in-add-context]
examples: [chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks]
proofs: []
sources:
  - pm:answers.md "Also in the @ tag, there would be no web in the context menu."
  - pm:answers.md "Please update the PRD that web will not be part of that context menu."
  - pm:engineering-2026-12-02-lb-1764.md "Web search and Deep research reach the agent"
```

## 3. Examples

```example
id: chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed
rules: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, chat-thread.tag-in-an-ask.r.a-tagged-item-is-a-pill-in-the-words]
case: none
states: []
given:
  - Grace is typing in the New Chat box, where Clavia's agent answers, in a conversation that Priya and Tom are on, and the Acme NDA playbook exists
when: she types "check @acm" and picks Acme NDA playbook from the menu, then types " for termination"
then:
  - the menu opened at the cursor, downward, with headings for Playbooks, Templates, Review tables and Artifacts only
  - no person (not Priya, not Tom), no Web, and no Agent, Skill or Project was listed anywhere in it
  - acm was mirrored as the search line at the top while she typed
  - the @acm became an Acme NDA playbook pill inside the words, between "check" and "for termination", and nothing new appeared in the chip row above the box
proof: none
```

```example
id: chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks
rules: [chat-thread.tag-in-an-ask.r.add-context-opens-the-add-context-window, chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked, chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag, chat-thread.tag-in-an-ask.r.every-kind-is-listed-newest-first]
case: empty-input
states: []
given:
  - Grace may open five playbooks and two templates; she is on New Chat with the cursor in the box
when: she presses Add context, looks at All, opens Playbooks, searches "acme", ticks two playbooks and presses the confirm
then:
  - the Add context window opened and no @ was written into the words
  - the tabs read All, Playbooks, Templates, Review tables, Artifacts; there is no Web tab and no Projects tab
  - All showed her three newest playbooks and both templates, each under its heading and newest first
  - before she ticked anything the confirm read Add to chat, greyed, and the foot's left said nothing
  - the search on Playbooks showed playbooks only; after two ticks the foot said 2 selected and the confirm read Add 2 to chat
  - the two playbooks landed as pills in the words at the cursor, and the window closed
proof: none
```

```example
id: chat-thread.tag-in-an-ask.x.another-box-lists-the-threads-people-first
rules: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out]
case: none
states: []
given:
  - Grace is typing in a chat box where no agent answers, on a thread that Priya and Tom are on, and the Acme NDA playbook exists
when: she types @
then:
  - the menu lists Priya and Tom first, above the Playbooks heading
  - no Web, Agent, Skill or Project is listed
proof: none
```

```example
id: chat-thread.tag-in-an-ask.x.backspace-takes-the-pill-whole
rules: [chat-thread.tag-in-an-ask.r.backspace-takes-a-whole-pill]
case: none
states: []
given:
  - Grace's New Chat box reads "check ", then an Acme NDA playbook pill, then " now"
when: she puts the cursor just after the pill and presses Backspace once
then:
  - the whole pill is gone, and the box reads "check  now" with no letter of Acme NDA left
proof: none
```

```example
id: chat-thread.tag-in-an-ask.x.a-tag-after-a-word-is-one-pill-when-sent
rules: [chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill]
case: none
states: []
given:
  - Grace is on New Chat, and the playbook "QA test only - part-2-playbooks-screens - 5" exists and she may open it
when: she adds that playbook from Add context, puts the cursor before its pill, types "Give me sumary of this laybook" so the words touch the pill, and sends, then reloads the page
then:
  - the sent message reads "Give me sumary of this laybook", a space, then one pill reading "QA test only - part-2-playbooks-screens - 5", both at once and after the reload
  - no "@" shows in the sent message, and no word of the playbook's name shows outside the pill
  - the chat's name in the header and in History reads "Give me sumary of this laybook QA test only - part-2-playbooks-screens - 5", with no @
  - Clavia's reply reads the tagged playbook, as before
proof: none
```

## 4. Ripple
None: this action holds no link and writes no record, so nothing can ripple. A ripple can only
exist once there is a store, which is q.chat-composer-what-a-saved-prompt-is-stored-as.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.tag-in-an-ask~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Tagging at the cursor happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person tags in the next ask | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.tag-in-an-ask.k.same-time | same-time | n/a: a tag is stored nowhere, so two people cannot write over each other's |
| chat-thread.tag-in-an-ask.k.copy | copy | n/a: tagging makes no record, so there is nothing to copy |
| chat-thread.tag-in-an-ask.k.outside | outside | n/a: a tag stays in the person's own box, and nothing goes out of the workspace by tagging |
| chat-thread.tag-in-an-ask.k.who-may | who-may | n/a: anybody who may write in the box may tag, as who_may names; the tag is part of their own unsent message |
| chat-thread.tag-in-an-ask.k.time | time | n/a: nothing in tagging turns on a date or a timer |
| chat-thread.tag-in-an-ask.k.empty-input | empty-input | chat-thread.tag-in-an-ask.r.the-add-context-window-adds-what-is-picked |
| chat-thread.tag-in-an-ask.k.deleted-link | deleted-link | n/a: a tag holds no id this action reads again; what the send does with it is the send's |


## 7. Screen text that must match
None: the words on its controls are the screens page's rows.

## 8. Open questions
None open. Its questions are on [feature-chat-composer.md](../feature-chat-composer.md), every one answered.

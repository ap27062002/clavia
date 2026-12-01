---
id: dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window
kind: decision
title: The composer's Add from Repository picker is the chat input prototype's filter window, with no tabs and no group headings
status: agreed
---

# The composer's Add from Repository picker is the chat input prototype's filter window, with no tabs and no group headings

## 1. Question
How does the composer's Add from Repository picker narrow its documents: the PM's PRD of 2026-11-28 (All, Counterparty and Type tabs, group headings that take a whole group), or the chat input prototype's window (a search and five filters over one flat list)?

## 2. Choice

```decision
id: dec.2026-12-01.the-repository-picker-is-the-prototypes-filter-window
question: How does the composer's Add from Repository picker narrow its documents?
options: [the chat input prototype's window: a search that also takes a pasted link, the Counterparty, Type, Format, Owner and Modified filters, each a menu of its values with a count, Clear filters, one flat list most recently changed first, and Cancel / Add to chat; no tabs and no group headings | the PRD's picker: All, Counterparty and Type tabs with counts, and group headings that select a whole group and show a dash when part-selected]
chosen: the chat input prototype's window: a search that also takes a pasted link, the Counterparty, Type, Format, Owner and Modified filters, each a menu of its values with a count, Clear filters, one flat list most recently changed first, and Cancel / Add to chat; no tabs and no group headings
reason: Harshal Kotti, acting for the PM team, on 2026-12-01, pm:answers.md "add from repository modal is completely different in the cloud artifact versus our versus our implementation please match them exactly", and asked whether the book should change to match, pm:answers.md "do this"
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-repository-picker-is-the-prototype-window]
changes: [chat-thread.attach-context.r.the-repository-picker-narrows-by-filters-in-one-flat-list, chat-thread.attach-context.r.a-group-heading-takes-the-whole-group, chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, feat.chat-composer.scope.repository-picker, feat.chat-composer.scope.menus-and-keys, feat.chat-composer.step.pick-from-repository]
may_change_if: the PM team brings back the PRD's tabs or group headings, or the prototype's window changes
```

## 3. Why
The PM's PRD of 2026-11-28 drew the picker with tabs and group headings, and the book carried it (pm:request-2026-11-28-chat-composer-and-prompts.md "Clicking a group heading selects or deselects the whole group."). The chat input prototype (prototype/chat-input-v1, its Repository window) draws it another way: a search, five filter chips and one flat list, newest first (proto:chat-input-v1/chat-input.html "Search by name, counterparty or type, or paste a link"). Harshal Kotti, for the PM team, asked for the composer to match the prototype exactly, and then for the book to follow. His answer overturns the PRD's "Tabs: All, Counterparty, Type" and "Use tabs rather than filters" for this picker only: the Add context window keeps its tabs.

What stands from the PRD: the confirm stays dead until something is ticked and names the count past one; the search matches name, counterparty and type; and a search that finds nothing says so in words of its own, not the empty repository's.

It is a two-way door. The window reads the same documents as before (the ones the person may open in the Repository), through the same server call, and stores nothing: what changes is how they are narrowed on screen. Nothing reaches a person outside the app, and no one gains or loses a document.

Apoorva Ankit, whose PRD drew the tabs, is told in prd-work/findings/part-1-chat.md.

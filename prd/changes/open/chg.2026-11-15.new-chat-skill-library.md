---
id: chg.2026-11-15.new-chat-skill-library
kind: change
title: A "/" in New Chat's message box opens the skill library, the same as the Word add-in's Ask Clavia
status: open
---

# A "/" in New Chat's message box opens the skill library, the same as the Word add-in's Ask Clavia

## 1. Why
Apoorva Ankit asked, in a Slack direct message to Sujal Aggarwal on 2026-11-15, to put the skill library
LB-840 added to the Word add-in's Ask Clavia tab into New Chat too, Clavia's main chat
([request](../../../prd-work/pm/request-2026-11-15-new-chat-skill-library.md)). The same skills (the 14
legal skills attached to `clavia_agent`, Clavia's own 5 working skills hidden) and the same picked-skill
behaviour (Clavia loads it for that answer) as LB-840 (Apoorva Ankit, Atlas LB-840 comment
`e_6af960e6c1326275f4b399e4` and Slack, 2026-11-15); Sujal Aggarwal chose, in chat on 2026-11-15, that it
opens the same way as Word: "/" only, with New Chat's "+" menu Skills submenu going.

New Chat already has a "/" trigger (`screen.composer.token-menu`) that opens a picker and adds a pill, but
that pill is one of a written list of six skills, and today it is flattened into the message's own words
with every other pill (`chat-thread.ask.r.pills-are-flattened-into-the-text`). Nothing downstream ever
learns a skill was picked. This change narrows "/" to the agent's own offered skills, adds the one
highlighted row with its description card (as LB-840's rule), and makes a picked skill ride with its id
instead of being flattened; it also takes out the "+" menu's Skills submenu, the only other way a skill
pill could be added. The PM decisions already reached for the Word add-in's skill library
(`dec.2026-10-27.pm-is-the-reference`, read with the pm answer rows for
`q.legal-document-ask-in-pane-skill-library-which-skills` and `q.legal-document-ask-in-pane-picked-skill`)
are reused here: the request says plainly this is the same behaviour, so no new question is opened.

What the build is expected to touch, for the record and not as a rule: the "/" token mechanism already in
`fe:clavia/chat/Composer.tsx` (`tok: { kind: 'who' | 'skill' ... }`, `tokChoose`) is the one to change —
narrow its skill list to the agent's offered skills, add the description card, and stop the resulting pill
from being joined by `sorted.map((p) => p.label).join`. `cascadeWrap('skills', 'skills', 'Skills')` in the
"+" menu is the row that goes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.ask.r.slash-opens-the-skill-library | added | part-1-chat/chat-thread/ask.md | "/" opens the skill library under the box; a pick becomes one chip; empty and unreadable lists say so; why: request |
| chat-thread.ask.r.a-picked-skill-is-loaded | added | part-1-chat/chat-thread/ask.md | the picked skill's id rides with the message and Clavia loads it for that answer; why: request |
| chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat | added | part-1-chat/chat-thread/ask.md | example; why: request |
| chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read | added | part-1-chat/chat-thread/ask.md | example, call-fails; why: request |
| chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill | added | part-1-chat/chat-thread/ask.md | example; why: request |
| chat-thread.ask.k.empty-input | added | part-1-chat/chat-thread/ask.md | other-cases row for the new rule; why: request |
| chat-thread.ask.k.call-fails | added | part-1-chat/chat-thread/ask.md | other-cases row for the new rule; why: request |
| chat-thread.ask.r.pills-are-flattened-into-the-text | changed | part-1-chat/chat-thread/ask.md | a skill pill no longer joins the flattened line; it rides as its own chip (see the new rules above); status moves from today to decided; why: request |
| chat-thread.ask.x.pills-are-flattened-into-the-text | changed | part-1-chat/chat-thread/ask.md | example no longer uses a skill pill; why: request |
| feat.chat-ask.scope.pills-are-only-words | changed | part-1-chat/feature-chat-ask.md | prose updated: a skill is now the one pill that is not only words; why: request |
| screen.composer.skills | changed | screens/part-1-chat.md | the Skills row is the Projects ask box's only: the box where Clavia's agent answers has none, so "/" is its only door in; why: request |
| screen.composer.cascade-search | changed | screens/part-1-chat.md | text narrowed to the two remaining cascades (agents, projects); why: request |
| screen.composer.cascade-pick | changed | screens/part-1-chat.md | text narrowed to the two remaining cascades (agents, projects); why: request |
| screen.composer.token-menu | changed | screens/part-1-chat.md | "/" now opens the skill library, not the old six-skill picker; why: request |
| screen.composer.token-pick | changed | screens/part-1-chat.md | picking a skill now adds a "/name" chip whose id rides with the message, instead of a pill that later flattens; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.new-chat-skill-library
why: the PM asked for the skill library already built for the Word add-in's Ask Clavia tab to be put in New Chat too, the same skills, the same picked-skill behaviour, opened by "/" only
decisions: []
added: [chat-thread.ask.r.slash-opens-the-skill-library, chat-thread.ask.r.a-picked-skill-is-loaded, chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat, chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read, chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill, chat-thread.ask.k.empty-input, chat-thread.ask.k.call-fails]
changed: [chat-thread.ask.r.pills-are-flattened-into-the-text, chat-thread.ask.x.pills-are-flattened-into-the-text, feat.chat-ask.scope.pills-are-only-words, screen.composer.skills, screen.composer.cascade-search, screen.composer.cascade-pick, screen.composer.token-menu, screen.composer.token-pick]
removed: []
```

The rows are written in full on their pages; this note names them.

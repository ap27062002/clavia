---
id: chg.2026-12-01.lb-1754-pinned-prompt-always-shows-its-pin
kind: change
title: A pinned prompt's row always shows its solid pin, as the prototype draws it
slice: slice.lb-1754-pinned-prompt-always-shows-its-pin
status: open
---

# A pinned prompt's row always shows its solid pin, as the prototype draws it

## 1. Why
LB-1754: in the chat input's Prompts menu a pinned prompt shows its pin only while the row is
hovered, where the chat input prototype draws it filled and always there. Harshal Kotti, for the PM
team, decided on 2026-12-01 to match the prototype exactly; it is a two-way door (the row's look
alone: nothing is written, deleted or sent, and nobody's rights change), so engineering decided it
and no PM answer is owed.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | changed | part-1-chat/chat-thread/use-the-prompt-library.md | a pinned row always shows its pin, filled, at its right, and on hover the row shows Edit, Delete and Pin; why: d.01, t.01, rule-differs:chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder.lb-1754 |
| chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected | changed | part-1-chat/chat-thread/use-the-prompt-library.md | its then says the row showed its pin with no pointer on it; why: d.01, t.01 |
| screen.composer.prompt-row | changed | screens/part-1-chat.md | the same words on the screen row; why: d.01, d.02, t.02, rule-differs:screen.composer.prompt-row.lb-1754 |
| feat.chat-composer.scope.prompt-library | changed | part-1-chat/feature-chat-composer.md | the scope row carries the pinned pin; why: d.01, t.01 |
| proof.library-a-pinned-prompt-fills-the-box-and-selects-its-first-placeholder | changed | proofs.md | the rule's own proof row now says a pinned row always shows its pin, filled, and that edit and delete wait for hover; why: d.01, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1754-pinned-prompt-always-shows-its-pin
why: LB-1754, decided by engineering (Harshal Kotti) on 2026-12-01: a pinned prompt's row always shows its solid pin on the right, as the chat input prototype draws it
decisions: [dec.2026-12-01.a-pinned-prompt-always-shows-its-pin]
added: []
changed: [chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected, screen.composer.prompt-row, feat.chat-composer.scope.prompt-library, proof.library-a-pinned-prompt-fills-the-box-and-selects-its-first-placeholder]
removed: []
```

### part-1-chat/chat-thread/use-the-prompt-library.md, 2. Rules

#### chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line; a pinned row **shall** always show its pin, filled, at its right, and on hover the row **shall** show Edit, Delete and Pin as the prototype draws them; a pin or an unpin **shall** be remembered and confirmed with a toast.

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.prompt-row | one prompt's name on one line, pinned rows above a hairline; a pinned row always shows its pin, filled, at its right, and edit, delete and pin show on hover | the Prompts list, under Search prompts, with New prompt at its foot | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | proto:chat-input-v1/chat-input.html "#plmenu .pr:has(.pinned) .t1{padding-right:30px}" |

### part-1-chat/feature-chat-composer.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-composer.scope.prompt-library | in | the library under the box: a focused search, pinned above a divider and the rest below, a pinned row's pin always shown filled with edit, delete and pin on hover, the row itself using the prompt, and a plain New prompt link in the footer | a library people do not reach for is a library that was not worth building, so where the actions sit and what a plain click does is the feature | pm:request-2026-11-28-chat-composer-and-prompts.md "Pinned prompts sit above a divider and the rest below it." |

The rows are on their pages. The proof row for the changed rule is in proofs.md.

---
id: chg.2026-12-01.lb-1753-prompt-row-buttons-match-prototype
kind: change
title: A prompt row's edit, delete and pin buttons are drawn as the prototype draws them
slice: slice.lb-1753-prompt-row-buttons-match-prototype
status: open
---

# A prompt row's edit, delete and pin buttons are drawn as the prototype draws them

## 1. Why
Atlas LB-1753 (parent LB-1681, Type Bug, Dev Category UI): the Prompts menu row's Edit, Delete and Pin
buttons must match `prototype/chat-input-v1/chat-input.html`. Harshal Kotti decided on 2026-12-01 that the
prototype is this control's design and that the book rows change in the same change where they said otherwise
(prd-work/pm/engineering-2026-12-01-lb-1753.md, dec.2026-12-01.the-prompt-row-buttons-match-the-prototype).
The code change is in `app/src/clavia/chat/prompts/prompts.css`; no stored field, automation or object changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | changed | part-1-chat/chat-thread/use-the-prompt-library.md | the acts show on the pointer's row, the row the keyboard is inside and the row the keyboard has moved to, and a pinned prompt's pin stays in sight; why: d.01, d.02 |
| screen.composer.prompt-row | changed | screens/part-1-chat.md | the acts show on those rows, and a pinned prompt's pin stays in sight; the pinned row's 30px room (`.prl-row.is-pinned .prl-name`) is given up for the 84px the acts need by source order alone, both naming `.prl-name` at the same specificity, so the 30px rule must stay first; why: d.01, d.02 |
| feat.chat-composer.scope.prompt-library | changed | part-1-chat/feature-chat-composer.md | the scope row said "on hover" too, so it reads the same rule and names dec.2026-12-01.the-prompt-row-buttons-match-the-prototype; why: d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1753-prompt-row-buttons-match-prototype
why: the prompt row's edit, delete and pin buttons match the prototype exactly, as Harshal Kotti decided on 2026-12-01
decisions: [dec.2026-12-01.the-prompt-row-buttons-match-the-prototype]
added: []
changed: [chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, screen.composer.prompt-row, feat.chat-composer.scope.prompt-library]
removed: []
```

### part-1-chat/chat-thread/use-the-prompt-library.md, 2. Rules

#### chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line, with edit, delete and pin showing on the row the pointer is on, on the row the keyboard is inside, and on the row the keyboard has moved to, and a pinned prompt's pin **shall** stay in sight while its row is not hovered, with room held for it; a pin or an unpin **shall** be remembered and confirmed with a toast.

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.prompt-row | one prompt's name on one line, pinned rows above a hairline; edit, delete and pin show on the row the pointer is on, the row the keyboard is inside and the row the keyboard has moved to, and a pinned prompt's pin stays in sight while its row is not hovered (proto:chat-input-v1/chat-input.html "#plmenu .pr:hover .acts,#plmenu .pr.k .acts{visibility:visible}") | the Prompts list, under Search prompts, with New prompt at its foot | chat-thread.use-the-prompt-library | actor.lawyer, actor.legal-admin, actor.requester (every signed-in person since 2026-12-01, pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user") | proto:chat-input-v1/chat-input.html "Search prompts" |

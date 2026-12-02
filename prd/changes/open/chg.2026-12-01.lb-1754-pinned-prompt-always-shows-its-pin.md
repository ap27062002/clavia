---
id: chg.2026-12-01.lb-1754-pinned-prompt-always-shows-its-pin
kind: change
title: A pinned prompt's row always shows its solid pin, as the prototype draws it
status: open
---

# A pinned prompt's row always shows its solid pin, as the prototype draws it

## 1. Why
Harshal Kotti, for the PM team, on 2026-12-01 (Atlas LB-1754): match the chat input prototype exactly.
The library's rule folded a row's three controls — edit, delete and pin — into one hover-only group,
so a pinned prompt showed its pin only while the pointer was on the row, where the prototype draws a
pinned row's pin filled and always there. Engineering decided it (two-way door: it moves no stored
data, deletes nothing, sends nothing and changes nobody's permissions), so no PM answer is owed.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder | changed | part-1-chat/chat-thread/use-the-prompt-library.md | a pinned row always shows its pin, filled, at its right; on hover the row shows Edit, Delete and Pin; why: request |
| chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected | changed | part-1-chat/chat-thread/use-the-prompt-library.md | its then says the row showed its pin with no pointer on it; why: request |
| screen.composer.prompt-row | changed | screens/part-1-chat.md | the same words on the screen row; why: request |
| feat.chat-composer.scope.prompt-library | changed | part-1-chat/feature-chat-composer.md | the scope row carries the pinned pin; why: request |
| proof.library-a-pinned-prompt-fills-the-box-and-selects-its-first-placeholder | changed | proofs.md | the rule's own proof row now says a pinned row always shows its pin, filled, and that edit and delete wait for hover; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1754-pinned-prompt-always-shows-its-pin
why: Harshal Kotti, for the PM team, on 2026-12-01 (Atlas LB-1754): a pinned prompt's row always shows its solid pin on the right, as the chat input prototype draws it
decisions: [dec.2026-12-01.a-pinned-prompt-always-shows-its-pin]
added: []
changed: [chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder, chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected, screen.composer.prompt-row, feat.chat-composer.scope.prompt-library, proof.library-a-pinned-prompt-fills-the-box-and-selects-its-first-placeholder]
removed: []
```

### part-1-chat/chat-thread/use-the-prompt-library.md, 2. Rules

#### chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line; a pinned row **shall** always show its pin, filled, at its right, and on hover the row **shall** show Edit, Delete and Pin as the prototype draws them; a pin or an unpin **shall** be remembered and confirmed with a toast.

The rows are on their pages. A proof row for the changed rule is in proofs.md.

---
id: chg.2026-11-17.chat-turn-reply-rating-dialog
kind: change
title: The dialog that rates a reply shows its field borders, and its reason list opens under its field
slice: slice.chat-turn-reply-rating-dialog
status: open
---

# The dialog that rates a reply shows its field borders, and its reason list opens under its field

## 1. Why
LB-911: the Good response and Bad response dialogs drew the details box with no border and opened the reason
list cut off at the chat's left edge, so the reason Bad response needs was hard to pick. The book missed it: no
rule says how a reply is rated. The fix is styling only, in `app/src/clavia/clavia.css`: the two fields get their
border back, and while the dialog is open the chat column lets the list out. No backend change, and no book row
changes here; the rows for rating a reply are owed as book work.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.f.text | n/a | part-1-chat/chat-turn/00-about.md | kept as written here; the rating dialog under a reply now draws its fields and list in place; why: rule-differs:chat-turn.f.text.reply-rating-dialog, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.chat-turn-reply-rating-dialog
why: the dialog that rates a reply drew its fields with no border and its reason list off to the left; the style is fixed, the book is kept
decisions: []
added: []
changed: []
removed: []
```

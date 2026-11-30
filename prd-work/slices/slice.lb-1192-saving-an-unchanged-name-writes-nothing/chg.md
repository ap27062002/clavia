---
id: chg.2026-11-30.lb-1192-saving-an-unchanged-name-writes-nothing
kind: change
title: Saving a chat's own unchanged name writes nothing and says nothing (LB-1192)
slice: slice.lb-1192-saving-an-unchanged-name-writes-nothing
status: open
---

# Saving a chat's own unchanged name writes nothing and says nothing (LB-1192)

## 1. Why
Atlas LB-1192 asked what happens when somebody opens Rename Chat on a conversation, leaves the name as
it stands and presses Update or Enter. The rule `chat-thread.rename.r.sets-the-name` said only that the
name becomes what was typed, and the prose beside it said the very name the conversation already had was
written again — while the dialog returns before its one write the moment the typed name equals the name
its field opened with. Engineering decided it on 2026-11-30 (Harshal Kotti,
pm:engineering-2026-11-30-lb-1192.md "Saving a chat's same name writes nothing and says nothing."),
carried by dec.2026-11-30.saving-an-unchanged-name-writes-nothing. The code already does it, so this
holds the book fix alone: no code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.rename.r.sets-the-name | changed | part-1-chat/chat-thread/rename.md | the rule now says a save of the name the conversation already has closes the dialog, writes nothing and shows no message, and names dec.2026-11-30.saving-an-unchanged-name-writes-nothing; the prose that said the same name was written again is replaced; why: rule-differs:chat-thread.rename.r.sets-the-name.lb-1192, t.01, t.02 |
| chat-thread.rename.x.sets-the-name | changed | part-1-chat/chat-thread/rename.md | the rule's example gains a second press, on a field that still holds the conversation's own name, so the example carries the new sentence too; why: t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1192-saving-an-unchanged-name-writes-nothing
why: the rule never said what saving the conversation's own name does, and the prose beside it said that name was written again; engineering decided on LB-1192 that the save closes the dialog, writes nothing and shows no message
bug: bug.chat-rename-an-unchanged-name-never-said
decisions: [dec.2026-11-30.saving-an-unchanged-name-writes-nothing]
added: []
changed: [chat-thread.rename.r.sets-the-name, chat-thread.rename.x.sets-the-name]
removed: []
```

### part-1-chat/chat-thread/rename.md, 2. Rules

#### chat-thread.rename.r.sets-the-name · The name becomes what was typed
**When** somebody presses Update, or Enter in the field, with a name in it, **the system shall** replace the conversation's name with the words in the field, with the blank space at each end dropped, close the dialog, and **shall** show the new name in the conversation's header at once; **when** the words in the field, with the blank space at each end dropped, are the name the conversation already has, it **shall** close the dialog, write nothing and show no message (dec.2026-11-30.saving-an-unchanged-name-writes-nothing).

### part-1-chat/chat-thread/rename.md, 3. Examples

```example
id: chat-thread.rename.x.sets-the-name
rules: [chat-thread.rename.r.sets-the-name]
case: n/a: a plain behaviour, not a case
states: []
given:
  - Ana's conversation is called "Where does Acme's v3 liability cap…"
when: Ana chooses Rename, replaces the name with "  Acme cap  " and presses Enter; then she chooses Rename again and presses Update without changing anything in the field
then:
  - the dialog closes and the header reads Acme cap, without the spaces at either end
  - nothing else about the conversation changed
  - the second time the dialog closes as well, and no message shows: nothing was written, because the field held the name the conversation already had
  - read back: Ana opens another screen and comes back with the browser's back button, and the header still reads Acme cap. What a reload keeps is chat-thread.r.a-conversation-is-kept, not this rule
proof: none
```

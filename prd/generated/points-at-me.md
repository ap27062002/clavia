---
id: book.gen-points-at-me
kind: generated
title: Points at me
status: generated
---

# Points at me

Made by `build.py`. Do not edit by hand.

For each thing: every link that points at it, what each end-of-life action does to that link, and every action row that reaches people in its part-way states.

## canvas
None.

## chat-thread
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| chat-turn.l.artifact-thread | chat-turn | id only | cascade chat-thread.remove.r.takes-its-turns | n/a: a conversation has no archive and no archived state; Archive on a conversation shows a message and changes nothing | n/a: conversations are never merged; no action folds two into one |

## chat-turn
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| chat-thread.remove~chat-turn.l.artifact-thread | cascade | chat-thread.remove.r.takes-its-turns |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| chat-thread.ask~chat-turn.s.running | block | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.playbook-thread~chat-turn.s.running | keep | n/a: the existing conversation is returned before anything is written, and no turn of any conversation is read |
| chat-thread.remove~chat-turn.s.running | cascade | chat-thread.remove.r.takes-its-turns |
| chat-thread.rename~chat-turn.s.running | keep | n/a: the write replaces one piece of text on the conversation and leaves the turn list as the same list |
| chat-thread.request-thread~chat-turn.s.running | keep | n/a: this action puts a finished reply in a new conversation and reads no turn of any other |
| chat-thread.seed~chat-turn.s.running | keep | n/a: the write puts a whole conversation in front of the list and reads no turn of any other; the conversation it adds carries no running flag on any turn |
| chat-thread.start~chat-turn.s.running | keep | n/a: nothing in this action reads or writes another conversation's turns; the write it makes puts a conversation in front of the list and touches no turn in any other |

## obj-lb-request
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| obj-lb-request-activity.l.request | obj-lb-request-activity | id only | cascade obj-lb-request.delete.r.takes-the-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no inventory action merges one |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-legal | clear | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-requester | clear | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |

## obj-lb-request-activity
None.

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| obj-lb-request.delete~obj-lb-request-activity.l.request | cascade | obj-lb-request.delete.r.takes-the-thread |

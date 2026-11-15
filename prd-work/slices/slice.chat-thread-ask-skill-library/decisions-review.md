---
slice: slice.chat-thread-ask-skill-library
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, wrote no decision or question of this slice)
judged: b7f0c50dc9d972457385a3d650fc676de5203b9b760a5c80a0f1f951ccaca13a
skill_version: git:629e0ae1 files:a44bee62
---

# Decision review, round 1: slice.chat-thread-ask-skill-library

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 1 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| chat-thread.ask~chat-turn.s.running | no, no field is added or reshaped; the pick still rides only on the next message sent, as today | no, the row keeps today's block behaviour for a person who is mid-turn; nobody who is already inside a running turn gets a different result | no, nothing is removed or expired | no, the box still sends nothing while a turn runs; no extra message, reminder or call happens because of this row | no | no | no |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

## Pre-mortems
It is 3 months later and chat-thread.ask~chat-turn.s.running failed: a lawyer picks a skill while
Clavia is still answering, sends it, and the skill silently never loads because the chip was
dropped instead of carried to the next send. Guard: the row's answer keeps today's code path
exactly (`isGenerating` blocks `onSend` before the box is cleared, so the chip and text stay in the
box; `fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false"`), and `review-cases.md`
round 2 (r1.01, fixed) already re-read that source line by line and confirmed the chip rides
through to the next send unchanged. Guarded.

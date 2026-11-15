---
slice: slice.chat-thread-ask-skill-library
round: 2
status: done
checked: [chat-thread.ask~chat-turn.s.running]
skill_version: git:629e0ae1 files:a44bee62
---

# Case review: slice.chat-thread-ask-skill-library

Rows checked: 1. One-way rows checked: 0 of 0 (no one-way rows and no "no one is part way
through" line in section 1). Round 2 does not renumber: the round-1 `checked:` list names one
row, `chat-thread.ask~chat-turn.s.running`, which `cases.md` still has, and the decider changed
its source in response to r1.01, so it is re-checked here.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.ask~chat-turn.s.running | wrong-fact | fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false" | yes | fixed |

## Notes

- **r1.01 (fixed).** The decider replaced the row's source with
  `fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return false"`. Re-read: the quote is exact
  (`app/src/clavia/chat/CopilotDock.tsx` line 191, inside the `Composer`'s `onSend` prop). This is
  the right fact for the claim: `isGenerating` is the dock's own generating flag (from
  `useCopilotStatus()`, line 149), and when it is true `onSend` returns `false` before any message
  is sent. Composer.tsx still backs the rest of the reason as found in round 1: `submit()` calls
  `onSend` and returns before clearing the box when the result is `false`
  (`fe:clavia/chat/Composer.tsx "const sent = onSend(m ? `${m} — ${t}` : t, extra)"`,
  `fe:clavia/chat/Composer.tsx "if (sent === false) return"`), and Enter calls `submit()`
  unconditionally (`fe:clavia/chat/Composer.tsx "if (e.key === 'Enter' && !e.shiftKey) {"`,
  followed immediately by `submit()`), so a skill chip picked mid-reply and then sent by Enter
  hits this same block, keeping the chip and text in the box exactly as the row's reason says.
  No missed `&&`/limit/early-return around the `isGenerating` check. After the change (the "/"
  skill library wired into New Chat's same Composer), nothing here changes: the block still runs
  before any send, so the pick still only rides with the next message sent, as today. Checked the
  book: `prd/answers/chat-thread-ask.md` confirms "Still running on chat-turn
  (`chat-turn.s.running`): **block**", `prd/generated/grid.md` and `points-at-me.md` both carry
  `chat-thread.ask | chat-turn.s.running | part-way | block`, matching the row's answer and
  two-way door (this is existing, not a new one-way behaviour; it changes no sends, no people
  mid-run, no stored shape, and deletes nothing). No new Given/When/Then (paused person, gone
  linked record, two calls at once) breaks the row: "two calls at once" here is the same
  conversation's own next keystroke, already covered by `isGenerating`'s synchronous check. No
  blocking finding remains open, and no brother rows exist to check (section 4 has only this one
  row, and sections 3, 5, 6, 7 are empty).

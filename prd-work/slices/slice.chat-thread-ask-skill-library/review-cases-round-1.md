---
slice: slice.chat-thread-ask-skill-library
round: 1
status: done
checked: [chat-thread.ask~chat-turn.s.running]
skill_version: git:629e0ae1 files:a44bee62
---

# Case review: slice.chat-thread-ask-skill-library

Rows checked: 1. One-way rows checked: 0 of 0 (no one-way rows and no "no one is part way
through" line in section 1). Not-one-way rows (section 4, in file order): 1 total (sections 3,
5, 6, 7 are all empty), so with fewer than 5 such rows, number 1 is checked —
`chat-thread.ask~chat-turn.s.running`, the only row in the sample.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.ask~chat-turn.s.running | wrong-fact | fe:clavia/chat/CaseChatHeader.tsx "const canSend = chatCase?.can.canSend ?? true" | yes | open |

## Notes

- **r1.01.** The row's reason ("a skill picked while a reply is still running waits in the box
  like any words: the box sends nothing until the reply ends, as today; the pick only rides with
  the next message sent") is true of today's code and holds after the change: `Composer.tsx`'s
  `submit()` sends the trimmed text plus any pills (a skill chip included) to `onSend`, and when
  that returns `false` it returns before `setText('')`/`setPills([])` run, so the chip and words
  stay in the box (`fe:clavia/chat/Composer.tsx "const sent = onSend(m ? `${m} — ${t}` : t, extra)"`,
  `fe:clavia/chat/Composer.tsx "if (sent === false) return"`). `CopilotDock.tsx`'s `onSend`
  returns `false` while generating (`fe:clavia/chat/CopilotDock.tsx "if (isGenerating) return
  false"`), and the Enter key in `Composer.tsx` calls `submit()` unconditionally regardless of
  generating state (`fe:clavia/chat/Composer.tsx "if (e.key === 'Enter' && !e.shiftKey) {"`), so
  the block is real and reachable, not dead code.
  But the row's cited source — `fe:clavia/assistant/AssistantScreen.tsx "{started &&
  <CopilotDock hidden={!canSend} />}"` — does not show this at all. That `canSend` is a
  different, same-named value: it comes from `CaseSendWatch`/`CaseChatHeader`'s case-permission
  check (`chatCase?.can.canSend`, gated on the person's CREATE right on the case), not from
  `isGenerating`. It hides the whole dock for a person without send rights on a case; it says
  nothing about a reply in progress or about a skill chip. The row's answer and door happen to
  be right, but the evidence quoted is the wrong fact for the claim it is attached to — a reader
  who checks only that quote would wrongly conclude there is no code support for "the box sends
  nothing until the reply ends." The source should instead point at `CopilotDock.tsx`'s
  `isGenerating` check and `Composer.tsx`'s `submit()`/Enter-key handling quoted above.

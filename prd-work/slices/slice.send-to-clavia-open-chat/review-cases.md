---
slice: slice.send-to-clavia-open-chat
round: 1
status: done
checked: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived, obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement, obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time, obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click]
skill_version: git:746d10f0 files:882d9a07
---

# Case review: slice.send-to-clavia-open-chat

Rows checked: 4. One-way rows checked: 3 of 3. Sampled rows (fewer than 5 other rows, so number 1): obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click | wrong-answer | slice:hard-parts.md "a deliberate re-click (reopen the "⋯" menu, pick Send to Clavia again) is a second, independent `navigate()` with a brand-new `navKey`, so `wasSent`/`markSent` (keyed on `navKey`) cannot see the two clicks as one; each gets its own `SendOnce`, so the thread lands twice in the already-open chat" (hp.double-click-resends-the-brief, status: kept) | yes | fixed |
| r1.02 | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click | wrong-door | fe:clavia/playbooks/PlaybookComments.tsx "onSend={canComment && isOwner ? () => onSendToClavia(brief(t)) : undefined}" — no `useOneAtATime` gate, unlike the sibling actions on the same line (`postGate`, `replyGate`, `statusGate`, `editGate`, all `useOneAtATime()`); whether a thread may land twice in a real chat that other people read is a product call, the same shape of door as the `k.same-time` row beside it (also one-way, also `unknown`) | yes | fixed |

## Notes

### r1.01 / r1.02 — `k.repeat-click`: "keep", two-way is wrong
The row's reason treats the rule's own draft wording ("once for that click") as proof the behaviour
is correct by design. That wording is part of this slice's own `today`-status rule (chg.md: "the
new rule below stays `today`"), written by engineering to describe what the code does, not a
PM-confirmed decision — using it to justify "keep" is circular.

Reading the cited source directly confirms the defect is real, not theoretical:
- `sendToClavia` (`PlaybookArtifact.tsx`) navigates on every call: `navigate(route, { state: { brief } })`. React Router gives every `navigate()` a fresh `location.key`, even to the same route.
- `briefKey={navKey}` (`PlaybookAgentThread.tsx`), and `<SendOnce key={briefKey} ...>` remounts on every new `briefKey`. `wasSent`/`markSent` are keyed on that same `navKey`, so two clicks of the *same* thread — one deliberate re-click, no double-click gesture needed, since the "⋯" menu closes after the first pick and must be reopened — are two unrelated keys to this guard, and the thread is sent twice into the chat.
- Nothing in the UI marks a thread "already sent" or disables the control afterward (`PlaybookComments.tsx`'s menu only drops "Send to Clavia" when `!done`, i.e. the thread is resolved — unrelated to having been sent). The sibling actions on the same thread (reply, resolve/reopen, edit, post) all route through `useOneAtATime()`; `onSendToClavia` alone has no such gate.
- This is exactly the scenario Saumya's original report came from (a click that "appeared to do nothing" because of the old drop bug): with no busy/sent feedback, a person unsure whether the first click worked is the realistic trigger for a second, deliberate click — which this fix now delivers twice rather than once.

`hard-parts.md` itself reached the opposite conclusion at `hp.double-click-resends-the-brief`
(status: `kept`, `becomes: ...k.repeat-click`) and treated it as a real, undecided defect for
this exact row to carry forward — the same way `hp.concurrent-threads-race-loses-first-send`
(`becomes: ...k.same-time`) was carried forward as `unknown`/`one-way`. `cases.md` followed that
for `k.same-time` but not for `k.repeat-click`, even though the two hard parts share the same
root cause (`SendOnce`/`briefKey` has no cross-click memory) and the same severity (a thread a
person did not mean to send twice now reaches a real chat other people read — the kind of thing
`CLAUDE.md`'s one-way-door list ("messages sent to real people") and the sibling `k.same-time`
row both already treat as a person's call, not an agent's).

**This should be `unknown`, door `one-way`, with a new question for the PM** (parallel to
`q.obj-lb-playbook-send-to-clavia-same-time`): should a repeat "Send to Clavia" on the same
thread, before any visible change, be blocked, debounced, or shown as already-sent, or is
sending it again each time someone deliberately re-picks the menu item accepted as today's
design?

### `k.archived` — checked, no fault
`PlaybookArtifact.tsx` line 312 (`sendToClavia`): `if (!canOpenChat) return` — no `archived`
check. Line 355 (`editWithChat`): `if (!canOpenChat || archived) return` — same `canOpenChat`
gate, plus `archived`. The asymmetry the row and its question describe is real and reads exactly
as quoted; `unknown`/`one-way` is the right call (an archived playbook's edit/freeze behaviour is
a product decision, and the new rule's own text names no answer for it).

### `k.server-enforcement` — checked, no fault
`findings:part-2-playbooks.md` (F-2026-11-20-204417) confirms: every source the new rule cites is
a frontend file, and no server-side check is named anywhere in the book for this action, unlike
the edit/import/restore automations that check `obj-lb-playbook.c.may-edit` server-side (on QA;
LB-637 notes UAT still lags). `unknown`/`one-way` is right — whether a UI-only gate is accepted
for this action is a product call.

### `k.same-time` — checked, no fault
Re-read directly: `useLatestCase` is skipped while `brief` is set (`isNew || !!asked || !!brief`),
so on a playbook with no `chat_id` saved yet, `found` stays `null` and `chatId` stays `undefined`
across a quick second click on a *different* thread — `key={chatId ?? 'new'}` on
`<PlaybookCopilot>` does not change, so that component does not remount. But
`briefKey={navKey}` changes with the second click's fresh `navigate()`, and
`<SendOnce key={briefKey} ...>` remounts on that new key; its cleanup (`clearInterval(t)`) can
cancel the first thread's still-pending poll-and-send before it ever calls `sendMessage`. The
race is real, matches `hp.concurrent-threads-race-loses-first-send`, and `unknown`/`one-way` with
the four-option question is the right call — no error, retry or queueing exists today, and
choosing one is a product decision.

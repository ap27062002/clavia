---
finder: code
slice: slice.chat-thread-rename-after-age-and-place
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | `caseAt` is shared: the list's order (`newestFirst`) and the History row's age (`railRowsOf`) both read it. | Taking the later of the two times inside `caseAt` would move a renamed chat to the top of the list, which chat-thread.r.newest-first forbids; the age needs its own helper and the order keeps `caseAt`. | fe:data/chatCase.ts "const newestFirst: CaseOrder = (a, b) => (caseAt(b) ?? 0) - (caseAt(a) ?? 0)" | closed: the age gets `caseMovedAt` (the later of the two times), `railRowsOf` sets `at` from it, and `newestFirst` keeps `caseAt`; a test proves a renamed row reads Just now while the newer chat stays above it |
| code.2 | A case the list gives no time for at all must still say nothing, not `Just now`. | `Math.max(0, 0)` is 0, and `chatAge(0)` is `''`, so the fallback to `createdTime` must stay after the max, not be replaced by it. | fe:clavia/history/chatAge.ts "if (!at) return ''" | closed: `caseMovedAt` falls back to `createdTime` when both times are missing, so a case with no time at all still reads '' |
| code.3 | A pin is not a change of the case: it is a `pinned_chats` record of its own. | The rule's prose names a rename or a pin as a change; a pin alone must not make the age read Just now, and the later-of-two-times rule on the case's own times gives that for free. | fe:data/chatCase.ts "export const pinParameters = (caseId: string, aiAgentId = CLAVIA_AGENT_ID) => ({ aiAgentId, caseId })" | closed: the age reads only the case's two times, so a pin alone moves neither and the row's age does not change |

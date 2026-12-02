---
slice: slice.chat-thread-rename-after-age-and-place
kind: today-check
checker: today-checker-lb1191
made_at: 2026-11-29T02:02:00Z
status: done
---

# Today check: a chat given a new name keeps its old age on the History page

Sample from `check.py --sample`: t.01, t.02, t.05 (3 of 5 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | chatCase.ts:501 `at: caseMovedAt(c),` and HistoryScreen.tsx:101 `{chatAge(r.at)}` are both real code; the History page is the only reader of `at` |
| t.02 | yes | yes | yes | chatCase.ts:203 `c.lastFanMessageTime ?? c.modifiedTime ?? c.createdTime` is real code, and `lastFanMessageTime` comes first, so a rename (which moves `modifiedTime`) never reaches the age |
| t.05 | yes | yes | yes | chatCase.ts:222 carries the comment "the last message's time, when the list carries it (it does not today)"; the case list's own rows carry `lastFanMessageTime`, so the fallback the comment and the rule's prose rest on does not fire |

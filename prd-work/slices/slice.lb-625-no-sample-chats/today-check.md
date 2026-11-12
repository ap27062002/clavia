---
slice: slice.lb-625-no-sample-chats
kind: today-check
checker: today-checker-lb-625
made_at: 2026-11-12T18:10:00Z
status: done
skill_version: git:24bf3033 files:c680f140
---

# Today check: History lists only the person's own conversations, no sample ones

Sample from `check.py --sample`: t.03 (1 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | quote is verbatim at HistoryScreen.tsx line 130; `recent` is `useHistoryCases({ pinned: false, sort, search })` at line 128, the platform's case list, and the file imports neither useChatStore nor any thread list, so the store's conversations never reach the page |

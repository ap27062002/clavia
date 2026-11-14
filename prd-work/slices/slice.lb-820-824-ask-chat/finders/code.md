---
finder: code
slice: slice.lb-820-824-ask-chat
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `WORD_COPILOT_SETTINGS` and the watchdog mounted in `AskScreen.tsx` are shared by the Word pane and `DocAsk.tsx` (the request document's Ask Clavia tab, not yet enabled) | a fix aimed only at Word also changes the not-yet-live request-pane surface; it must not regress that surface's own tests even though nobody can see it today | fe:ask/AskScreen.tsx "Every setting of the old no-code copilot" |
| code.2 | the failing client tools (get_doc_overview, search_doc_text, read_doc_section) are answered by word.js, loaded from a CDN (`ms-addIns/tools`), not by any handler in this repo | the fix cannot change what the tool does on a real failure; it can only bound how long this app waits for word.js's own `clientTools:result` | fe:index.html "assets.unifyapps.com/ms-addIns/tools/1.6.1/word.js" |
| code.3 | re-dispatching `clientTools:invoke` for the one retry lands back on the same window listener that started the wait, so the watchdog must recognise its own retry and not restart its own timers (or it would retry forever) | the naive version (no guard) double-fires on every invoke it itself re-sends | fe:word/bridge/clientToolWatchdog.ts "a call already being watched: this is this watchdog's own retry dispatch landing back here" |
| code.4 | `wordTools.ts`'s own `callWordTool` already races a 15s timeout, but only for calls routed through its own `tool.execute()` bridge, not for the `clientTools:invoke`/`result` pair the copilot uses directly with word.js | a reader could mistake the existing 15s timeout for covering LB-820's hang; it does not, which is why a second, separate watchdog was needed | fe:word/bridge/wordTools.ts "const REPLY_TIMEOUT_MS = 15000" |

---
slice: slice.legal-document-word-live-sync
kind: today-check
checker: today-checker-fresh-lb535
made_at: 2026-11-10T19:30:00Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: with the Clavia pane open in Word, Word and the request page meet in seconds

Sample from `check.py --sample`: t.01, t.13, t.15, t.16 (4 of 16 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | loop.ts:61 is real code; tick() runs poll only when visible() and reschedules at POLL_EVERY_MS (backs off via pollDelay after a failure); poll reads `changes` then Word's comments / `comments`, but returns early when Word has an unsent edit or `needApply`, so that 2 s round sends Word's file instead |
| t.13 | yes | yes | yes | wordAddinSync.ts:30 syncNowParameters is what useSyncDocumentNow sends; SYNC_DOCUMENT_NOW in callables.ts is automation 6af2b44dbee3263b44ea6eed (Sync Now) and passes source and mergeEveryChange through; LiveDocEditor.tsx:810 uses it |
| t.15 | yes | yes | yes | _4.json is the only and highest version (Legal Document \| Word Add-in); node 19 code line 40 `say` puts `name: ` in front unless the author is the Word user (userName) or has no name; used for new replies (line 60) and for added threads and their replies (lines 70-71) |
| t.16 | yes | yes | yes | loop.ts apply(): on `res.busy === true` it waits BUSY_RETRY_MS (1000) and sends again, up to BUSY_TRIES (10), then throws so the poll backs off |

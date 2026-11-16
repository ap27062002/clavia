---
slice: slice.lb-897-a-lost-run-answer-keeps-the-list
bug: bug.gateway-answer-replaced-the-clause-list
finder: finder-a
angle: by code
kind_of_miss: "a place that turns a callable's rejection into the words shown on screen, or decides a rejection is a real failure rather than a lost answer, reads the error's raw message or body directly instead of going through isLostAnswer/readable's gateway check, so a gateway's own page (or a plain lost-connection error) can still reach the screen as the failure's reason, or be treated as a failure the pane should instead keep waiting through"
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | `documentHost/web/read.ts "return { ok: false, error: e instanceof Error ? e.message : UNREADABLE, data: null }"` and `documentHost/web/write.ts` (two catches, same shape) hand the web document host's apply path a raw `e.message`; `documentHost/web/engine.ts`'s `apply()` then does `return exit(code, result.error ?? '')`, the exact "any body is the real failure" shape `isLostAnswer` was fixed away from in `run.ts`, with no `readable()`/gateway filter on this path at all. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | `documentHost/web/undo.ts` (three catches: `"return { ok: false, error: e instanceof Error ? e.message : UNREADABLE, data: null }"`, one `... : 'The document service did not answer.'`, one `... : 'The comment could not be added.'`) feeds `documentHost/web/engine.ts`'s `undo()`, which does `reason: result.error ?? ''` straight onto the `UndoOutcome` it returns — the same raw-message shape, never passed through `readable()`. |
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | `word/live/loop.ts "why: failure instanceof Error ? failure.message : String(failure),"` (twice, in the poll loop's two catches) sets the live-sync loop's `trouble.why` from the raw error, with no gateway/lost-answer check at all — the same shape `isLostAnswer` exists to avoid for the Playbook run. |

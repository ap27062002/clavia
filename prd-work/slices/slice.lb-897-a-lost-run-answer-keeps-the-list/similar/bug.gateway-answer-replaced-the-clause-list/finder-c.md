---
slice: slice.lb-897-a-lost-run-answer-keeps-the-list
bug: bug.gateway-answer-replaced-the-clause-list
finder: finder-c
angle: by step kind
kind_of_miss: "a place that turns a callable's rejection into the words shown on screen, or decides a rejection is a real failure rather than a lost answer, reads the error's raw message or body directly instead of going through isLostAnswer/readable's gateway check, so a gateway's own page (or a plain lost-connection error) can still reach the screen as the failure's reason, or be treated as a failure the pane should instead keep waiting through"
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | Walking every "call a service, catch, decide failed vs keep going" step: `documentHost/web/read.ts`'s `readWebDoc`/`readWebText` and `write.ts`'s write calls have no retry and no lost-answer check at all (no `isLostAnswer` equivalent) — a gateway 502/503/504 on this path is, today, always a hard failure on the first try, exactly the judgment `isLostAnswer` exists to correct for the Playbook run. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | Same step kind, Undo's web path: `documentHost/web/undo.ts`'s calls have the same shape — one attempt, any rejection is the real failure, no gateway carve-out. |
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | `word/live/loop.ts`'s own poll loop ("A round that fails waits twice as long before the next, up to a minute") retries on ANY failure alike — it never distinguishes a lost gateway answer from a real refusal the way `isLostAnswer` now does for the Playbook run, it only backs off the same way for both. |

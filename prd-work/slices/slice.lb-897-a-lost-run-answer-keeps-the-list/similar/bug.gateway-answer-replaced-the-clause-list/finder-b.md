---
slice: slice.lb-897-a-lost-run-answer-keeps-the-list
bug: bug.gateway-answer-replaced-the-clause-list
finder: finder-b
angle: by thing
kind_of_miss: "a place that turns a callable's rejection into the words shown on screen, or decides a rejection is a real failure rather than a lost answer, reads the error's raw message or body directly instead of going through isLostAnswer/readable's gateway check, so a gateway's own page (or a plain lost-connection error) can still reach the screen as the failure's reason, or be treated as a failure the pane should instead keep waiting through"
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | Walking `legal-document`'s own actions for "says why it failed" lines: Apply's web path (`clavia/intake/DocPlaybook.tsx` runs the same `PlaybookReviewScreen` through `documentHost/web/webHost.ts`'s `webEngine`) sets the clause's own failure reason from `documentHost/web/read.ts`/`write.ts`'s raw `e instanceof Error ? e.message : ...`, never through `readable()` the way the Word add-in's Playbook run now is. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | Same walk, Undo's web path: `documentHost/web/undo.ts`'s raw `e.message` catches feed `engine.ts`'s `undo()` `reason: result.error ?? ''`, the same unfiltered shape. |
| legal-document.edit-in-place.r.a-failed-read-or-save-says-why | The rule this page names for "a save fails or is refused for another reason" ("Not saved:" with the reason): `clavia/intake/LiveDocEditor.tsx`'s `k:'failed'`/`k:'lost'` states are set from `failureMessage(failure, 'The document could not be read.')` (lines 474, 565, 1632) or from a fixed English string (`setLost(gone)`), not from a raw error message — worth checking it is not the same miss. |

---
slice: slice.b1-11-a-changed-clause-is-refused
bug: bug.a-changed-clause-is-refused
finder: finder-c
angle: by step kind
kind_of_miss: "an action that locates a paragraph by a fuzzy or anchor-based match and then writes new words into it has no check that the paragraph's own text still reads as it did when the write was planned, so a human edit made in between is silently overwritten"
---

| place | why it may be the same miss |
|---|---|
| legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | code: `word/live/officePort.ts "const paragraph = (anchor as unknown as { insertParagraph(text: string, at: string): Word.Paragraph }).insertParagraph('', at)"` — the "locate between two stable anchors, then replace" step kind, same shape as the pre-fix Apply's "locate by fuzzy words, then write" step, just with a different locate (neighbour keys instead of word overlap). Both steps write new paragraphs over whatever currently sits between two points, with no check that those in-between paragraphs' own words still match what was read when the write was planned. |
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | code: `data/liveDoc.ts "A replace or a delete must carry a guard (ifRev and the block's ifHash) or the service refuses it outright"` — the SAME step kind (locate a block, then write) on the web request page, but with a guard this fix's Word-side mechanism now parallels; confirms the step kind itself is not inherently unsafe, only unguarded instances of it are. |
| obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change | code: `accept/word/actOnChanges.ts "if (mode === 'accept') change.tc.accept();"` — a DIFFERENT step kind from Apply's "write new text": this one toggles Word's own already-existing tracked-change object, fetched fresh in the same batch (`change.tc`), never text composed earlier from a stale read. The locate is fuzzy, but the act is not a stale write. |
| obj-lb-contract-review-clause.restore-original | code: `accept/undoAccept/runUndo.ts "the paragraphs must still read exactly as Accept left them"` (STEP 6, `expectedParas`/`findShift`) and `"STEP 7 of Undo"` `pendingDiffers` — this step kind ALREADY carries its own "changed since" guard, refusing with code `'changed'` when the paragraphs no longer read as the accept left them; it is the same step kind this bug's fix added for Apply/Undo, already present here before this slice. |


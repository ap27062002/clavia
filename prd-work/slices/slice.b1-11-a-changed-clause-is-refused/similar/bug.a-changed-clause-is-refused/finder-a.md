---
slice: slice.b1-11-a-changed-clause-is-refused
bug: bug.a-changed-clause-is-refused
finder: finder-a
angle: by code
kind_of_miss: "an action that locates a paragraph by a fuzzy or anchor-based match and then writes new words into it has no check that the paragraph's own text still reads as it did when the write was planned, so a human edit made in between is silently overwritten"
---

| place | why it may be the same miss |
|---|---|
| legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | `word/live/plan.ts "const off = Math.abs(replace.length - want)"` (`placeEdit`) — the Word add-in's own live-sync writer finds the paragraphs to replace only by matching the two UNCHANGED NEIGHBOUR paragraphs' keys, then replaces everything between them by position; it never compares the current text of the paragraphs it is about to delete against any "as the page's edit expected to find there" value. `word/live/officePort.ts "const where = old.map((p) => p.getRange('Whole').compareLocationWith(selection))"` (`writeEdit`) only skips the write while the cursor is actively inside one of those paragraphs; once the cursor moves away, the next poll (2 seconds later) writes over whatever is there, typed or not. |
| obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change | `accept/pure/locateClause.ts "const shared = para.displayWords.filter((word) => clauseSet.has(word)).length"` (`rankCandidates`) — Accept/Reject also locates its clause by a fuzzy word-overlap score, the same shape the pre-fix Apply used. Worth checking even though `accept/word/actOnChanges.ts` only calls `.accept()`/`.reject()` on Word's own already-existing tracked-change objects fetched fresh in the same batch (`change.tc.accept()`), not on text it wrote from a stale snapshot. |
| legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats | Clavia's proposed edits write through the same Doc API ops (`data/liveDoc.ts`) the web request page's own Apply uses, not the Word engine's fuzzy locate; worth checking it carries the same guard the request page's own writes do. |


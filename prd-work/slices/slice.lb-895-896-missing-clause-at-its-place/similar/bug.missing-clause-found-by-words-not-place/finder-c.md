---
slice: slice.lb-895-896-missing-clause-at-its-place
bug: bug.missing-clause-found-by-words-not-place
finder: finder-c
angle: by step kind
kind_of_miss: "an action that must point at one specific clause does so by matching words (a title or clauseText), with no place to fall back on, so it mismatches when those words are not unique, or do not exist yet, in the document"
---

| place | why it may be the same miss |
|---|---|
| obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change | code: `word/engine/accept/word/locateInWord.ts "return { failed: { status: 'preflight-failed', code: 'ambiguous', reason } };"` — the locate step for Accept (not Apply) finds the clause by its words (`rankCandidates`), and when a second paragraph ties it (`findRival`) asks Word to settle it by cursor/selection (`pickBetween`); if that also fails to pick one it refuses with `code: 'ambiguous'`, the exact LB-896 shape, with no paragraph-place to fall back on at all. |
| obj-lb-contract-review-clause.reject-suggestion.r.reject-drops-the-change | code: same `locateInWord.ts`, shared by Accept and Reject (`acceptChanges.ts` calls it for both via `runAccept`); a clause whose words tie between two paragraphs refuses the same way for Reject as for Accept. |
| legal-document.apply-suggestion.r.apply-writes-into-the-live-document | code: `word/engine/apply/locate/ties.ts "export function breakByTitle("` — the apply's own locate step, for a clause that IS in the document (not missing), still falls back to `breakByTitle` (nearest heading's title words) as its second tie-break, after `breakByNeighbours`, whenever `atPlace` (this fix) finds no `paragraphIndex` to anchor on — which is every clause except a missing-clause add. A heading that shares words with the clause's own title can still decide a tie wrongly there. |
| legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats | code: `documentHost/web/goto.ts`'s `webGoto`, the same "go to a clause" step kind used by chat quote chips (`ClauseMarker`/`markClause`) on the request page — it is the identical words-only `locateClause` (`documentHost/web/locate.ts`) a missing clause's Go to on the web reviewer still uses (finder-a); a chat quote whose words loosely match more than one paragraph can mark the wrong one the same way. |
| legal-document.undo-suggestion.r.undo-takes-the-apply-back | code: `word/engine/undo/probes.ts "para.getTrackedChanges()"` and `word/engine/undo/reject.ts "const changes = para.getTrackedChanges();"` — LB-632's own similar-misses sm.19/sm.18 already named these as unpatched per-paragraph reads for Undo's own pending-change probe and leftover sweep; they still read no place at all, so an Undo that reaches them (rather than this fix's new place-based tie-break in `locateClause.ts`) has the same kind of blind spot one step earlier in the same action. |

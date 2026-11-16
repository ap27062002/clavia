---
slice: slice.ask-stale-chip-and-stalled-tool
bug: bug.stale-clause-chip-selects-wrong-paragraph
finder: finder-a
angle: by code
kind_of_miss: "a loose text-match share, meant for finding where to write a suggestion over, is reused to decide whether a stale quoted reference still exists, so a paragraph merely similar is matched instead of nothing"
---

| place | why it may be the same miss |
|---|---|
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | `documentHost/web/goto.ts "return async (text: string): Promise<HostResult> =>"` — the web document host's `webGoto` takes only `text`, no second parameter at all; a `{ strict: true }` call from `AskScreen.tsx`'s citation watcher, mounted on the request document's own Ask Clavia tab (`DocAsk.tsx`), is silently dropped by the function's own shape. `documentHost/web/locate.ts`'s `BEST_SHARE` (0.6) happens to equal `wordActions.ts`'s new `STRICT_SHARE`, but by coincidence, not because the web host reads the flag: nothing distinguishes a strict call from a loose one there. |
| legal-document.apply-suggestion | `word/engine/apply/run/locatePhase.ts` and `documentHost/web/engine.ts` both call a locator (`getLocatorBody`/`locateClause`) to find where a suggestion's wording should be written; both still use the old, loose share with no `strict`/`minShare` option at all. If either is ever reused for "does this clause still exist" rather than "where do I write this wording", it would carry the same loose-match risk the chip bug had. |
| legal-document.undo-suggestion | `word/engine/undo/locateClause.ts` locates the paragraph to reject a change on, from the engine's own stored region/line info captured when the clause was applied, not from a person-typed or Clavia-quoted reference read back later; it has no `strict`/`minShare` option either, for the same reason `locatePhase.ts` does not. |

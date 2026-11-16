---
slice: slice.ask-stale-chip-and-stalled-tool
bug: bug.stale-clause-chip-selects-wrong-paragraph
finder: finder-c
angle: by step kind
kind_of_miss: "a loose text-match share, meant for finding where to write a suggestion over, is reused to decide whether a stale quoted reference still exists, so a paragraph merely similar is matched instead of nothing"
---

| place | why it may be the same miss |
|---|---|
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | The "find by quoted text, then act" step kind is shared by both document hosts' `goto`: Word's (`wordActions.ts`, fixed this commit) and the web host's (`documentHost/web/goto.ts`'s `webGoto`, not fixed — see finder-a). The step kind, not the thing, is what repeats: any `DocumentHost.goto` caller gets the fix only on the host whose `goto` reads the `strict` option. |
| legal-document.apply-suggestion | The "find a clause from stored wording, then act" step kind recurs in Apply's own locate phase (`word/engine/apply/run/locatePhase.ts`, `documentHost/web/engine.ts`); there, the step's own job is to find the best-matching place for wording that is about to be written, which is why a loose share is the right choice there and not a miss — flagged to record that this step kind was checked, not missed. |

---
slice: slice.ask-stale-chip-and-stalled-tool
bug: bug.stale-clause-chip-selects-wrong-paragraph
finder: finder-b
angle: by thing
kind_of_miss: "a loose text-match share, meant for finding where to write a suggestion over, is reused to decide whether a stale quoted reference still exists, so a paragraph merely similar is matched instead of nothing"
---

| place | why it may be the same miss |
|---|---|
| legal-document.apply-suggestion | The whole feature is built on finding a clause from the run's own stored wording and an approximate place; `legal-document.apply-suggestion.r.where-a-missing-clause-goes` and its neighbours already expect the located clause to drift (edits since the run). If a card's own "already applied" check, or a re-render after the document changes, ever re-locates a clause by quoted text the way the Ask tab's chip does, it inherits the same "which paragraph is close enough" question this bug answers only for the chip. |
| legal-document.undo-suggestion | Undo reverts "the clause's words... as they were before it" from the engine's own records, not from a chip-style quoted reference; a person cannot click an old Undo the way they click an old chip (Undo only ever acts on the record for the clause card on screen now), so the document on this page has no chip-shaped control that could go stale the way `legal-document.ask-in-pane.r.a-named-clause-is-a-chip`'s chip does. |

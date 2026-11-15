---
slice: slice.lb-841-clause-with-no-wording
bug: bug.clause-with-no-wording-not-found
finder: similar-finder
angle: by screen
kind_of_miss: the pane trusts a field the analysis sends and has no safe path when the analysis sends it empty
---

# Kind of miss, in my own words

A screen that draws an AI analysis's or agent's own output reads one of the fields that output
carries (a wording, an opening line, a list, a count) and either gates a whole block on that one
field being non-empty, or hands it straight to a later step with no check for "the analysis sent
nothing here." When the analysis actually sends that field empty, the screen either shows nothing
at all (hiding content it did have), silently disables a control with no stated reason, or would
throw if a step further down assumed the field's shape. The fixed bug is one instance of this:
Apply trusted `clauseText`/`original`/`segments` to carry wording and had nothing to show or do
when the analysis sent none of the three; LB-632's `NO_WORDING_TO_ADD` line is the pattern a safe
path looks like.

I walked every screen and card that draws an AI analysis's or an agent's own output: the web
Review suggestion card and its risk bar, the Ask Clavia clause card in the Word pane, the request
page's AI Summary box, and the Repository's extracted fields and import progress. Below are the
places where the same gap shows up or could.

| place | why it may be the same miss |
|---|---|
| legal-request.f.summary | `app/src/clavia/intake/RequestPage.tsx` gates the entire AI Summary block on `summary?.intro` being truthy (`{summary?.intro && (...)}`, around line 3220). `Legal Intake | Request Summary` is the model-written box this whole page defers to (`be:fe:data/intakeActions.ts "export function useRequestSummary"`); its type comment calls `intro` "always set" (`fe:data/automationTypes.ts "the first sentence of the box, always set"`), but nothing validates that at runtime — `useRequestSummary` just casts the automation's envelope (`out?.ok && out.summary ? out.summary : undefined`). If the analysis answers `ok: true` with `intro: ''` but real `points` or a stored `gist`, the whole box — points and the "Where it stands" line included — disappears with no sign anything is wrong, the same way Apply had nothing to do with a clause whose wording came back empty. There is no book rule for this case; `legal-request.r.the-first-read-shows-the-working-card` covers only the first-read working-card state, not an answered-but-empty `intro`. |
| legal-request.f.summary | The same block then does `summary.points.map((p, i) => ...)` with no `?? []` (`fe:clavia/intake/RequestPage.tsx` just under the `intro` gate). `LegalRequestSummaryPoint[]` is typed as always an array, but like `intro` that is a type-level promise, not a checked one; nothing in `useRequestSummary` or `parseGetAnswer`-style coercion guards `points` the way `fe:data/repository.ts`'s `arr()` guards every list field it reads from a server answer. An analysis answer that omits `points` or sends it `null` would throw out of render instead of showing a box with no bullets. |
| legal-document.apply-suggestion | The Ask Clavia clause card (`fe:ask/clauseCard/ClauseCard.tsx`) reads the agent's `original_clause_text` into `card.originalText`, defaulting to `''` when the agent leaves it out (`fe:ask/clauseCard/cardModel.ts "originalText: typeof input.original_clause_text === 'string' ? input.original_clause_text.trim() : ''"`). When an option is still selected, `canApply = canWrite && Boolean(selected) && Boolean(card.originalText)` (`fe:ask/clauseCard/ClauseCard.tsx` line 224) silently disables Apply, but the card still draws a normal-looking redline (`optionRedline(card.originalText, selected)`) and shows no reason — unlike the sibling "no wording" case a few lines above it, which prints "The agent sent no wording to apply." when `selected` itself is missing. This is the same action, `legal-document.apply-suggestion`, as the fixed bug, on a second screen that calls it; the book's own `legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording` rule covers an empty wording on the playbook review card only, not an empty `original_clause_text` reaching the Ask clause card. |

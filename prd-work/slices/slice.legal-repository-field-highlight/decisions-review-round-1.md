---
slice: slice.legal-repository-field-highlight
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh pass, wrote no outcome of this slice)
judged: 4c5151405c103bca5352a0e7d396ea808c8a1a3a5dea5b0c249040481036759c
---

# Decision review, round 1: slice.legal-repository-field-highlight

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 9 |
| two-way doors re-tested | 2 |
| pre-mortems written | 2 |

## Blind door tests
(written before opening the maker's `door_tests:` lines, from `blind-doors/`)

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-14.legal-repository-field-highlight-clears-on-switch | no, `hlKey` is in-memory React `useState` only, never saved or sent to `save()` | no, `legal-repository-field/00-about.md` section 4 says a custom field has no part-way state | no, nothing is removed | no, nothing leaves the one page already open | no | no, no personal data is shown differently; the fix only changes what the already-open page shows the clicker | no, the same role may view and click a custom field either way |
| dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note | no, the note is derived at render time from the file's already-known kind, nothing new is stored | no, same reason | no | no, the note is a local, single-page message, nothing sent anywhere | no | no, the note names only the file format, no personal or private data | no, same role gate as every other custom-field click |

Both match the maker's own `door_tests:` (all `no`, two-way). No `wrong-door` finding on either outcome.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-14.legal-repository-field-highlight-clears-on-switch | missing-option | The decided `rule_text` and the step-10 proof scope the reset to one trigger only — "a different document is opened **through the in-page switcher**." But the switcher's `onOpen` (`fe:clavia/repository/RepositoryDocumentPage.tsx "onOpen={(row) => navigate(\`/repository/${row.id}\`"`) is an ordinary `navigate()` push, and the route (`fe:App.tsx "path=\"/repository/:documentId\""`) carries no `key` prop, so a Legal user who opens D2 through the switcher and then presses the browser **Back** button (returning to D1) and **Forward** again (back to D2) reaches D2 by a path that is not "through the in-page switcher" at all — `documentId` changes via `useParams()`, `hlKey` is still not reset by any effect keyed on `documentId` (confirmed: no such effect exists in `RepositoryDocumentPage.tsx` today), and the exact bug this decision means to close (a highlighted field showing against the new document's own data, with no click there) reproduces through browser history navigation. The book's own wording and its only proof never name this path, so a build literal to the book leaves it open. | yes | open |
| rv1.02 | dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note | unclear | `FileViewer.tsx`'s own doc comment says the `DownloadCard` floor is reached "on any error" by **every** format, not only `kind: 'office'` ("an honest download card as the mandatory FLOOR: every format degrades to it on any error"). A `.pdf` or `.docx` document whose fetch or parse fails at runtime hits the identical floor a `.doc` document hits by kind, so a custom field with `highlight: true` on such a document could reach the same silent no-op this decision is fixing for `.doc`. Neither `hard-parts.md` nor this decision's case names that path, and the chosen wording ("when the field's document has no text-layer viewer") is worded generally enough that it might already cover it, depending on how S5 implements the check (kind === 'office' only, vs. "no text layer is actually showing"). Marked unclear, not blocking, because hard-parts.md never raised the render-failure path as a hard part for this slice, and it may be deliberately out of scope here. | no | open |
| rv1.03 | dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note | unclear | A third option was not named: making a `.doc` document's custom fields show as plain text (no click affordance / no pointer cursor) rather than a clickable field that, once clicked, explains it did nothing. Either is defensible; this is a design alternative the page did not weigh, not a defect in the pick made. Not blocking. | no | open |
| rv1.04 | dec.2026-11-14.legal-repository-field-highlight-clears-on-switch | unclear | The outcome's step 6 says "n/a: a custom field has no part-way state," which is true of the field's own data model, but it does not say what happens to an open, unsaved custom-field text/date editor box if the Legal user opens the switcher while that editor is open. This is a different kind of mid-action state than the entity part-way states the method means, and may already be handled by the editor remounting on new `fields` data, or may be genuinely untouched by this decision. Not blocking: this is a plausible gap in a neighbouring UI state, not in the highlight behaviour this decision actually scopes. | no | open |

## Mechanics check — dec.2026-11-14.legal-repository-field-how-close-an-edit-is (reused person decision, no fresh pick)
Per decision-maker.md section 5 last bullet and the task's own instruction, this outcome was **not** blind-door-tested and was **not** asked for steps 4-10; only its mechanics were checked.

- (a) **pm:answers.md row exists and matches.** Confirmed: `prd-work/pm/answers.md:465` — `| q.legal-repository-field-how-close-an-edit-is | Sujal Aggarwal | 2026-11-14 | a text similarity of 70% or more between the edited value and the value read |`. Matches the decision page's quote and `reference_option` exactly, word for word.
- (b) **Book's own question block is answered, with a matching decided_by.** Confirmed: `prd/part-6-vault/legal-repository-field/00-about.md` carries `id: q.legal-repository-field-how-close-an-edit-is`, `status: answered`, `answer: a text similarity of 70% or more between the edited value and the value read — pm:answers.md "..." Decided by Sujal Aggarwal, 2026-11-14`. The rule's own front matter (`legal-repository-field.r.an-edited-value-highlights-only-while-close`) shows `status: decided`, `decision: dec.2026-10-27.pm-is-the-reference`, `questions: [q.legal-repository-field-how-close-an-edit-is]` — consistent with an already-settled book question, not an open one this slice created.
- (c) **The page genuinely picks nothing new.** Confirmed: `changes: []` and a `keeps_today:` key explaining why (the rule already reads this way); no `rule_text:` key is present anywhere on the page, and grepping the page finds no sentence that differs from the quoted PM wording. `changes: []` is honest.
- (d) **This is the right call, not an improper re-decision.** Agreed. The page records, rather than decides: it routes `hp.closeto-vs-70-percent` (a real mismatch between the server's shipped `closeTo` formula and the literal "70% or more" wording) to the question the book already asks and the person already answered, and it explicitly declines to correct the book's wording to match the code on its own authority ("an agent correcting the book's words to match the code, on its own authority, would be overriding a person's already-recorded choice, which this skill never does"). No new wording is picked; the mismatch is left for the PM team. This is the correct, conservative handling of a slice's hard part that lands on an already-decided one-way-feeling wording question — not a blocking finding.

No blocking finding on this outcome.

## Pre-mortems
- **dec.2026-11-14.legal-repository-field-highlight-clears-on-switch**: It is 3 months later and this outcome failed. The likely reason: a Legal user opens D1, clicks "Term" (highlighted), opens D2 through the switcher (highlight correctly clears), then uses the browser's **Back** button to return to D1 and **Forward** again to D2 — and the stale "Term" highlight reappears on D2's own passage, because the reset the book describes is tied to "opened through the in-page switcher," not to the document itself changing by any means. Guard: **not present** — rule_text and the step-10 proof name only the switcher trigger (see rv1.01, blocking).
- **dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note**: It is 3 months later and this outcome failed. The likely reason: a Legal user clicks a custom field on a `.pdf` or `.docx` document that fails to render at runtime (a corrupted file, a fetch error) and lands on the exact same `DownloadCard` floor a `.doc` document gets by kind — but sees no explanatory note, because the implementation checks `kind === 'office'` rather than "no text layer is actually showing," so the fix the book describes for `.doc` does not reach this sibling case. Guard: **unclear** — the chosen wording is broad enough that a careful S5 build could already cover it, but nothing in hard-parts.md or this decision's case forces that reading, and no proof tests it (see rv1.02, not blocking).

## Book ids
slice.lb-892-divider-overlap-clamp

## Path
- [x] short

## Found or missed
Found on Atlas LB-892, "Document Page - UI messup": "On full stretch on the left side, the
fields view messes up completely, with the preview side overlapping text." Gap row:
`rule-differs:legal-repository-document.r.the-divider-keeps-25-to-75-percent.no-pixel-floor-and-
innerWidth-based` (`prd-work/gaps/done/lb-892.json`, joined into `prd-work/gaps/gaps.json`). A
write-prd pass should fold the new pixel floors into the rule's own wording — staged in this
slice's `chg.md`, not written into `prd/` by this PR.

**Not decided here:** the already-agreed proof
(`proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored`) tests the drag to
90%/10% landing exactly at 75%/25%. The new floors only change that landing spot below roughly
1280px/1152px of host width — unaffected at an ordinary desktop width (confirmed by this PR's
own `clampSplit` tests). Whether the proof should gain a narrow-host case is a write-proofs
question, not decided here.

## What changed
- `app/src/clavia/repository/RepositoryDocumentPage.tsx`: two new pure functions —
  `splitPercentFor` (the pointer's percentage across the divider's own host, measured from the
  host's `getBoundingClientRect`, never `innerWidth`) and `clampSplit` (25%-75%, plus a 280px
  floor under the fields pane and a 320px floor under the preview, with the two floors kept from
  crossing on an impossibly narrow host). The drag effect's `move` and the divider's `onKeyDown`
  (arrows, Home, End) both now go through these instead of the old `clientX / innerWidth` and a
  plain percentage clamp.
- `app/src/clavia/repository/repository.css`: `.rqp.rp-doc .rqp-left { min-width: 0; overflow:
  hidden; }` and `.rqp.rp-doc .rqp-left-in { overflow-x: hidden; }` — a CSS Grid item's default
  min-width is its own content's min-content size, so without this the fields pane could be
  forced wider than the split it was given and spill under the preview; this lets it actually
  shrink and crops (wraps/ellipses, already in place below) rather than overflows whatever still
  doesn't fit.
- `app/src/clavia/repository/RepositoryDocumentPage.test.ts`: new pure-function tests for both —
  host-relative vs. window-relative percentage; the 25%/75% bound holding on a wide host; the
  pixel floor winning on a narrow one; the two floors never crossing.

## Regression check
`FileViewer.tsx` and the divider pattern (`@/clavia/shared/splitDrag.ts`) used by Intake's own
request page and the chat canvas are untouched by this PR — the CSS change is scoped to
`.rqp.rp-doc` (the Repository details page only), never the unscoped `.rqp-left`/`.rqp-right`
Intake's page also uses, and the new split math lives entirely inside
`RepositoryDocumentPage.tsx`. Checked and passing: the full `src/clavia/intake` suite (596
tests, unaffected) and `src/clavia/repository`/`src/clavia/shared`/`src/components` (463 tests).

**Manually verified in a running browser** (`bun run vite`, a real Repository document, QA
data): reproduced the bug on main — dragging to ~95% of a 900px-wide window's host stopped at a
plain 75% and squeezed the preview to an unreadable thumbnail; dragging to ~5% stopped at a
plain 25% and hid several field values entirely (0-width value column, an unwanted horizontal
scrollbar). With this PR's fix, the same drags stop at 62.1% and 33.2% respectively (the pixel
floors), and the preview and every field value stay fully visible and legible at both extremes —
no overlap, no hidden text. Screenshots were taken and visually compared in the browser pane
during this session; this environment had no working screenshot-to-file tool available (the
chrome-devtools MCP's browser target could not be reached), so before/after image files could
not be saved into this slice's folder — noted here rather than silently skipped.

## How tested
- `cd app && bunx tsc -b` — clean.
- `bunx vitest run src/clavia/repository src/clavia/shared src/components` — 463 passing.
- `bunx vitest run src/clavia/intake` — 596 passing (regression check for the shared divider
  pattern and FileViewer).
- `bunx oxlint` on the touched files — no new findings (the two pre-existing, unrelated findings
  on `RepositoryDocumentPage.tsx` are already present on main).
- Fail-before / pass-after: the new `splitPercentFor`/`clampSplit` tests fail against main's
  logic (inlined `clientX / innerWidth` and a plain clamp, no exported functions to even call)
  and pass against this PR's; manually reproduced the overlap on main and confirmed it is gone
  with this fix, as described above.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

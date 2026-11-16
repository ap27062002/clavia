## Book ids
slice.repository-list-group-look-3, slice.repository-list-name-column-cap (two slices: a slice
names one feature, and the Group button's rows and the Name column's row serve different features
— feat.repository-list.scope.group and feat.repository-list.scope.table)

## Path
- [x] short

## Found or missed
Found by QA (Hitansh Chandra), not by the book's own checks — a third round on LB-851 and LB-853
after #654, #664, #670 and #672 already moved toward the design. His 16 Nov words:

- LB-851: "Not resolved, check the icons." "Also in live app, after selecting group by option the
  Group Feature remains highlighted, it should not be. It should behave like the filter options."
- LB-853: "1. Group Head icon size and boldness does not match design 2. Indentation of each row
  inside group does not match design 3. The pdf and doc in live app looks good (so don't change
  that) 4. The Name column is taking a lot of space in the list view, and there is lot of column
  gap between Name and Type, please check the design and accordingly have suitable column widths."

Measured in a real browser against the prototype (the live Vercel deploy could not reach the
Repository screen at all for this round — see "Design reference" below):

- **Group button icon (LB-851).** `GROUP_BUTTON_BOXES` was the prototype's own 24-grid numbers
  (`repository.js` `RP_ROWS`) rescaled onto a 16-grid with a hand-picked stroke-width. Measured
  side by side: app `stroke-width` 1.3 of a 16 viewBox vs the design's 1.7 of 24 — about 15%
  bolder once both are compared at the same 15px displayed size. Fixed by drawing the prototype's
  own numbers verbatim, on its own 24-grid (`viewBox="0 0 24 24"`, `strokeWidth="1.7"`,
  `{x:3.75,y:4.1,w:16.5,h:6.75,rx:1.9}` / `{x:3.75,y:13.1,...}`), so the stroke and the gap between
  the boxes match to the pixel with no rounding.
- **Group button stays highlighted (LB-851).** `.rp-group.is-on` carried `background:
  var(--bg-sunk)`, a persistent fill — the text the book currently has ("a filled light button
  while grouped"). Every filter chip's own `is-on` (`clavia.css .mx-dd.is-on`) carries no
  background, only bold text, and goes back to plain once its menu closes. Dropped the Group
  button's own background/box-shadow so it ends in exactly that state. (This is a change to what
  the already-decided book rule's own words say, not a new one-way door being decided here — see
  "Book" below.)
- **LB-853 points 1-3 (group header icon size/boldness, indentation, pdf/doc icons).** Measured
  against the prototype pixel for pixel: `.rp-grp-ic` is 20x20, color `#B5B0A7`, `stroke-width`
  1.4px in both app and design; `.pb-row.is-in-grp .pb-td-name` is `padding-left: 46px` in both.
  Already match — no code change.
- **LB-853 point 4, the Name column (LB-853).** `useFitColumns`/`fitColumns.ts` (the shared
  equal-spacing algorithm, ported from the prototype's own `pbFit`) measures every rendered row's
  intrinsic width and sizes the Name column to the widest one it finds, with no ceiling of its own
  (only the *other* columns have one, `shrinkTo`, once the table runs out of room — LB-273). On QA
  data, one document with a 230-character name set the whole table's Name column to 400px (its own
  content only 150-170px), crowding Type/Status/End date/Source into a 24px gap. A 340px cap on
  the Name cell itself (the grid item `useFitColumns` measures — a cap on the row-name span one
  level further in is not read back during `max-content` track sizing, confirmed by measuring
  both) bounds what one outlier can ask for: the same document now sizes the column to 340px with
  a 36px gap.

Gap rows: `rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.group-stroke-bold`,
`rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.stays-highlighted`,
`rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.name-column-balloons`
(`prd-work/gaps/done/repository-list-group-look-3.json`, joined into `prd-work/gaps/gaps.json`).

## Book
No `prd/` change in this PR. `legal-repository-document.r.the-group-button-shows-it-is-on`'s
current text ("a filled light button while grouped") has not caught up with Hitansh's 16 Nov
instruction to drop that fill — flagged in `today.md`'s "Open points" as a follow-up for the book
rather than edited here.

## Design reference
Checked the live Vercel deploy first (`clavia-ten.vercel.app`), per instructions. Its bundle
currently has no "Repository" or `rp-`-prefixed class anywhere, and opening `#repository` (or
`#vault`, the route the Repository took over) falls back to Home. Run locally
(`prototype/`, `node dev-server.mjs`), the same thing happens, with a console error:
`Uncaught SyntaxError: Identifier 'RP_ROWS' has already been declared` — `repository-data.js`
declares `RP_ROWS` for its seed rows, and `repository.js` separately declares `RP_ROWS` for the
Group button's path data; both are top-level `const` in their own `<script>` tag, which a browser
treats as one shared scope, so the redeclaration throws and the whole `repository.js` script never
runs (`repositoryView` is left undefined). This is why the live deploy cannot reach the screen
either. Not fixed in this PR (`prototype/` is out of scope here — app/src only); a separate
background task is flagged for it so the prototype becomes checkable again.
To take the measurements above, the browser used for this PR ran the local prototype with that one
constant renamed for the session only, never committed (`git diff` against `prototype/` is empty).

## What changed
- `app/src/clavia/repository/marks.tsx`: `GROUP_BUTTON_BOXES` and `GroupButtonIcon` redrawn on the
  design's own 24-grid numbers and stroke-width.
- `app/src/clavia/repository/repository.css`: `.rp-group.is-on` drops `background`/`box-shadow`;
  new `.rp-card .rp-c-name.pb-td-name { max-width: 340px }`.
- Tests: `marks.test.ts` (the icon's exact numbers; `.rp-group.is-on`'s CSS carries no background;
  the Name cell's cap exists); new `RepositoryListScreen.group.dom.test.ts` (mounts the real
  screen, clicks Group then Counterparty, checks the button ends at exactly `mx-dd rp-group is-on`
  — the same class shape a chosen filter chip carries — with no lingering inline style).

## Regression check
- `.rp-group`/`.rp-group-ic`/`GROUP_BUTTON_BOXES` are drawn only by `RepositoryListScreen.tsx`'s
  Group button; nothing else imports `GroupButtonIcon`.
- `.rp-c-name` is the Repository list's own Name column class (`repositoryView.ts` `COLUMNS`); it
  does not appear on any other screen's table. The cap is scoped under `.rp-card`, this page's own
  card, so Intake/Playbooks/Templates/Settings tables (which use the same shared `.pb-td`/
  `pb-row-name` classes, and the same `fitColumns`/`useFitColumns`) are untouched — confirmed by
  grep: no other screen uses `rp-c-name`.
- Vinay's open PRs on this area (#700, #699, #652, #651) touch `RepositoryDocumentPage.tsx` and
  different selectors in `repository.css`/`marks.tsx` (status marks, the switcher) — no overlap
  with `.rp-group`, `GROUP_BUTTON_BOXES` or `.rp-c-name`, checked with `gh pr diff`.
- Checked and passing: every existing `marks.test.ts` case (status marks, the Group picture's two
  boxes, the fold tooltip, the group header icon/indent/divider numbers) — unaffected by the
  stroke/viewBox change (still 2 `<rect>`, no `<path>`) and the background removal (no case
  asserted a background existed).

## How tested
- `cd app && bunx tsc -b` — clean.
- `bunx vitest run src/clavia/repository src/clavia/shared` — all passing (see note on the
  docxView/wordFidelity timing tests below).
- `bunx oxlint` on every touched file — clean, same as main.
- Real browser, side by side at the same width: the app (`bun run dev`, QA tenant data) and the
  local prototype (`node dev-server.mjs`), grouped by Counterparty and by Type. Before: Group
  button stroke visibly bolder than the prototype's, sunk fill stayed after picking a grouping, one
  long QA document name stretched the Name column to 400px. After: stroke matches, the button goes
  back to plain bold text once its menu closes (matching a chosen filter chip), and the same
  document's row sizes the Name column to 340px with a readable, even gap to Type. Measured values
  (not saved as image files — the browser pane tool this session used has no screenshot-to-file
  export) are in `prd-work/slices/slice.repository-list-group-look-3/screens/measurements.md`.
- Fail-before / pass-after: the new `marks.test.ts` cases and the new
  `RepositoryListScreen.group.dom.test.ts` fail against the pre-fix code (16-viewBox icon /
  `background` present / no cap on the Name cell) and pass against this PR's.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

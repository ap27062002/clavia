# The redesign, against the artifact

What the artifact (1 Dec 2026) changes, what has been brought over, and what
has not. The artifact is the base: three umbrella flows — `flow-markup`,
`flow-compare`, `flow-draft` — and every other journey is a variant of their
six beats.

---

## Done

**Foundation** — `tokens.css` on the artifact's neutral greys (`#191919`,
`#474747`, `#676767`, `#959595`, lines `#E9E9E9` / `#F1F1F1` / `#DCDCDC`,
hover `#F0F0F0`, press `#E8E8E8`), Instrument Sans with Spectral, the accent
green rather than gold. `base.css` carries what holds everywhere: nothing
above weight 500, Spectral titles, the shadow ladder as four tokens, the
three easings, the press scales, one focus ring, the green caret, tooltips
that wait 0.35s to open and none to close.

**Chrome** — rail 250px, items 36px, glyphs stroked with the `#metal`
champagne gradient. Table row hover as a rounded plate overhanging the
gutters by 12px with its hairline suppressed (on `::after`; `::before` is
already the inter-row rule). Header tabs, filter chips and search at
28–32px with 6px corners on the neutral ground. Detail bar 52px over the
280px outline column. The send key absent until there is text, sliding out
from under the mic, filled with the green gradient. A grid view with covers
that render the document in miniature, on Playbooks and Templates.

**The mapping card** — docked above the box with the question card, the
list scrolling inside it and the column heading and the counting primary
both pinned, so what is being asked and how much has been said yes to are
always on screen. Its primary counts (*Use 5 values*) and is dead at zero.
The rows it could not place fall under *Mapping required 4* with the tip
that says why, and ticking one opens the field menu first — a value cannot
be taken before it has somewhere to go. Answered, it leaves the same
one-line receipt an answered question leaves.

**The work log** — each step's mark is now its state: a ring that spins
while the step is in flight and a tick that draws itself when it lands, both
13px on the same centre so the column does not shift. Which system answered
is still said in the folded summary and on every result row's own logo. How
long a step takes comes from the step — `ms` where the writer knew it, and
otherwise from what came back, so reading nine rows is not the same beat as
a line of reasoning. A step may carry an aside that folds open under it
(*4 it could not place*). Under `prefers-reduced-motion` the whole sequence
resolves at once, with no spinner. Fixed on the way: an open log was a box
measured at the moment it opened, so anything unfolded inside it afterwards
was clipped.

**Citations and provenance** — read back off the artifact's own
stylesheet, rule for rule, after the first pass went by my paraphrase of it
and got two things wrong. The chip: `height:22px`, `padding:0 8px 0 7px`,
`margin:0 2px`, `border-radius:6px`, `background:#f2f2f1`, `font-size:12px`,
`vertical-align:1px`, hover `#e9e9e8`, and `cursor:default` unless it goes
somewhere — a citation is a label first. The mark is a **12px source glyph
in the faint ink**, not a dot (the dots were mine, and wrong). The label is
the record's own short name — *deal sheet*, *our standard*, *template* —
and the sentence that says what kind of source that is, and the words it
was read from, is on the pointer: `data-tip`, which the house tooltip now
widens to 260px and wraps and left-aligns for a citation, replacing the
hover card I had built. In the document each filled value is
`span.fl-f` with its provenance as an **inset rule** rather than an
underline — `inset 0 -1.5px 0 rgba(74,111,168,.45)` read out of their
sheet, `#CFCEC9` our standard, `rgba(201,151,63,.6)` with `#9A6A1F` ink for
a gap — plus the `.hl` tint at `#EEF2F8`. An underline sat too low, broke
for descenders and read as a hyperlink; the inset rule hugs the line of
type, which is why the artifact uses it. Redlines run on the two muted
inks, `--ins: #2F6B47` and `--del: #A0503D`, across the draft, the version
diff, the add-in timeline, the agent chats, the horizon and the settings
preview; ours keeps the darker accent, so two hands in one document are
still two hands.

**The field panel beside the draft** — `.fl-fl`, 280px on the left of the
document, white against the page's grey. One `.ff-it` per template field: a
label, the value as an auto-growing textarea, and the source under it,
shown only while the row has the focus — *From Northwind — deal
sheet.xlsx*, *Our standard*, *Edited*, *Not filled*. It is bound both ways.
`mxDraftBlocks` now stamps every value with `data-cl="f<key>"`, so focusing
a field puts `.hl` on each place that value landed and scrolls the first
into view; typing rewrites those spans, re-inks their provenance rule,
flips the field to *Edited* and moves the count in the heading. Empty a
field and the document gets its bracketed amber gap back; type the original
value again and it goes back to saying it came from the sheet, because it
did. Two things the artifact does not have to solve and we did: the pane
steps out under 640px, since 280px of fields in a 320px panel leaves the
agreement one letter wide; and a textarea measured while the pane is
`display:none` reports no height, which written back is a row with no value
under it — so a measurement of zero is discarded and every row is measured
again when the pane returns.

**Flows** — the question card with its `n of m` pager, number keys, each
option's consequence in italics, a stop where the question allows one, and
the answer kept as a one-line receipt; inherited by all 58 journeys through
the shared primitive, and the pager wired into all seven question runners.
The halt when the playbook is read from the other end. The follow-on
actions as one row of hairline pills.

**The sweep** — the rest of the flow surfaces, against the same extracted
rules:

- **The attached file** — 48px on a `.5px` ring with a 26px mark and the
  name at 13/17 weight 400, where ours was a 1px-bordered box with a 22px
  mark and a 500 name. Hover deepens the ring instead of changing it.
- **The thing it made** — the document card in the thread: `.5px` ring and
  `0 1px 2px` instead of a 1px border, 520 wide, a 32px mark, the name at
  14/20 weight **400** (ours was 550) and the sub-line in ink-3. The hover
  no longer lifts the card off the page; it deepens the ring, which is what
  the artifact does.
- **A thing named inside a sentence** — `.fl-chip`: 22px, radius 6, white
  on a `.5px` ring, 13px. Ours was a 14px sunk-grey chip with a 1px inset
  border. Worth keeping separate from the citation chip: a source you can
  check is flat grey with no ring, a thing the sentence is about is white
  with one.
- **The follow-on pills** already matched; only their ink was a step light
  (ink-3 where the artifact uses ink-2).
- **The request page** — ours is `rqp-*` against the artifact's `rq-*`, a
  different implementation of the same screen, and the architecture
  already agreed. The summary block was the gap: a green-to-cream gradient
  under a green uppercase heading, where the artifact has one flat
  `#F8F9FA` with no ring and a quiet label whose mark alone is green. Also
  the document rows to 52px and the title's leading to 35px.
- **The page in a column** — found while checking the ladder view: the
  document's margins are now set by its own scroller rather than by the
  panel, so a 168px column gets 14px margins instead of 28px. Three steps:
  56/60 on a full page, 32/28 under 560px, 18/14 under 340px.

**Where the tokens live** — `prototype/src/tokens.css` is generated from
`design/tokens.json` by `design/copy.mjs` and says "Do not edit here"; the
re-skin edited it by hand before that rule reached this branch. The values
are now in `design/prototype-looks.json`, which is laid over `tokens.json`
and written into the prototype's copy only: 53 tokens added (the brand set,
the shade inks, the roles, the shadow ladder), 26 values set (the artifact's
neutrals and the brand aliases, the Instrument Sans font, the 250px rail),
and midnight navy. The regenerated prototype CSS is value-identical to the
hand edit (122 root tokens, 9 navy).

It is not in `tokens.json` because that file also generates the React app's
tokens, and a change under `app/` is slice work: the product-book check's
`slice path` job fails a PR that touches `app/` without naming a slice, and
retinting the app is a product decision, not a styling PR. When the app
adopts the look, the contents move into `tokens.json` and the app's copy
follows. Marks only the prototype draws live in `design/prototype-icons/`
for the same reason: `design/icons/` is copied into `app/`.

Three values the artifact uses **fail the repo's own contrast floor**, and
would have to be decided before they could go in the shared source:
`text-faint` `#959595` is 3.00:1 on white against 4.5, `rail-text-faint` at
0.40 alpha is 3.23:1, and a `#F0F0F0` hover takes the Word review's faint
text to 4.44:1.

`count-raw-colours --check` already fails on `main` (39 files over their
allowance). The 12 files this branch had made worse are back within theirs;
37 files are over now. Brand logos are files, not tokens: a logo's colours
belong to the brand, so the picker's marks, the PDF mark and BigQuery's
logo come through the sprite or an `<img>`.

**How this was finally done** — the first passes went by my notes and by
grepping the artifact for one class at a time, which is why the cards, the
work log and the document all stayed visibly off. The artifact's stylesheet
is now extracted whole (421KB, 5,280 rules) and each surface rebuilt
against its own rules:

- **The question card.** Ring `.5px rgba(0,0,0,.12)` not `1px` warm; radius
  14; title 15/22 at 500 not 14 at 600; the row a grid `28px minmax(0,1fr)
  auto` with the number key a 28px square on `#F1F1EF` (ours was a 17px
  pill), the label 14/20 at **400**, the consequence 12.5/18 **upright**
  (ours was italic and indented), no gap between rows and a hairline
  between them instead, suppressed on hover. The foot is a `#F8F8F7`
  full-bleed bar with a `.5px` top rule, sticky when docked.
- **The mapping card.** No box around the list — the rows sit on the card
  at 38px each, grid `16px minmax(0,1fr) auto`. The tick is a 16px square
  with a `1px #C9C8C4` ring, filling `#1C1C1B`. The Fills picker is 26px
  with no ring or ground until hover, and the row's own hover yields to it.
  *Mapping required* is a plain 12px heading with its count in an `em`, not
  amber uppercase; the amber is the info mark on the value, which now
  carries its reason as a tooltip. The body line is back, as the artifact
  writes it: the two counts. Select-all now ticks only rows that have a
  field, because a value with nowhere to go cannot be used.
- **The work log.** A hairline box, radius 12, white, rows ruled off inside
  it at `10px 14px` — not a thread of free-standing lines. Grid `16px
  minmax(0,1fr) auto` with the count pinned to row 1. The spinner is 12px
  (`inset 0 0 0 1.5px #D9D8D4` plus a `1.5px` top border); the tick is 14px
  in `#4F8A62`. The header is a 24px pill with its own hover ground.
- **The document.** The surround was a flat warm `#EDEAE4`; it is a cool
  grey lit from above — `radial-gradient(1200px 480px at 50% -140px, …)`
  over `linear-gradient(180deg, #F4F5F6, #F6F6F7)`. The page: 640 wide,
  radius 16, padding `56px 60px 64px`, a hairline ring with a wide low
  lift, and the title Spectral 24/32. In a narrow panel it gives its
  margins back rather than squeezing the text.

---

## Outstanding

### 1. Elsewhere

- **What the sweep did not reach.** The review screen (`#rv`, which we do
  not have), the request page's other tabs (Documents, Comments, Details,
  Deal Team, Activity — only Overview was diffed), and the artifact's own
  `.fl-seg` tally strip, which turned out not to be a view switcher at all
  but a red/amber/green count over a playbook. `scratchpad/art/rules.txt`
  is the extracted stylesheet, one rule per line, if more is wanted.

- **The review table still runs Word's blue** — `--jv-ins: #1D4ED8` in
  `review.css`. It was left deliberately: there, blue is *their*
  insertions against our green, and the table is the next item on this
  list, so the two should move together.
- **The other step runners** — `rdSteps` (the flows) takes its dwell from
  the data; the runners in `agents-build.js`, `skills.js`, `intake-ai.js`,
  `playbook-view.js` and `app.js` still use their own fixed beats. They all
  render through the same `stepEl`, so the marks and the asides are already
  theirs.
- Only the spreadsheet flow's two steps carry an explicit `ms`; the other
  rdSteps call sites use the row-count fallback.
- **The review table is a screen we do not have.** Not a re-skin: the
  prototype has no documents-by-questions grid at all. (`​.jv-btable` in
  `review.css` looks like one but is dead CSS carried over from the Jev
  experiment — nothing renders it.) In the artifact it is `#rv`: a `.rt`
  grid with sticky name and folder-header rows, nested member rows,
  per-cell readings (`.v` with an r/a/g flag dot, a tick, or a skip),
  hover `inset 0 0 0 1px #d4d6d4` and `act` `inset 0 0 0 1.5px #16231c`,
  a fixed 420px `.rv-side` drawer that slides in on a cell, a floating
  dark `.rv-sel` selection toolbar over row checkboxes, and a `.ced`
  cell-editor popover. Building it means deciding where it hangs off the
  rail and what rows and columns it reads.

---

## Two things worth not forgetting

The artifact's own design statement, at the top of its first stylesheet:

> VOICE calm, legal, quiet confidence · COLOUR and TYPE rail green
> `#0D1F16`, white ground; Spectral title, 400/500 only · LAYOUT rail 250
> left, home centred at 8vh, composer 660

And the two inventions that are not styling: **the question card** that
stops and asks before acting, each option carrying its consequence, able to
end the run; and **provenance rendered into the artefact**, so a redline or
a draft is reviewable rather than merely displayed.

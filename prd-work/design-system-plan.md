# Design system plan for Clavia

The checklist to build Clavia's design system from the start. It covers `app/`. The
prototype keeps reading the same tokens from `design/`.

Mood board: https://claude.ai/artifact/TfxYH5sLFS8pNiBbnBEM1R

## The design in three sentences

1. Every colour, font, size, corner and speed lives in `design/tokens.json`, named by its job
   (page, text, line, primary, danger, ...). An old name is an alias of a job token, written
   `{name}`. A theme is one set of values for those tokens (`design/themes/`). A raw palette
   layer under them waits until a second full theme exists (step 1, last item).
2. Parts live in `app/src/components/`: small parts in `ui/`, compound parts in `blocks/`.
   They get all data through props, and never import the backend, the router or the book's data.
3. Screens in `app/src/clavia/` hold the business logic and draw only with those parts. A
   lint rule and a colour check in CI block anything else.

**What I reuse, and what is new.** `design/tokens.json`, `design/copy.mjs`,
`components/ui` (Radix through shadcn), Tailwind v4 and Storybook are all already in the
repo. The one new thing is the `components/blocks/` folder. It holds compound parts like the
clause card. Today those live inside the screens, so a screen and its look cannot be pulled apart.

## What I found today (23 Nov 2026)

- **Two token sets.** Clavia's 41 tokens (`--cv-*`) are in `design/tokens.json`. The
  shadcn tokens (`--primary`, `--success`, ...) are set in `app/src/index.css`, with a
  light block and a dark block. That file belongs to the UnifyApps engine. The base parts
  read the shadcn set. The Clavia screens read the Clavia set.
- **Tokens are named by colour or place, not by meaning.** For example `gold`, `sand`,
  `rail-bg`. A theme cannot swap "gold" for blue and still call it gold.
- **Tokens are used a lot, but not everywhere.** `clavia.css` has 6,935 lines. It reads
  tokens 2,755 times. It also has 1,041 raw colours written straight into it, which a theme
  cannot reach. (A first count said about 660. It counted only `#…` values outside variable
  lines. The full count adds `rgba()`, `hsl()` and raw values inside variables.)
- **The screens add a little more.** 73 inline `style={{…}}` blocks. Only 2 raw Tailwind colours.
- **The base parts are barely used.** Only 18 files import from `components/ui`.
- **Some colours fail contrast.** Body text needs 4.5:1.
  - `text-faint` (#9A968E) on white: 2.95:1. It is used 388 times.
  - White initials on the three agent avatar colours: 4.01, 4.35 and 4.13.
  - The mood board uses darker shades that pass.

## The checklist

### 0. Agree the feel (with the chief designers)

On 23 Nov 2026 these were set to the recommended answer, so the work could go on. On 24 Nov
2026 Saumya Pandey, PM and developer on Legal Brain, confirmed all of them after seeing the
parts live in Storybook ("choose recommended for all"). Any of them can still change after the
designers look: a change is a token value, not a rebuild.

- [x] Share the mood board. It has 6 boards: the feel, the parts, desktop, tablet, phone, and
  Word. **Approved by Saumya Pandey on 24 Nov 2026.**
- [x] Pick the direction. **Picked: Clavia (today's look).** It is what the product already
  uses, so nothing moves. Ink and Night stay on the board as proof that a theme swap works.
- [x] Decide light only, or light and dark. **Picked: light only.** The copilot needs light
  today (see open question 3). Dark is one more token block later.
- [x] Confirm the fonts. **Picked: Geist for the interface, Spectral for contract text,** as today.
- [x] Confirm the devices. **Picked: desktop, tablet, phone, and the Word side panel.** Parts
  are built to work at 390 px wide and in the 350 px Word pane.

### 1. Tokens

This step was re-planned on 23 Nov 2026 after research and a critic's review. The first
draft renamed and layered the 41 tokens. The critic showed that moves no screen: a theme
can only reach a colour that reads a token, and today about half do not. So the order is:
measure first, then grow the reach, then rename by job.

- [x] **Measure the reach.** `design/count-raw-colours.mjs`: before step 1, 1,662 raw colours to move in the
  app and 2,215 in the prototype. About 55% and 62% of the places that set a colour use a token. It
  leaves 4 files alone on purpose, each with a reason: the engine's `index.css`, the .docx
  viewer, a slide deck page and the icon sprite. Saved per file in `design/raw-colours.json`.
- [x] **See the reach.** `design/theme-reach.mjs` paints every token a loud colour. Measured on
  the prototype's 7 main screens, comparing each element before and after, with transitions
  off: `main` reaches 84–98% of the coloured elements on screen, and this branch the same
  except the agent builder (92% to 94%). Step 1's swaps landed mostly in screens these 7 do
  not show (177 of the prototype's 238 are in `modules.css`), so step 1 shows in the raw-colour
  count, not on these screens. (A first measurement said 67–79%: it counted a colour mixed from
  a token as unreached, so it was too low.) What stays is colour written straight into the code,
  and screens that set their own token values. Hover, focus, dialogs and content below the
  fold are not measured. The app's own screens need a tenant sign-in, except the login page:
  there the engine mapping changes nothing you can see (`prd-work/design-proof/app-login-page.jpg`).
- [x] **Contrast check on the real pairs.** `design/check-contrast.mjs`: 24 pairs, checked in
  the base look and in the review theme. Runs on push (in `.githooks/pre-push`, not in CI).
  It had 9 known failures. On 24 Nov 2026 Saumya Pandey picked the darker values (shown side by
  side in `prd-work/design-proof/contrast-choices.html`), so all 24 pairs now pass 4.5:1:
  `text-faint` #9A968E to #716E68, `accent` (and so `gold`) #847347 to #7D6D43,
  `rail-text-faint` 40% to 58% sand, and the review's `text-faint` #8f8a85 to #726e6a. The cost:
  faint text is now close to soft text (5.1:1 and 5.5:1 on white), so the app has nearly 2 grey
  levels, not 3. `link` and `focus-ring` keep #847347; they already passed.
- [x] **Point near-copies at their token.** `design/use-tokens-for-near-colours.mjs` swapped
  191 colours in 8 app CSS files for the token they copy (every channel within 2). It matches
  by job: the CSS property says text, fill or line, and the selector tells hover from rest and
  the rail from a button. It always writes `--cv-` names, because the short names exist only
  inside `.cv-app` and a pop-up may draw outside it. It leaves out review.css, the Word pane
  files and clauseCitations.css. A critic checked it: no swapped rule draws inside the review
  screen. A check of the first 145 changed lines found no open PR changing them. The final diff
  is bigger and was not checked line by line: 10 open PRs share files with this branch, and
  PR 789 (LB-571) shares 13 of them, so expect conflicts there. In the prototype
  it swapped 238 more (its tokens are short names on :root).
- [x] **Stop screens setting their own token values.** Only `review.css` did. Its 10 values are
  now a theme, `design/themes/word-review.json`. `copy.mjs` writes it into
  `clavia/tokens.css`, with the same 3 selectors. Headless Chrome read 13 tokens, each under both
  its names, in all 4 places, plus the body's text colour, before and after: all 56 readings
  are the same. The contrast check now checks the
  theme too (3 new known failures: its faint grey).
- [x] **Point clavia.css's `--palette-*` group at the tokens.** 25 of its steps were exact
  copies of a token and now read it. The other steps have no token with that value; they stay.
- [x] **Audit jobs, then rename.** New job tokens hold the values: `primary`, `on-primary`,
  `hover`, `focus-ring`, `link`, `accent`. The old names stay as aliases (`gold` is `{accent}`,
  `tint` is `{hover}`). `design/use-job-tokens.mjs` moved 437 uses in the app and prototype:
  250 tint to hover (hover, focus, open and selected rules only), 84 rail-bg to primary (every
  one a button, a checked box or a current step), 79 gold to accent, 19 sand to on-primary,
  5 gold to focus-ring. Then 24 button borders followed their fill to `primary`, and 6 brand
  areas (the logo, the sign-in panels, the deck cover) went back to the rail names on purpose;
  the script now skips brand areas, and its dry run lists 0 moves. Tint outside a state rule stays tint: its job is not clear yet.
- [x] **Add tokens for the colours that have none:** `success` #1F6E46, `warning` #A06B12,
  `danger` #B4483C, `info` #3A6AA8. Each is the colour the app used most for that job, darkened
  only where it failed 4.5:1 (success, and warning by 2 steps).
- [x] **Agree the scales.** Picked by the recommended answer, from the values the app uses most:
  font sizes 11, 12, 13, 14, 16, 20, 24, 32 px (`font-size-xs` to `-4xl`); radius 6, 8, 12 px
  and full; shadows sm, md, lg; layers `z-raised`, `z-menu` 420, `z-dialog` 430, `z-toast` 440;
  `focus-ring-width` 2 px. Spacing uses Tailwind's 4 px scale, which is already a token scale.
  New parts use these. Moving old screens to them is step 5, because most of today's 58 sizes
  are half steps (12.5, 13.5) and moving them changes the look.
- [x] **Make one token set.** Picked: never edit the engine's `index.css`; layer on top.
  `design/engine-names.json` says which Clavia token each engine name follows (`--primary` is
  `--cv-primary`, `--muted-foreground` is `--cv-text-soft`, ...): 44 names, covering colours,
  the tinted state colours (`--success-subtle`, `--success-border`, ...), placeholder and
  disabled text, the radius (`--app-radius`, 10 px as before) and Tailwind's text sizes
  (`--text-xs`, `-sm`, `-base`, the same px as before). `copy.mjs` writes it into
  `clavia/tokens.css`, on :root and again inside each theme, and that file loads after
  `index.css`. Only the sidebar names keep the engine's values (no screen uses them). This is
  the first change you can see: shadcn parts and the Word pane's copilot buttons move from
  neutral grey and near-black to Clavia's warm greys and dark green. One more: Tailwind's text
  sizes still follow the browser's own font-size setting: the size tokens are in rem.
- [x] Keep `tokens.json` flat. It is still one flat file; an alias is written `{name}`.
  `design/check-same-look.mjs` proves a token change kept the look: on 23 Nov 2026 all 49,271
  CSS declarations in the app and prototype matched `main`, every colour within 2, leaving out
  only `clavia/theme.css`, the one file meant to change.
- **Where step 1 left the count.** App: 1,434 raw colours to move, 63% of the places that set
  a colour use a token (55% before). Prototype: 1,977 to move, 66% (62% before).

### 2. The parts

Built on 23 Nov 2026. Two choices differ from the first plan, both to reuse what exists:
- Each part is one file in the folder, kebab-case, with its story beside it
  (`components/ui/status-badge.tsx` + `status-badge.stories.tsx`), as the 25 shadcn files
  already were. Not one folder per part.
- A block may use other blocks (a comment thread is comment cards plus a composer). The rule
  that matters holds: no business data, no router, no raw colour.

- [x] **`components/ui/`: small parts.** All 28 planned parts exist, each with a story.
  - New: `Box`, `Stack` (`HStack`, `VStack`), `Text`, `Heading`, `IconButton` (its `label` is
    required by its type), `Link`, `Field` (wires label, help, error and aria-invalid),
    `Combobox` (cmdk in the Radix popover), `StatusBadge` and `EmptyState`. A `toast` wrapper
    was dropped in review on 24 Nov 2026: nothing called it. Step 5 adds it with its first caller.
  - Parts hold no business words or rules (review, 24 Nov 2026). `StatusBadge` takes a tone and a
    word, and `RequestCard`, `ClauseCard` and `CommentCard` take the screen's own badge, due words
    and labels, so each screen keeps its own status list.
  - `Button` gained `loading` and `disabledReason`: the button stays focusable, ignores clicks,
    and gives the reason in a tooltip and to screen readers.
  - Already there (shadcn): `Input`, `Textarea`, `Select`, `Checkbox`, `Radio` (radio-group),
    `Switch`, `Badge`, `Avatar`, `Tooltip`, `Skeleton`, `Table`, `Dialog`, `Sheet`, `Popover`,
    `Menu` (dropdown-menu), `Toast` (sonner).
  - Moved: `DatePicker` from `clavia/shared` to `components/ui/date-picker.tsx`, on the Radix
    popover and tokens; its 3 importers point at it; its 15 tests pass at the new path.
  - Not moved: `clavia/shared/Menus.tsx` (768 lines, 17 importers). It is a hand-built pop-up
    system next to Radix, and it holds domain menus (`PeopleMenu`, `FilterPop`). Moving it
    would leave two pop-up systems in `ui/`. Its screens move to `Menu` in step 5.
- [x] **`components/blocks/`: compound parts.** `AppShell`, `Rail`, `PageHeader`, `SidePanel`,
  `ClauseCard`, `CommentCard`, `CommentThread`, `Composer`, `RequestCard`, `ContractPage`, each
  with a story. "Tabs with panels" is `components/ui/tabs.tsx` already, so it has no block.
  The screens still draw their own copies of these until step 5 moves them over.
- [x] Every part shows the states that apply to it, in stories: 246 stories in all. An audit
  of the story names per part (23 Nov 2026) found:
  - **Disabled with a reason** on every control that can be off: Button, IconButton (its own
    `disabledReason`), Combobox, DatePicker, and through `Field`'s `disabledReason` (the
    control turns off, the reason becomes its described text) Input, Textarea, Select,
    Checkbox, Radio and Switch. Menu items take `disabledReason` and show it under the name.
    Tabs show a disabled tab with its reason in text. Tested in `parts.dom.test.ts`.
  - **Focus**: a Focus story on all 28 interactive parts and blocks. A browser draws the ring
    only after a key press, so the story puts focus on the first control and asks you to press
    Tab once; checked by hand on the request card (gold ring). The 5 pop-up parts (dialog,
    alert dialog, sheet, popover, menu) are open in theirs, with focus inside. The 15 display
    parts (avatar, badge, box, card, progress, separator, skeleton, stack, status badge, table,
    text, scroll area, empty state, toast, contract page) have nothing to focus. Hover is
    interactive.
  - **Loading, Empty, Error, Long text, Narrow 350 px** wherever the part can be in that state
    (a Separator cannot be loading; a Box cannot have an error).
  - Not covered: Hover as a still picture. Storybook here has no add-on that fakes it.
  - Found and left alone: the engine's dropdown menu is only as wide as its button (128 px
    at least), so a long item wraps. That is the engine's part, not this work.
- [x] One app-wide `TooltipProvider` and one `Toaster`, both mounted once in `main.tsx`. Each
  `Button` also mounts its own small tooltip provider, so its tooltip is always there and the
  button never remounts when a disabled reason comes or goes. The cost, measured: 1,000 Buttons
  mount in about 217 ms, against 21 ms for 1,000 plain buttons (about 0.2 ms each).

**A critic's review, and what it changed.** A first critic found real bugs, all now fixed
and kept fixed by `app/src/components/ui/parts.dom.test.ts` (14 tests). For 5 of the fixes
(the date picker's click and focus fixes, the combobox search, and the retry while a button is
off) the fix was taken out and its test failed, then put back. A second critic then checked the fixes and found 3 more, also fixed:
the date picker took focus back after a press elsewhere, Button hid its tooltip's description
from screen readers, and the combobox searched hidden values. The first round:
- The date picker let clicks out of its pop-up: on the Requests list, "Next month" opened the
  request behind it. It now keeps its clicks and keys, returns focus to its button after
  Escape, and sets aria-expanded on that button.
- `disabledReason` was read twice, a press still opened a menu, and a reason that came and
  went dropped the keyboard focus. The reason now sits beside the button, presses and
  Enter/Space are blocked, and the tooltip is always mounted so the button never remounts.
- The combobox pointed `aria-controls` at nothing, dropped `required`, and mixed up two
  options with the same label.
- A theme did not reach the engine's names inside the review theme, the dialog dimmer, the
  engine's radius, Tailwind's text sizes and shadows, the tinted badge colours, or the
  placeholder and disabled text. `design/engine-names.json` now maps all of them; `copy.mjs`
  writes it on :root and again inside each theme. New tokens: `scrim`, `radius-md` (10 px, the
  engine's radius), and the shadow tokens now hold Tailwind's own values, so nothing moved.
- Smaller: the composer now uses the shared Safari-safe Enter check (`lib/ime.ts`), the request
  card has no blocks inside its button, the status badge takes a `tone` for lists other than
  requests, and the app shell's skip link uses a unique id.
- The first reach test was wrong: it counted a mixed colour as reached without checking it.
  It now compares each element before and after.

**How step 2 was proved**
- `app/src/components/components.boundary.test.ts` (179 checks). Each part and story may import
  only from an allow-list: plain libraries, other parts, and 4 `@/lib` helpers that hold no
  business data; a relative import may not leave its folder; `export … from`, `import()` and
  `require()` count. No raw colour of any kind: hex, colour functions (`rgb`, `lch`, `color()`
  ...), Tailwind palette colours (`bg-black`), colours in brackets (`bg-[white]`), and CSS colour
  names given to a colour property (`fill="white"`). A planted file with 10 mistakes (5 imports,
  5 colours) fails on all 10.
  The 3 SDK wrappers at the top of `components/` (copilot, artifacts, FileViewer) are not parts
  and are left out.
- A theme reaches every part: `node design/check-parts-reach.mjs` (with Storybook running)
  opens all 246 stories in headless Chrome, sets every colour token to a loud test colour, and
  compares each element before and after. On 24 Nov 2026:
  - set on :root (a theme for the whole app): 2,174 of 2,174 coloured elements changed (100%);
  - set only inside `.cv-app.word-review` (a theme for part of the app, like the review):
    every element changed except 8 dialog dimmers, which draw outside that part of the page;
    they read the `scrim` token, so a whole-app theme reaches them.
  It exits 1 on a miss: a planted story with a raw colour was caught.
  Screenshots in `prd-work/design-proof/`: the whole shell in Clavia's colours, then in the
  mood board's Ink colours, changed by tokens alone.
- Nothing else moved: `design/check-same-look.mjs` found all 49,271 CSS declarations in the app
  and prototype equal to `main` (every colour within 2), apart from `clavia/theme.css`, the
  file meant to change.
- The app builds (type check, lint, bundle), all 3,302 tests pass, and Storybook builds.
- Not done: `Text` with `variant="label"` draws a span but is typed as a `p`.

### 3. Storybook

- [ ] Run the Storybook ticket (`prd-work/storybook-ticket.md`), changed to this layout: a
  story for every part in `ui/` and `blocks/`.
- [ ] Turn on the accessibility check in CI from day one.

### 4. Rules that block mistakes

- [ ] A lint rule (oxlint `no-restricted-imports`): files in `components/` may not import
  `@/data`, `@/clavia`, the app-builder SDK, React Query or the router.
- [ ] A CI check: files in `clavia/` may not hold raw colours (`#…`, `rgb(…)`, `bg-[#…]`)
  or colour in `style={{…}}`.
- [ ] Both run on every pull request.

### 5. Move the screens over

- [ ] One screen per pull request. Swap its markup for parts, then delete its rules from `clavia.css`.
- [ ] Track the number of raw colours with `node design/count-raw-colours.mjs`. Today
  1,434 to move in the app (1,662 before step 1). The goal is 0, not counting the 4 files left
  alone on purpose.
- [ ] Moving a screen is a rewrite where a part renamed things (review of 24 Nov 2026):
  - `EmptyState`: the old `clavia/shared/EmptyState` has `line` and `actions[]`, the new one has
    `description`, `primaryAction` and `secondaryAction`. The old one draws the alert icon itself
    for `tone="error"`; the new one takes the icon from the screen.
  - `Composer` sends on Enter. The review screen's `CommentComposer` sends on Cmd/Ctrl+Enter.
    Open question for the PM: which one should every comment box use?

### 6. Prove it

- [ ] Add a second theme and take a screenshot of every screen in both. Nothing may stay
  in the old colours.

## Lessons from teamwork

Teamwork's team built the same kind of system for a Linear-style app. These are their
hard-won lessons, and where the plan uses them.

| lesson | where in the plan |
|---|---|
| A check that is not wired into CI does nothing. Their Storybook a11y check never ran, and 3 of 7 Sidebar stories failed quietly. | 3 and 4 |
| Only one folder had an import check, so business code leaked into base parts. | 4: one rule for all of `components/` |
| They wished for a focus-ring token. They ended with 165 copies, split between 2 sizes. | 1 |
| They wished for `Box`, `Stack` and `Text` from day one. Before those there were 492 raw divs and spans. | 2 |
| They had no raw palette layer, so the same colour was copied across themes. | 1: a palette layer when a second full theme exists |
| A selected tab the same colour as its border disappeared. Check every fill against every line, in every theme. | 1: contrast script |
| Give a one-off line its own token, not a nearby one. | 1 |
| `IconButton` must require a label. | 2 |
| Measure the real target, not old specs. | 0: the mood board is the target |

## Open questions, with my pick

1. **Stateless and stateful in one folder or two?** My pick: one folder, `ui/`. Whether a
   part remembers "open" does not change who may use it. A separate `blocks/` folder for
   compound parts is the split that matters.
2. **Which base library?** My pick: keep Radix and Tailwind, which are already in. Teamwork
   uses Base UI. Changing gives us nothing we need.
3. **Dark mode?** Step 0 picked light only. The tokens make the colours one more block. But
   the copilot needs light today: the Storybook setup says its light colour scheme is
   load-bearing. So dark mode is more work than a block. The Night board shows the idea only.
4. **Who owns `index.css` and `components/ui`? Answered: we do.** The app's README lists the
   only files the engine re-syncs: `vite.config.ts`, `src/main.tsx` and `src/@unifyapps/`.
   `components/ui` and `index.css` are not on that list. Git agrees: the engine bot made 133
   publishes, and only the first ("publish v2", 27 Oct 2026) touched `components/ui`, when it
   created the folder. Sujal Aggarwal edited `ui/sheet.tsx` himself on 11 Nov (LB-541). So
   editing `components/ui` is normal work. `index.css` is still never edited: the layer in
   `clavia/tokens.css` keeps our changes in our own file. Confirmed by Saumya Pandey, developer
   and PM, on 24 Nov 2026.
5. **Book id. Answered on 24 Nov 2026 by Saumya Pandey ("choose recommended for all").**
   - PR 847 and PR 848 (checks and token moves): no book id. They change nothing a person sees.
   - PR 849 (engine colours, and the 24 Nov contrast values): no book id. No book page covers
     how the app looks, and no rule's behaviour changes. The PR says so.
   - PR 850 (parts, and the date picker rebuilt on Radix with the same behaviour): the screens
     it draws, `screen.repository-details.end-date` (and its `-day`, `-clear` and `-today`
     controls), `screen.repository-details.custom-date-day` (and `-clear`, `-today`),
     `screen.repository-end-date-calendar`, `screen.repository-list.filter-end-date` and
     `screen.intake-list.due-button`. The rules it must keep include
     `legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date` and
     `legal-repository-document.set-end-date.r.clear-empties-the-end-date`.
6. **Who reviews the date picker rebuild?** Picked: the normal review on PR 850. It carries the
   date picker's own tests and the moved Repository and Intake tests. No extra step.
7. **Turn on `.githooks/pre-push`?** It is not executable on `main` (mode 644), so it never runs.
   Picked: leave it as it is in these PRs. Turning it on would start blocking every push that
   fails its checks, so it is a team change of its own.
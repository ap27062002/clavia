# design

The one true copy of Clavia's tokens and icons. The prototype and the React app both use them.

| Path | What it is |
|---|---|
| `tokens.json` | every token: colours, rail sizes, radius, motion, fonts. Named as the prototype names them |
| `icons/` | Clavia's own SVG icons and avatars. `icons/brand/` holds other products' logos, for connector screens |
| `copy.mjs` | copies them into `prototype/` and `app/` |
| `check-contrast.mjs`, `contrast.json` | checks text tokens are readable on the backgrounds they sit on |
| `count-raw-colours.mjs`, `raw-colours.json` | counts colours written straight into the code, per file |
| `theme-reach.mjs` | prints a loud test theme, to see what a theme change can reach |
| `prototype-looks.json` | the prototype's own look, laid over `tokens.json` and written into `prototype/src/tokens.css` and nowhere else: the artifact's neutrals and brand set, the shade inks and roles, the Instrument Sans font and 250px rail, midnight navy, and three values that fail `check-contrast.mjs`. It is here and not in `tokens.json` because retinting the React app is slice work, not a styling change. Not in `themes/`, because `check-same-look.mjs` and `check-parts-reach.mjs` take every file there for an app theme |
| `prototype-icons/` | marks only the prototype draws (the picker's simplified geometry, the PDF and BigQuery logos). `copy.mjs` writes them into `prototype/src/assets/brand/` and not into `app/` |
| `themes/` | looks that set some tokens to other values on part of the app. Today one: `word-review.json`, the Playbook review's Word add-in look. `copy.mjs` writes it into the app's `tokens.css` |
| `read-tokens.mjs` | reads `tokens.json` with every `{name}` alias followed to its value |
| `check-same-look.mjs` | proves a token change kept the look: every CSS colour matches a git ref (main) |
| `engine-names.json` | the engine's own names (`app/src/index.css`, never edited) and the Clavia token each follows. `copy.mjs` writes them into the app's `tokens.css`, on `:root` and in every theme |
| `check-parts-reach.mjs` | proves a theme reaches every part: runs every Storybook story in headless Chrome |
| `use-tokens-for-near-colours.mjs` | swaps a raw colour for the token it copies, matched by job |
| `use-job-tokens.mjs` | moves code off old multi-job names (`gold`, `tint`) onto job tokens |

## Old names and aliases

A value written `{name}` points at another token, so the two always match. The old names that
did several jobs stay as aliases while open PRs still use them: `gold` is `{accent}`, `tint` is
`{hover}`. New code uses the job names: `primary`, `on-primary`, `hover`, `focus-ring`, `link`,
`accent`, `success`, `warning`, `danger`, `info`.

## Can a theme reach the whole app yet?

Not yet. A theme can only change a colour that reads a token.

- `node design/count-raw-colours.mjs` gives the totals. On 24 Nov 2026 it found 1510 raw
  colours to move in the app and 2266 in the prototype. About 62% and 63% of the places that set
  a colour use a token. It leaves 4 files alone on purpose and says why.
- `node design/theme-reach.mjs` prints a CSS block that paints every token a loud colour.
  Paste it into a running page. Whatever stays beige or grey does not follow a theme: either a
  colour written straight into the code, or a screen that sets its own token values.
- The push hook warns when a file gains a raw colour. Once a file goes down, run
  `node design/count-raw-colours.mjs --update` to lock the lower number in.

## Contrast

`node design/check-contrast.mjs` tests the pairs in `contrast.json` against WCAG 2 (4.5:1
for text). A pair that fails today sits in `known_failures` with an owner and a review date.
The push hook fails when a pair gets worse, when a new pair fails, or when a known failure
starts to pass and is still listed. A passed review date only warns.

## To change a token or an icon

1. Edit `tokens.json`, or add or change a file in `icons/`.
2. Run `node design/copy.mjs` from the repo root.
3. Commit `design/` and the copies together.

Never edit a copy. `git push` runs `node design/copy.mjs --check` and refuses while a copy differs.

## Where the copies go

| From | To | Names |
|---|---|---|
| `tokens.json` | `prototype/src/tokens.css` | `--text`, `--line`, ... |
| `tokens.json` | `app/src/clavia/tokens.css` | `--cv-text`, `--cv-line`, ... The app's UI kit already uses names like `--radius`, so the app's names have a prefix |
| `icons/` | `prototype/src/assets/` and `app/src/clavia/icons/` | same file names |

The copies are committed, so each one still builds alone: the prototype on Vercel, the app on UnifyApps.

Tokens only the app uses (`--cv-panel`, `--cv-wordmark`, `--cv-rail-w-collapsed`) stay in
`app/src/clavia/theme.css`. Move one here when the prototype needs it too.

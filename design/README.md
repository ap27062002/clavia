# design

The one true copy of Clavia's tokens and icons. The prototype and the React app both use them.

| Path | What it is |
|---|---|
| `tokens.json` | every token: colours, rail sizes, radius, motion, fonts. Named as the prototype names them |
| `icons/` | Clavia's own SVG icons and avatars. `icons/brand/` holds other products' logos, for connector screens |
| `copy.mjs` | copies them into `prototype/` and `app/` |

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

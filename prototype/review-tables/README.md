# Review Tables (prototype)

The Review Tables screens, from the Review tables design signed off on 30 Nov 2026
(https://claude.ai/artifact/KJY5xsYE874mqeX6g23nv2, the "review tables" section). They show under
**Review Tables** in the app's rail, after Repository.

The book reads it as a screens source, quoted as `proto:review-tables/src/<file> "<words>"`: which
screens exist, their buttons and their words. What any of it does is the PM's to decide (check
K67), in `prd-work/pm/request-2026-11-30-review-tables.md`. Its people, companies, documents and
numbers are sample data.

**Where the design and the PM's description differ, the description wins.** Two places the design
still shows something the description changed:

- **Vault.** The Vault is later work. Wherever the design says Vault (Add from Vault, Start from
  the Vault), the product says Repository. There is no Save to Repository.
- **Other rail items inside it.** The design was drawn as a page of its own, so it carries its own
  copy of Home and chat. In the app its own rail is hidden; New Chat in the app's rail is the real
  Home.

## How it is put together

| Path | What it is |
|---|---|
| `src/*.js`, `style.css`, `data.js`, `data2.js` | the design's code, in the order `build.py` joins them (file names sort that way on purpose) |
| `_assets/` | the icon sprite and the sample people's photos |
| `build.py` | joins them into `review-tables.html` (the page on its own) and `../src/review-tables-frame.js` (the same page as one string, `window.RT_HTML`) |
| `../src/review-tables.js`, `../src/review-tables.css` | the app's Review Tables view: it shows `RT_HTML` in a frame that fills the view |

The page runs in a frame so its code and styles never meet the app's: both were written with
their own `render()`, `S`, `NAV` and class names. In the frame its own rail is hidden (the class
`in-clavia`), and it starts on version 3 with the demo table (`FIXED_VER`, `PRESET_TABLE`,
`PRESET_DEMO`), as the signed-off board does.

Its clicks live in the frame's memory only. Leaving Review Tables and coming back starts it again
at the list.

## Change it

1. Edit `src/*.js` or `style.css`.
2. `python3 review-tables/build.py` (from `prototype/`): it rewrites `../src/review-tables-frame.js`.
3. `node build.mjs` as usual. Commit `src/review-tables-frame.js` with the change.

`review-tables.html` is not kept in git. Build it to open the page on its own.

# Clavia states: hand-off

Open **index.html** in a browser to see every state live.
Everything here is generated from the app's source (`states-handoff/build.mjs`), so it matches what ships.

```
node states-handoff/build.mjs
```

Re-run it after changing any state string. Do not edit `index.html` by hand — the next build overwrites it.

## What's in the folder
| File | What it is |
|---|---|
| `index.html` | The sheet: the three list states, every module's own empty line, the row state marks, and the placeholder on an editable field. Each one quoted from source, with the file and line it came from. |
| `build.mjs` | Reads `../src` and writes `index.html`. Nothing on the page is typed by hand. |

## The three states a list can be in
One place renders all three (`src/modules.js`), so every module behaves the same way.

| When | What the person reads |
|---|---|
| The list is empty, on the **All** tab | the module's own line, or `Nothing here yet.` |
| The list is empty under one named tab | `Nothing under <tab>.` |
| A search matched nothing | `Nothing matches “<term>”.` |

Two things worth keeping: the search line **names the term back** to the person, in curly quotes,
and the tab line **names the tab**. Neither falls back to a generic "no results".

## What each list says when it is empty
Ten lists, read from source. Eight give a line of their own; `Files` and `Items` pass an empty string
on purpose, because each sits inside a screen that already explains itself and a second line would repeat it.

The wording is not uniform, and that looks deliberate: most are a plain `No <things> yet.`, while two
carry a second sentence that says what happens next —

- **Intake** — `No open requests. Everything the business asked for is done.`
- **Routing rules** — `No rules yet. Every request waits in Unassigned until someone picks it up.`

Those two are the ones where an empty list could be read as something being broken, so each says why it is fine.

## Row states
Six marks a row can carry, from `data-state`: `done`, `off`, `past`, `running`, `stale`, `waiting`.
`index.html` shows each one drawn.

## A field you can type into
An editable field with no value yet shows a prompt rather than a dash — `Add <label>` unless the caller
passes its own. The rule in the source is worth repeating here: *a fact we do not have is left out, not dashed.*

## What this hand-off does not cover
Only the states above are read from source today. Not included, because the prototype has no single
place that owns them: the working/loading surfaces (see `handoff/` for the quill's `work` state),
error and no-access screens, and per-screen first-run states.

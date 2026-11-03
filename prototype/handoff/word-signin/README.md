# Clavia for Word · Sign in — design reference

`Login.dc.html` is the exported reference from the PM's artifact
(claude.ai/artifact/Fq7yMAPHgLXr7ZieZudqWb): the add-in's sign-in
screen, 440×900. The design's values live in its inline `style="…"`
attributes and the `<helmet><style>` block; the implementation is
`src/word-signin.js` + `src/word-signin.css`, which replicate those
values rather than copy the markup.

The export's runtime files (`support.js`, `vendor/react*.js`) were
deliberately left out — they render the mockup in a browser and are
not part of the design, so this copy does not open on its own.

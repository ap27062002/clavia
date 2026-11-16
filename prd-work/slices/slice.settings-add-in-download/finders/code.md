---
finder: code
slice: slice.settings-add-in-download
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The manifest template lived inside the node script. | A second copy in the app would drift from the script; files made two ways would differ. | app/scripts/word-manifest.mjs "process.stdout.write(`<?xml version" | answered in code: the template moved to src/word/wordManifest.js (plain ESM, so `node` runs the script with no build step); the script imports it; its output was compared byte for byte with the old script for three addresses, and a vitest runs the script and compares |
| code.2 | A path-hosted app (`/c/<appId>`) must keep its base path in the pane address, and a domain-root app must not get a stray slash. | `appBase()` is '' at a domain root and the mount path with no trailing slash otherwise; the builder also strips trailing slashes. | fe:lib/appBase.ts "return base.startsWith('/') ? base.replace(/\/+$/, '') : ''" | answered in code and in addInDownload.test.ts / wordManifest.test.ts |
| code.3 | Off https (local dev) a file would point Word at an address it will not load. | The script already refuses; the page must not quietly make a broken file. | fe:word/wordManifest.js "if (url.protocol !== 'https:') return { ok: false, reason: NOT_HTTPS }" | answered in code: the button is off and a line says why (dec.2026-11-16.the-add-in-file-is-made-only-over-https) |
| code.4 | The address is put inside XML attributes. | An `&` or `"` in a path would break the file. | fe:word/wordManifest.js "const escape = (value) =>" | answered in code: the same escape as before, asserted in wordManifest.test.ts |

---
slice: slice.lb-910-word-font-faces
kind: today-check
checker: today-checker-lb910
made_at: 2026-11-17T10:30:00Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: bold and italic words of a Word file draw plain where Calibri or Cambria is installed

Sample from `check.py --sample`: t.02 (1 of 4 claims). t.01, t.03 and t.04 re-opened as well.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | wordFontFaces.ts: bold is weight >= 600, italic by style; bold/italic faces give "Family Bold Italic" and "Family-BoldItalic" style names, only the plain face gives local(family); full file read |
| t.02 | yes | yes | yes | frameFonts.ts line 76 builds one @font-face per used family and face with src localFaceSrc(...) then the data URI; 8 faces, filtered by the families the html names; a face whose data URI cannot be read is left out whole (stand-in falls back as before) |
| t.03 | yes | yes | yes | docxFonts.ts line 37 adds a FontFace on document.fonts per face with localFaceSrc(...) first and url(...) after; imports the same helper |
| t.04 | yes | yes | yes | render.ts line 251 calls frameFontCss(drawn); line 253 puts it first in frameCss; frameCss goes to paginate and into the frame's style tag at line 273 |

---
slice: slice.request-form-documents-row
kind: today-check
checker: today-checker-lb566
made_at: 2026-11-10T22:20:10Z
status: done
---

# Today check: the New Request form's Documents row after a document is listed

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06 (6 of 6 claims). Code read at origin/main; the file has no versions, so the highest-version check does not apply.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RequestForm.tsx:256 draws .mx-rqf-tiles with no condition, after the items.length list at :240; lines 262-263 are the only things tpls.length changes on the first tile, both words |
| t.02 | yes | yes | yes | :218 is code and :237 draws it beside Documents; requestPaper.ts:51 returns '' with nothing chosen, so the line shows only once a document is listed; .mx-rqf-hint in clavia.css:4615 does not hide it |
| t.03 | yes | yes | yes | :61-62 measure the anchor in the render body and :70 sets top from r.bottom, so it follows the tile on each tick; grep innerHeight, flip, bottom in the file: only :70; .mx-tpk--multi caps height at min(420px, 70vh) but never moves top |
| t.04 | yes | yes | yes | removeFile has one hit in the file, the X at :215; the form has no unmount effect and Submit removes nothing; the SDK's useUppy and its upload hook (getFileUploadMeta dist) only take off listeners on unmount, so closing leaves the file in |
| t.05 | yes | yes | yes | :267 is the Their paper tile and clicks the hidden input at :276; grep -i menu in the file: 0 hits; 'Their paper' elsewhere in clavia is only chat chips in requestDraft.ts:226 |
| t.06 | yes | yes | yes | :257 sets picker, and :323 draws TemplatePicker from it; grep -i menu in the file: 0 hits, the only popup is aria-haspopup listbox on this tile |

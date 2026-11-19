---
slice: slice.lb-928-repo-preview-edge
kind: today-check
checker: today-checker-lb-928
made_at: 2026-11-19T07:00:13Z
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Today check: the Repository's document preview shows only a thin beige edge round the page

Sample from `check.py --sample`: t.04, t.06 (2 of 10 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | DocxPreview.tsx:137 `if (!page \|\| page.offsetWidth <= 0) return`, :141 `const scale = grow ? room / page.offsetWidth : Math.min(1, room / page.offsetWidth)`, :142 zoom set whenever scale !== 1 (so up too); `grow` defaults false (:47); RepositoryDocumentPage.tsx:896 passes `grow`, RequestPage.tsx:3851 does not, and these are the only two `<DocxPreview` uses; origin/main had `Math.min(1, room / page.offsetWidth)` with zoom only when `scale < 1` (134-135) |
| t.06 | yes | yes | yes | FileViewer.tsx:368 `pixelRatio = (... window.devicePixelRatio \|\| 1) * Math.max(1, scale)`, passed to each `<Page devicePixelRatio={pixelRatio}` (:438); `scale` comes from useZoomToFit (:366), set only by `settle = setTimeout(() => setScale(next), 200)` (:225) after clearTimeout on each resize step (:224), cleared on unmount (:233); without fitWidth the hook returns at :211 so scale stays 1 (chat draws at the plain pixel ratio); origin/main FileViewer has no devicePixelRatio and caps at `Math.min(1, room / widest)` (215) |

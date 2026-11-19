---
id: bugs.lb-928-repo-preview-edge
slice: slice.lb-928-repo-preview-edge
skill_version: git:746d10f06 files:882d9a07
---

# Bugs found during slice.lb-928-repo-preview-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-preview-wide-beige-frame | S1 | on Repository details the beige (#EDEAE4) ground showed as a wide frame round the document preview (24px 28px 40px, a 12px band above a PDF, pages 24px apart) and the page was never zoomed past its own size, so the page sat small in the preview, PDF and Word alike (LB-928) | fe:components/FileViewer.tsx "function useZoomToFit(pages: string, on: boolean, redraw: unknown)" | code | book is right: screen.repository-details | n/a | n/a |

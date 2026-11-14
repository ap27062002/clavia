---
slice: slice.legal-repository-details-viewer
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-758
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: short
book_change: chg.2026-11-14.legal-repository-details-viewer
---

# Today: Legal users can read every page of the signed file on its details

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-screen-control:screen.repository-details.document | missing-screen-control | screen.repository-details.document |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.repository-details.scope.viewer | part-6-vault/feature-repository-details.md | changes | the feature row this control belongs to | t.01 |
| legal-repository-document.r.the-viewer-shows-every-page-read-only | part-6-vault/legal-repository-document/00-about.md | changes | decided | t.01, t.02 |
| screen.repository-details.document | screens/part-6-vault.md | changes | "the signed file, every page as it is... read-only" | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json (Get) | v8 | v8 | yes | `n_path` node produces the signed `fileUrl` via `utility_by_unifyapps_create_unifyapps_path_for_file` |
| fe:components/FileViewer.tsx | n/a | n/a | yes | the prebuilt, mandatory-reuse viewer (370 lines): PDF via `react-pdf`, docx via `drawDocxInPage`, xlsx/csv via SheetJS, images directly, honest download fallback otherwise |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | no viewer mounted yet |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Get answer returns one signed URL to the stored file (`fileUrl`), whatever format it is; there is no separate per-page image array — rendering every page is `FileViewer`'s job, already built, already used elsewhere (`clavia/chat/MediaViewer.tsx`). | legal-repository-document.r.the-viewer-shows-every-page-read-only | be:...6af6f0d72b51f02afcc908f1_8.json node `n_path` (`utility_by_unifyapps_create_unifyapps_path_for_file`) | yes |
| t.02 | `FileViewer` renders PDFs page-by-page through `react-pdf`/`pdf.js`, and a scanned file (stored as a PDF or image) comes through the same path — "scanned files show as the scanned images" is already covered, not a separate code path. | legal-repository-document.r.the-viewer-shows-every-page-read-only | fe:components/FileViewer.tsx (component doc comment: "IMPORT THIS. DO NOT author your own docx/xlsx/pdf/office viewer.") | yes |
| t.03 | No UI exists: `RepositoryDocumentPage.tsx` mounts no `FileViewer`, so nothing is read-only-rendered yet. | screen.repository-details.document | fe:clavia/repository/RepositoryDocumentPage.tsx (whole file) | no — the ticket's own work |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -rn "FileViewer" app/src/clavia | `chat/MediaViewer.tsx` only; no Repository usage yet |
| json | grep -n "fileUrl\|fileFormat" app/src/data/repository.ts | both already typed on `RepositoryDocument` in `RepositoryGetAnswer` (line ~286-296) |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: part
- The data and the viewer component both already exist and need no change. The only work is mounting `FileViewer` with `fileUrl`/`name`/`mimeType` from the Get answer's `document`, read-only, inside the details layout (LB-755).

## 8. Open points for decide-cases
(none)

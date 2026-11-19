---
slice: slice.repository-source-device-mark
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: bug
---

# Today: Device upload draws an upload arrow, not the design's laptop

The code was read on branch fix/lb-924-device-upload-laptop-icon, merge base origin/main da21ca16.

## 1. The ask
> Atlas LB-924: "\"Device upload\" shows an upload-arrow icon." Expected: "the laptop icon from the
> design, wherever the Device upload source is shown (list, Source filter, details page)."

The design is the one the ticket links: claude.ai artifact GfeqU2oHL3dD9dk2T2Jesz,
`project/Main.dc.html`, the `srcUp` mark: `<rect x="4" y="5" width="16" height="11" rx="1.8">`
and `<path d="M2.5 19.5h19">`, viewBox 0 0 24 24, stroke 1.7.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.status-and-source-show-their-icon.device-upload-mark | rule-differs | legal-repository-document.r.status-and-source-show-their-icon | `SourceIcon` draws an arrow up out of a tray for `device-upload` |

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/marks.tsx | `SourceIcon` (each source's mark) and `SourceCell` (mark + name) |
| fe:clavia/repository/RepositoryListScreen.tsx | the Source cell (`SourceCell`) and the Source chip's menu (`SourceIcon`) |
| fe:clavia/repository/RepositoryDocumentPage.tsx | the details page's Source field (`SourceCell`) |

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | `SourceIcon` draws the design's laptop for `device-upload` (marks.test.ts); the list cell, the Source chip's menu and the details page all draw it, as all three call `SourceIcon` | legal-repository-document.r.status-and-source-show-their-icon | yes |

## 4. Already true?
Answer: no, before this change. Already true and unchanged: SharePoint's and Google Drive's logos,
Clavia's quill, the 15px mark size and the soft text colour.

## 5. Open points
The Upload buttons and menu items elsewhere keep their upload arrow: they are actions, not the
Device upload source. The repo `prototype/` draws the same laptop now. No one-way door: look only.

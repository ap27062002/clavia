---
slice: slice.lb-928-repo-preview-edge
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-928
made_at: 2026-11-19T07:00:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f06 files:882d9a07
---

# Today: the Repository's document preview shows only a thin beige edge round the page

Read on branch fix/lb-928-preview-edge (PR #804), and on origin/main (a7b1fa7e) with `git show origin/main:<path>`.
On origin/main the Repository details page framed the signed file as the request page frames a document: a PDF sat in
FileViewer's `fv-paper` box with `.rp-doc .fv-paper { background: transparent; padding: 24px 28px 40px; }` under a 12px
band (`.rqp-scroll.is-frame { ... padding: 12px 0 0; }`), and a Word file sat in `.rqp-scroll { ... padding: 24px 28px 40px; }`;
pages were 24px apart, and both fits only ever zoomed down (`Math.min(1, room / widest)` in FileViewer,
`Math.min(1, room / page.offsetWidth)` in DocxPreview). So on a wide pane the page kept its own size and sat small in a wide
beige (#EDEAE4) frame. On this branch PDF and Word pages get an 8px edge and sit 8px apart, the 12px band above a PDF is
gone, the PDF box hides its scrollbar, and on the Repository only the page is zoomed to the pane's width, up as well as
down; a PDF page zoomed up is drawn at that much more detail. The beige colour, the preview header, the divider and its
default position (48%) are the same as on origin/main, and the Intake request page keeps its frame.

Step 0 (`skills_todo.py check --work prd-work`) exits 1. W1 counts 222 lines and W4 counts 67, all left by earlier
runs; none comes from this slice (this branch changes nothing in `prd-work/notes/`). As slice.lb-927-repo-group-icons
(#802) did, this slice went on, by the coordinator's word.

The inventory was made 2026-11-17, not today. The code reader was not run again. The only code this slice reads is
frontend files, read directly on this branch, and no automation or stored record is involved.

Bug or feature: a bug, classed `code`. The book is right: the screen row says what the page shows ("details on the left,
the signed file on the right") and the document row says the pane shows "the signed file, every page as it is". The book
holds no pixel sizes; they are look and feel, as #802 kept its icon sizes out of the book. `bugs.md` cites the origin/main
code as its source, not `request`: the wide frame was built on purpose to match the request page's frame, so nothing
slipped past the line; LB-928 is a new look ask on top of it. That is why no similar-bugs hunt runs.

## 1. The ask
> Document details → the document preview on the right. The beige background (#EDEAE4) shows as a wide frame around the page. It takes too much of the preview and makes the page smaller.

> Expected: a thin beige edge only, so the page fills the preview. Same for PDF and Word documents. Nothing else changes: the beige colour, the preview header, the divider and its default position stay as they are.

(Atlas LB-928, "Less beige around the document in the preview (Repository details)".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.repository-details.preview-edge | rule-differs | screen.repository-details | On origin/main the Repository's preview framed the page with the request page's frame (.rp-doc .fv-paper { padding: 24px 28px 40px }, .rqp-scroll { padding: 24px 28px 40px }, a 12px band above a PDF from .rqp-scroll.is-frame), pages 24px apart, and the fit only ever zoomed down (Math.min(1, room / widest)), so on a wide pane the page sat small in a wide beige frame. Now an 8px edge and gap, and the page is zoomed up too |

Seeds given to find_touched.py: screen.repository-details (the gap row's book id), screen.repository-details.document (the document pane's body, which the frame sits round).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.repository-details | screens/part-6-vault.md | changes | seed | t.08, t.09, t.10 |
| screen.repository-details.document | screens/part-6-vault.md | changes | seed | t.01, t.02, t.03, t.04, t.05, t.06, t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: draws the preview pane, picks DocxPreview (with grow) for Word and FileViewer (with fitWidth) for a PDF |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the Repository-only 8px edge, page gap and hidden scrollbar |
| fe:clavia/shared/DocxPreview.tsx | n/a | n/a | yes | added by reader: draws a Word file and fits its page to the pane; grows it only with `grow` |
| fe:components/FileViewer.tsx | n/a | n/a | yes | added by reader: draws a PDF in the `fv-paper` box and, with fitWidth, zooms it to the pane and draws it sharp |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the request page's frame (.rqp-scroll, .rqp-scroll.is-frame) and the pane's beige ground, which stay |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the request page's DocxPreview, drawn with no grow |
| fe:clavia/chat/MediaViewer.tsx | n/a | n/a | yes | added by reader: the chat's FileViewer, drawn with no fitWidth |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A PDF on the Repository details page sits in the `fv-paper` box with an 8px edge on every side, and the 12px band the request page puts above a framed file is taken off. | screen.repository-details.document | fe:clavia/repository/repository.css ".rp-doc .fv-paper { background: transparent; padding: 8px;" · fe:clavia/repository/repository.css ".rp-doc .rqp-right > .rqp-scroll.is-frame { padding: 0; }" | yes |
| t.02 | A PDF's pages sit 8px apart. | screen.repository-details.document | fe:clavia/repository/repository.css ".rp-doc .fv-paper .react-pdf__Document { gap: 8px; }" | yes |
| t.03 | A Word file's pages get an 8px edge above and below and sit 8px apart; at the sides DocxPreview itself leaves 8px, fitting the page to the pane's width less 16px. | screen.repository-details.document | fe:clavia/repository/repository.css ".rp-doc .rqp-right > .rqp-scroll:not(.is-frame) { padding: 8px 0; }" · fe:clavia/repository/repository.css ".rp-doc .rqp-docx .docx-wrapper > section.docx { margin-bottom: 8px; }" · fe:clavia/shared/DocxPreview.tsx "const room = outer.clientWidth - 16" | yes |
| t.04 | On the Repository a Word page is zoomed to the pane's width, up when the pane is wider as well as down; the request page's DocxPreview, with no `grow`, never zooms past 1. A page with no width yet is left as it is. | screen.repository-details.document | fe:clavia/shared/DocxPreview.tsx "const scale = grow ? room / page.offsetWidth : Math.min(1, room / page.offsetWidth)" · fe:clavia/repository/RepositoryDocumentPage.tsx "url={d.fileUrl} highlightText={highlightText} grow />" · fe:clavia/shared/DocxPreview.tsx "if (!page \|\| page.offsetWidth <= 0) return" | yes |
| t.05 | With fitWidth, FileViewer zooms a PDF's pages so the widest fills the box less its padding, up or down; a box squeezed to nothing is left as it is. Without fitWidth (the chat) nothing is fitted. | screen.repository-details.document | fe:components/FileViewer.tsx "const next = room / widest" · fe:components/FileViewer.tsx "if (!on \|\| !box \|\| !host) return" · fe:components/FileViewer.tsx "function PdfView({ url, name, highlightText, fitWidth = false }" | yes |
| t.06 | A PDF page zoomed up is drawn at the screen's pixel ratio times the zoom, so it stays sharp; the zoom used for drawing is taken 200ms after the pane stops changing size. | screen.repository-details.document | fe:components/FileViewer.tsx "const pixelRatio = (typeof window === 'undefined' ? 1" · fe:components/FileViewer.tsx "window.devicePixelRatio \|\| 1) * Math.max(1, scale)" · fe:components/FileViewer.tsx "settle = setTimeout(() => setScale(next), 200)" | yes |
| t.07 | The PDF box on the Repository shows no scrollbar, so a page zoomed to fill is not cut at its right edge by a scrollbar taking width back. | screen.repository-details.document | fe:clavia/repository/repository.css "scrollbar-width: none; }" · fe:clavia/repository/repository.css ".rp-doc .fv-paper::-webkit-scrollbar { display: none; }" | yes |
| t.08 | The document pane's ground is still the beige #EDEAE4; this branch does not touch it. | screen.repository-details | fe:clavia/clavia.css ".rqp-right { min-height: 0; display: flex; flex-direction: column; background: #EDEAE4; }" | yes |
| t.09 | The preview header (the switcher, Download and Close) and the divider's default position (48%) are unchanged on this branch. | screen.repository-details | fe:clavia/repository/RepositoryDocumentPage.tsx "<header className=\"rqp-bar\">" · fe:clavia/repository/RepositoryDocumentPage.tsx "const DEFAULT_SPLIT = 48" | yes |
| t.10 | Every new edge rule is scoped to `.rp-doc`, which only the Repository details page draws; the request page keeps its 24px 28px 40px frame and its 12px band. | screen.repository-details | fe:clavia/repository/RepositoryDocumentPage.tsx "className=\"rqp rp-doc\"" · fe:clavia/clavia.css ".rqp-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 24px 28px 40px; }" · fe:clavia/intake/RequestPage.tsx "<DocxPreview url={docxUrl} onState=" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the preview stores nothing | 0 |
| used-by | grep `<DocxPreview`: RepositoryDocumentPage (with grow) and RequestPage (without). grep `<FileViewer`: RepositoryDocumentPage (with fitWidth) and chat MediaViewer (without). grep `fitWidth` outside FileViewer: only RepositoryDocumentPage | 0 |
| history | a look change writes no history row | 0 |
| timer | the 200ms settle timer in useZoomToFit only sets the drawn scale and is cleared on unmount | 0 |
| shared-code | DocxPreview and FileViewer are shared with the request page and the chat; the new zoom-up runs only behind `grow` and `fitWidth`, and the new edges only under `.rp-doc` | 2 |
| copy | grep `rp-doc` and `fv-paper` in prototype/src: the prototype draws its own `.rp-paper` preview (prototype/src/repository.css), outside the code roots, left as is | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the shared DocxPreview | the Intake request page's Word preview | none, code only | nothing breaks: the request page passes no `grow`, so its page still never zooms past its real size | screen.repository-details.document | fe:clavia/shared/DocxPreview.tsx "const scale = grow ? room / page.offsetWidth : Math.min(1, room / page.offsetWidth)" |
| h.02 | shared-code | the shared FileViewer | the chat's media viewer | none, code only | nothing breaks: the chat passes no fitWidth, so useZoomToFit returns at once and the PDF keeps its `bg-muted` box | screen.repository-details.document | fe:components/FileViewer.tsx "if (!on \|\| !box \|\| !host) return" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the frame was 24px 28px 40px with a 12px band above a PDF, pages 24px apart, and the zoom was capped at 1; t.01 to t.07 hold only on this branch. t.08, t.09 and t.10 hold on both.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

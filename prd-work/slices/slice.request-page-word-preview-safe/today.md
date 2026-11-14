---
slice: slice.request-page-word-preview-safe
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-docx-preview-safe
made_at: 2026-11-13T23:30:00Z
status: draft
slice_kind: bug
---

# Today: a Word preview runs the file's links and restyles the app

The code was read on origin/main (bf532598); the quotes are on the fix branch `fix/docx-preview-link-xss`, where every
place that draws an uploaded .docx into the app's page goes through one seam, `fe:clavia/shared/docxView/drawInPage.ts`.

## 1. The ask
> On origin/main, the Word preview component (DocxPreview.tsx) is vulnerable when rendering an uploaded .docx:
> hyperlinks with javascript:/data: URLs stay live; clicking one ran alert() in the APP's origin (XSS); CSS from the
> docx (crafted style ids/values) restyled the whole app page (CSS injection); 120 MB markup part and 150 MB media
> part both drew (no size limits, tab DoS).

(Security review by an independent tester in headless Chromium, 2026-11-13.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.doc-row.preview-runs-file-links | rule-differs | screen.request-page.doc-row | the preview drew the file's links, styles and altChunk html into the app's page unchecked, and drew a file of any size |

Seeds: screen.request-page.doc-row and screen.request-page.version-menu-item (both show a version in the pane, which is
the preview).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.doc-row | screens/part-4-requests.md | changes | seed; shows a document in the pane, the preview; target text kept, the code must follow it | t.01, t.02, t.03, t.04 |
| screen.request-page.version-menu-item | screens/part-4-requests.md | changes | seed; shows a version in the pane, the same preview; text kept | t.01, t.02, t.03, t.04 |
| screen.request-page.live-doc | screens/part-4-requests.md | reads | the live doc reads the Word file's own look by drawing the file off screen (docxRuns.ts), the same drawing | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/DocxPreview.tsx | n/a | n/a | yes | the request page's preview of a version's .docx |
| fe:clavia/intake/docxRuns.ts | n/a | n/a | yes | the live doc's look, read from the file drawn off screen in the page |
| fe:components/FileViewer.tsx | n/a | n/a | yes | a brother: a .docx attachment in chat (MediaViewer) drawn the same way |
| fe:clavia/shared/docxView/drawInPage.ts | n/a | n/a | yes | the one seam on the fix branch (new) |
| fe:clavia/shared/docxView/load.ts | n/a | n/a | yes | the size limits, the same file as the view-only viewer's (PR #478) |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `escapeClassName` replaces only spaces, dots and `&`; `styleToString` writes values unescaped; `renderAltChunk` makes an iframe with `srcdoc` = the file's html; `renderHyperlink` sets `href` to the relationship's target as it is |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A link from the file keeps its href only when it is http(s) or an in-document #anchor; http(s) opens a new tab with no opener; javascript:, data:, vbscript: and every other address lose the href, the words stay. | screen.request-page.doc-row | fe:clavia/shared/docxView/drawInPage.ts "neutralizeDocxLinks(root as HTMLElement)" | yes |
| t.02 | Every <style> from the file is re-parsed by the browser and written back rule by rule, each selector under `:where([data-docx-scope=…])`, so no rule reaches the app; @import, @property, @keyframes and the like are dropped, and any url() that is not data: goes. | screen.request-page.doc-row | fe:clavia/shared/docxView/drawInPage.ts "export function scopeSelectors(" | yes |
| t.06 | The drawing sits in its own wrapper, the host's only child; the file's `:root` is that wrapper, never the host, and a sibling of it is no element. The host contains the drawing's paint and stacking (`contain: paint`, `isolation: isolate`), and a fixed or sticky position or a size by the viewport (vw, vh…) is dropped, so a file cannot lay its own screen over the app (review of #592, 2026-11-14). A font embedded in the file is renamed for the drawing, so it replaces no font of the app. | screen.request-page.doc-row | fe:clavia/shared/docxView/drawInPage.ts "host.style.contain = 'paint'" | yes |
| t.03 | An altChunk's html is cleaned while inert and drawn in a frame with `sandbox=""` and a CSP that loads nothing from outside. | screen.request-page.doc-row | fe:clavia/shared/docxView/drawInPage.ts "export function cleanChunkHtml(" | yes |
| t.04 | A file over 50 MB, with more than 50 MB of markup, or more than 100 MB once really inflated, is not drawn; the preview fails and the page falls back as it does for any file it cannot draw. | screen.request-page.doc-row | fe:clavia/shared/docxView/drawInPage.ts "export async function weighDocx(" | yes |
| t.05 | The live doc's look is read from the same safe drawing, weighed first. | screen.request-page.live-doc | fe:clavia/intake/docxRuns.ts "await drawDocxInPage(bytes, host, {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the preview stores nothing | 0 |
| used-by | grep for `renderAsync` and `docx-preview` in app/src | 3 |
| history | the preview writes no history row | 0 |
| timer | none | 0 |
| shared-code | grep for `innerHTML` near a file's own content in app/src | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the live doc | docxRuns.ts drawing the file off screen in the page | n/a | its styles were live in the page while it read the look, so a crafted file restyled the app for that moment and could load from outside | screen.request-page.live-doc | fe:clavia/intake/docxRuns.ts "await drawDocxInPage(bytes, host, {" |
| h.02 | used-by | a .docx attachment in chat | FileViewer's DocxView | n/a | the same live links and styles, in the chat's file viewer | screen.request-page.doc-row | fe:components/FileViewer.tsx "drawDocxInPage(data as ArrayBuffer, host, {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the preview ran a file's javascript: link in the app's origin, let its styles restyle the app, ran an
  altChunk's script and drew a file of any size (the gap row). The book is right: the pane shows the document
  (screen.request-page.doc-row). The fix branch makes it true (t.01 to t.05). A code bug: no book row changes text.
- Why the book did not catch it: nothing was missed by the book. A preview "shows" a file; running its links is no
  behaviour the book gave it. The check that should have caught it is the code review of LB-140, which drew the file
  into the page with the library's defaults.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

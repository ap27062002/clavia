---
slice: slice.request-page-preview-opens-styled
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-preview-opens-styled
made_at: 2026-11-14T10:30:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: opening a version sometimes shows its plain words, then the styled Word page

Read on origin/main (a7cdc1d6). The document pane (view only, DOCUMENT_EDITING off) draws a version's Word file
with VersionDocxView and DocxView.

## 1. The ask
> when opening the file in preview sometimes the text is shown first and then the styles gets applied

(A reader, reported by Vinay Khatri, 14 Nov 2026.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.version-docx.plain-words-before-the-page | rule-differs | screen.request-page.version-docx | plain stored text first, then the Word page; the frame shown before its fonts and its scale |

Seeds given to find_touched.py: screen.request-page.version-docx.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.version-docx | screens/part-4-requests.md | changes | says what shows while a Word file is on its way | t.01, t.02, t.03, t.04 |
| screen.request-page.version-docx-behind | screens/part-4-requests.md | reads | the Updating line now shows over a file on show only | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/versionDocx.ts | n/a | n/a | yes | picks the file, follows the live doc, makes the up-to-date file (LB-506), `paneBody` |
| fe:clavia/intake/VersionDocxView.tsx | n/a | n/a | yes | the pane: the lines, the Word view, or the stored text |
| fe:clavia/shared/docxView/DocxView.tsx | n/a | n/a | yes | fetches, draws, and shows the sandboxed frame |
| fe:clavia/shared/docxView/useFitToWidth.ts | n/a | n/a | yes | scales the frame to the pane, measured in an effect after the frame is drawn |
| fe:clavia/shared/docxView/frameFonts.ts | n/a | n/a | yes | the stand-in fonts as data-URI `@font-face` rules in the frame |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | With no ready Word file and the revision read, the pane showed the stored text (`paneBody` 'text'), also while the Word file was being made on its own. | screen.request-page.version-docx | fe:clavia/intake/versionDocx.ts "return view.checking ? 'checking' : 'text'" (origin/main) | yes, the row said so |
| t.02 | The first make waited FOLLOW_SETTLE_MS (4 s) even with nothing on show. | screen.request-page.version-docx | fe:clavia/intake/versionDocx.ts "settleMs: () => (settle.current ? FOLLOW_SETTLE_WORD_MS : FOLLOW_SETTLE_MS)" (origin/main) | n/a |
| t.03 | DocxView showed the frame the moment the drawing was ready: before the frame's own load (its stand-in fonts) and before useFitToWidth had measured the pane. | screen.request-page.version-docx | fe:clavia/shared/docxView/DocxView.tsx "style={frameStyle}" (origin/main) | no: the row says drawn as Word draws it |
| t.04 | A failed make, or a file that cannot be drawn, shows the stored text with the reason (LB-580). Kept. | screen.request-page.version-docx | fe:clavia/intake/VersionDocxView.tsx "{failedUrl === view.url && fallback}" | yes |
| t.05 | "Updating to the latest edits…" showed above the plain text too, while nothing was on show. | screen.request-page.version-docx-behind | fe:clavia/intake/VersionDocxView.tsx "<span>{view.updating ? UPDATING_LINE : ''}</span>" (origin/main) | n/a |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored | 0 |
| used-by | grep VersionDocxView, DocxView in app/src: RequestPage.tsx and the request-document panel beside a chat use VersionDocxView; DocxView only there | 2 |
| history | none | 0 |
| timer | WORD_WAIT_MS (new, 15 s); the follower's settle | 1 |
| shared-code | DocxView is shared; its onState now says 'drawn' only once the page shows | 1 |
| copy | "Opening the document…" (existing), "Showing the words while the Word file is made…" (new) | 2 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.request-page.version-docx | a version with no Word file yet shows its stored text | the same, which after LB-506 is a plain-then-styled flash | book error: the row said nothing about a file on its way |

## 7. Already true?
Answer: no
- Real browser on origin/main (proof/result-main.json): a version whose Word file is made shows plain text for 6.6 s (391 animation frames), then the page; at 6x CPU the page also shows unscaled and with its fonts still loading.

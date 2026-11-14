---
slice: slice.legal-document-word-view-fidelity
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-fidelity
made_at: 2026-11-14T10:30:00Z
status: draft
slice_kind: feature
---

# Today: the Word view loses moved words, repeats one page number, and draws empty pages

The code was read on origin/main (6c7d6811, PR #478 and #592 merged); the quotes are on the branch
`phase1/preview-fidelity`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any
> the tracked changes if any in the uploaded doc should be as tracked change in the doc

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) The PM answered "yes" on Atlas LB-506
(q.legal-document-word-view-close-to-word): fix moved text, page numbers and empty pages for Monday.

A tester rendered redlined public contracts (YC SAFE, Bonterms DPA schedules, UK Model Services Contract) on main:

| gap | what main does |
|---|---|
| moves | `w:moveFrom` / `w:moveTo` are skipped by docx-preview: the words vanish where they left (an empty bullet stays) and show unmarked, or not at all, where they went |
| page numbers | a header or footer's PAGE field shows the number Word last saved, on every page ("-2-", "Page 1") |
| formatting | `w:rPrChange` / `w:pPrChange` are applied with no mark; a row inserted or deleted whole (`w:trPr` `w:ins`/`w:del`) is unmarked |
| empty pages | a manual page break followed by Word's saved page mark draws an empty page (Bonterms schedules 9 pages for Word's 6, UK contract 7 empty pages) |
| others | header and footer changes have no author on hover; footnote numbers restart on each page; a tab docx-preview drops raises "may not match" |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | the view these rules sharpen | t.01 to t.06 |
| legal-document.edit-in-place.r.the-word-view-draws-moved-words | part-4-requests/legal-document/edit-in-place.md | adds | moves | t.01 |
| legal-document.edit-in-place.r.the-word-view-numbers-each-page | part-4-requests/legal-document/edit-in-place.md | adds | page numbers | t.03 |
| legal-document.edit-in-place.r.the-word-view-draws-no-empty-page | part-4-requests/legal-document/edit-in-place.md | adds | empty pages | t.04 |
| screen.request-page.version-docx | screens/part-4-requests.md | changes | what the pane shows | t.01 to t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/render.ts | n/a | n/a | yes | parses with docx-preview, repairs, draws into a staging tree, serializes into the frame |
| fe:clavia/shared/docxView/changeAuthors.ts | n/a | n/a | yes | lays each body change's author on its drawn ins/del |
| fe:clavia/shared/docxText.ts | n/a | n/a | yes | the drawn-text check behind "This preview may not match the file exactly" |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `parseParagraph` has no case for moveFrom, moveTo or fldSimple; `renderRun` returns null for a field's own runs, so a field shows its saved result; `splitBySection` breaks at a page break, a saved page mark and pageBreakBefore alike; `renderFootnoteReference` counts per page |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A move is rewritten before drawing into the deletion and insertion it stands for, tagged, and says "Moved from here by …" / "Moved here by …" on hover. | legal-document.edit-in-place.r.the-word-view-draws-moved-words | fe:clavia/shared/docxView/wordMarkup.ts "export function convertMoves(xml: string): string {" | yes |
| t.02 | A run or paragraph with a tracked formatting change, and a row inserted or deleted whole, is marked and says who and when on hover (an agent fix, f.2026-11-14-word-view-agent-fixes-beyond-the-pm-answer). | screen.request-page.version-docx | fe:clavia/shared/docxView/drawnMarks.ts "export function finishDrawnMarks(" | yes |
| t.03 | Each page's header and footer PAGE, NUMPAGES and SECTIONPAGES fields get that page's numbers, restarting where a section says, in the field's or section's format. | legal-document.edit-in-place.r.the-word-view-numbers-each-page | fe:clavia/shared/docxView/pageNumbers.ts "export function pageNumbers(" | yes |
| t.04 | A saved page mark that repeats a page break with nothing between, and a page break just before a paragraph that starts a page, are dropped before drawing. | legal-document.edit-in-place.r.the-word-view-draws-no-empty-page | fe:clavia/shared/docxView/wordMarkup.ts "export function dropDoubledPageBreaks(" | yes |
| t.05 | A header or footer's tracked change says its author on hover; footnote numbers run on across pages (agent fixes, the same finding). | screen.request-page.version-docx | fe:clavia/shared/docxView/drawnMarks.ts "function markHeaderFooterAuthors(" | yes |
| t.06 | Text that differs from the file only in tabs raises no "may not match" line. | screen.request-page.version-docx | fe:clavia/shared/docxText.ts "if (expected.replace(TABS, '') === drawn.replace(TABS, '')) return { same: true }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the view stores nothing; the rewritten file lives in memory only | 0 |
| used-by | grep for `renderDocxToHtml` in app/src | 1 |
| history | the view writes no history row | 0 |
| timer | none | 0 |
| shared-code | drawInPage.ts (the in-page preview, PR #592) draws with docx-preview's own pass and is not changed | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main moved words were lost, every page showed one page number and some files drew empty pages. The book
  said "drawn as Word draws it" and nothing more, so it missed this: a book error. The step that should have caught it
  is write-proofs: legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file was decided with no proof row,
  and PR #478's text check cannot see a lost move. Written down as f.2026-11-14-the-word-view-missed-moves-and-page-numbers.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

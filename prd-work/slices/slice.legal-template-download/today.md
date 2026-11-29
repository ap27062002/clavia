---
slice: slice.legal-template-download
kind: today
from: gaps
book: prd
as_built: same as book
inventory: n/a: written after the build; no inventory.json was made for this slice
reader: slice-writer-word (Opus 5.5 agent, did not build the code)
made_at: 2026-11-30T01:15:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
---

# Today: Download a template as a .docx

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend yet: the .docx is made in the browser from the in-memory store (`api/word.ts`, `page/word/docxFile.ts`); there is no server read of the published version and no server refusal, only the same `allow()` check run in the browser.

## 1. The ask
> Download a template as a .docx (legal-template.download), from its row ⋯ and from Open in Word's fallback.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.download | missing-action | legal-template.download | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). The only download is the header Open in Word button, which builds a . … |

The gap rows were found before the build (they describe the code as it was then). Section 4 says what the code does now.

Seeds given to find_touched.py: n/a: not run; the rows below were read from the action pages by hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.download | part-3-templates/legal-template/download.md | reads | the action this slice builds | t.01, t.02, t.03, t.04 |
| legal-template.download.r.who-may | part-3-templates/legal-template/download.md | reads | everyone who can see it | t.01 |
| legal-template.download.r.who-gets-which-version | part-3-templates/legal-template/download.md | reads | draft or published by role | t.02, t.03 |
| legal-template.download.r.a-docx-with-placeholders-in-the-style | part-3-templates/legal-template/download.md | reads | the file and its message | t.04, t.05, t.06 |
| legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | part-3-templates/legal-template/delete.md | reads | deleted-link case | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| app/src/clavia/templates/api/word.ts | n/a | n/a | yes | openInWord, reclaimIntoTheDraft, downloadTemplate, wordingToDownload |
| app/src/clavia/templates/who.ts | n/a | n/a | yes | who may: can('open-in-editor'), can('download'), isReadOnly, isWordMode |
| app/src/clavia/templates/page/word/WordButton.tsx | n/a | n/a | yes | header button: Open in Word or Download |
| app/src/clavia/templates/page/word/wordLines.ts | n/a | n/a | yes | which header button; who has it open line |
| app/src/clavia/templates/page/word/WordModeBanner.tsx | n/a | n/a | yes | Word mode band, SharePoint missing band |
| app/src/clavia/templates/page/word/WordSessionSim.tsx | n/a | n/a | yes | simulated Word session (not a product screen) |
| app/src/clavia/templates/page/word/downloadEntry.ts | n/a | n/a | yes | Download + "Downloading <name>.docx" message |
| app/src/clavia/templates/page/word/types-word.ts | n/a | n/a | yes | FromWord shape the connector would give |
| app/src/clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | row ⋯ Download |
| app/src/clavia/templates/api/word.test.ts | n/a | n/a | yes | unit tests named after proof ids |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Download is allowed to everyone who may see the template; who.ts returns true once maySee holds. | legal-template.download.r.who-may | fe:clavia/templates/who.ts "case 'download':" | yes |
| t.02 | The owner, a Legal Admin or an Editor gets the draft. | legal-template.download.r.who-gets-which-version | fe:clavia/templates/api/word.ts "return { which: 'draft' as const, name: t.name, blocks: t.blocks, fields: t.fields" | yes |
| t.03 | Everyone else gets the last published version, its name, wording, fields and style. | legal-template.download.r.who-gets-which-version | fe:clavia/templates/api/word.ts "return { which: 'published' as const, version: v.number, name: v.details.name" | yes |
| t.04 | The file is a .docx built in the browser, placeholders drawn in the template's style. | legal-template.download.r.a-docx-with-placeholders-in-the-style | fe:clavia/templates/api/word.ts "export function buildWordFile(name: string, blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string> = {}): Promise<Blob> {" | yes |
| t.05 | The file is named "<name>.docx", the whole name kept. | legal-template.download.r.a-docx-with-placeholders-in-the-style | fe:clavia/templates/api/word.ts "export const fileNameFor = (name: string, ext = 'docx') =>" | yes |
| t.06 | The row ⋯ Download saves the file but shows no "Downloading <name>.docx" message; only the header Download and the fallback say it (downloadEntry.ts). | legal-template.download.r.a-docx-with-placeholders-in-the-style | fe:clavia/templates/list/TemplatesListScreen.tsx ".then(({ blob, fileName }) => saveFile(blob, fileName))" | no |
| t.07 | A deleted template's Download says "This template has been deleted." | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | fe:clavia/templates/api/word.ts "return e.code === 'not-found' && e.rule === 'legal-template.r.a-deleted-templates-link-says-so' ? 'This template has been deleted.' : e.message" | yes |
| t.08 | Nothing is stored and no Activity line is written: downloadTemplate calls no logActivity. | legal-template.download.r.a-docx-with-placeholders-in-the-style | fe:clavia/templates/api/word.ts "export async function downloadTemplate(id: string): Promise<{ fileName: string; blob: Blob }> {" | yes |

`bunx vitest run src/clavia/templates/api/word.test.ts` was run by this agent on 2026-11-30: 1 file, 24 tests passed. These are unit tests on the in-memory api, not the book's proof rows run on QA; every proof row below is still `not run`.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep editorFile / templateLibraryFolder in data/ and templates/ | 1 |
| used-by | grep openInWord, reclaimIntoTheDraft, downloadTemplate across app/src/clavia | 0 |
| history | grep logActivity in api/word.ts | 0 |
| timer | grep setTimeout / idle in api/word.ts and page/word | 0 |
| shared-code | downloadEntry.ts shared by the header, the fallback and (meant for) the row | 0 |
| copy | n/a: nothing is copied | 0 |

### Found
None: nothing is stored in a JSON field that points across things for this slice; the in-memory store holds plain fields.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.06 | legal-template.download.r.a-docx-with-placeholders-in-the-style | the download says "Downloading <name>.docx" | the row ⋯ Download (area A's list) saves the file silently; downloadMenuItem in downloadEntry.ts, which says it, is not used by the list | missing-in-book |

## 7. Already true?
Answer: part
- t.01 to t.05, t.07, t.08 are true in the front end on the in-memory store.
- No server builds the file or checks who may (no backend).
- t.06: the row Download misses its message (code error, area A file).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Which automation serves the published version and the file to a person who sees only the published version (a server read, so the draft never reaches their browser)? | yes | t.03 |

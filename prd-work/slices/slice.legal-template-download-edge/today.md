---
slice: slice.legal-template-download-edge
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

# Today: Download: the header Download in Clavia mode, accepted text only, a never-published template

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend yet: the .docx is made in the browser from the in-memory store (`api/word.ts`, `page/word/docxFile.ts`); there is no server read of the published version and no server refusal, only the same `allow()` check run in the browser.

## 1. The ask
> The edge rows of legal-template.download (level edge in gaps.json).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.download.r.the-header-download-in-clavia-mode | missing-action | legal-template.download.r.the-header-download-in-clavia-mode | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). The only download is the header Open in Word button, which builds a . … |
| missing-action:legal-template.download.r.what-a-download-holds | missing-action | legal-template.download.r.what-a-download-holds | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). The only download is the header Open in Word button, which builds a . … |
| missing-action:legal-template.download.r.when-there-is-no-version-for-them | missing-action | legal-template.download.r.when-there-is-no-version-for-them | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). The only download is the header Open in Word button, which builds a . … |

The gap rows were found before the build (they describe the code as it was then). Section 4 says what the code does now.

Seeds given to find_touched.py: n/a: not run; the rows below were read from the action pages by hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.download.r.the-header-download-in-clavia-mode | part-3-templates/legal-template/download.md | reads | header button in Clavia mode | t.01, t.02 |
| legal-template.download.r.what-a-download-holds | part-3-templates/legal-template/download.md | reads | accepted text only | t.03 |
| legal-template.download.r.when-there-is-no-version-for-them | part-3-templates/legal-template/download.md | reads | never published | t.04 |
| legal-template.c.wording-is-edited-in-word | part-3-templates/legal-template/00-about.md | reads | Word mode counts as Clavia while SharePoint is missing | t.05 |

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
| t.01 | Out of live Word mode the header shows Download to whoever may download. | legal-template.download.r.the-header-download-in-clavia-mode | fe:clavia/templates/page/word/wordLines.ts "return can('download') ? 'download' : null" | yes |
| t.02 | The header button reads Download in Clavia mode and Open in Word in Word mode. | legal-template.download.r.the-header-download-in-clavia-mode | fe:clavia/templates/page/word/WordButton.tsx "{kind === 'open' ? 'Open in Word' : 'Download'}" | yes |
| t.03 | The file is built from the blocks only: waiting suggestions and comment threads live in other store lists and are never read into it. | legal-template.download.r.what-a-download-holds | fe:clavia/templates/api/word.ts "export function buildWordFile(name: string, blocks: TemplateBlock[], fields: TemplateField[], style: PlaceholderStyle, vals: Record<string, string> = {}): Promise<Blob> {" | yes |
| t.04 | A template with no published version is downloaded as its draft, whoever asks. | legal-template.download.r.when-there-is-no-version-for-them | fe:clavia/templates/api/word.ts "return { which: 'draft' as const, name: t.name, blocks: t.blocks, fields: t.fields" | yes |
| t.05 | Word mode with SharePoint missing shows a band and the header offers Download. | legal-template.c.wording-is-edited-in-word | fe:clavia/templates/page/word/WordModeBanner.tsx "Word is not connected, so Download stands in for Open in Word until it is back." | yes |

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
None: every claim in section 4 agrees with the book, or is a part with no backend yet (said in the open points).

## 7. Already true?
Answer: part
- t.01 to t.05 are true in the front end.
- No server picks the version (see slice.legal-template-download o.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | none beyond slice.legal-template-download o.01 | no | t.04 |

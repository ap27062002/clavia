---
slice: slice.legal-template-open-in-editor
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

# Today: Open a template in Word

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend yet: there is no SharePoint behind Templates and no automation writes legal_template. `api/word.ts` keeps the library folder, the Word file and the session on the in-memory store, and a simulated Word dialog (`page/word/WordSessionSim.tsx`) stands in for the editor connector and the idle timer.

## 1. The ask
> Open a template in Word (legal-template.open-in-editor).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.open-in-editor | missing-action | legal-template.open-in-editor | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word only downloads a .doc built in the browser, shown to eve … |

The gap rows were found before the build (they describe the code as it was then). Section 4 says what the code does now.

Seeds given to find_touched.py: n/a: not run; the rows below were read from the action pages by hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.open-in-editor.r.who-may-and-in-which-mode | part-3-templates/legal-template/open-in-editor.md | reads | owner, Legal Admins, Editors | t.01 |
| legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode | part-3-templates/legal-template/open-in-editor.md | reads | Word mode only | t.01, t.02 |
| legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection | part-3-templates/legal-template/open-in-editor.md | reads | the one connection | t.06 |
| legal-template.open-in-editor.r.the-library-folder-is-made-once | part-3-templates/legal-template/open-in-editor.md | reads | folder once | t.03 |
| legal-template.open-in-editor.r.a-templates-file-is-made-once | part-3-templates/legal-template/open-in-editor.md | reads | file once, joined | t.04 |
| legal-template.open-in-editor.r.the-page-follows-word | part-3-templates/legal-template/open-in-editor.md | reads | live follow | t.08 |
| legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download | part-3-templates/legal-template/open-in-editor.md | reads | fallback | t.07 |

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
| t.01 | Open in Word is allowed to whoever may change the template, only in Word mode, never read only. | legal-template.open-in-editor.r.who-may-and-in-which-mode | fe:clavia/templates/who.ts "case 'open-in-editor':" | yes |
| t.02 | In live Word mode the header shows Open in Word only to who may open it. | legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode | fe:clavia/templates/page/word/wordLines.ts "if (live) return can('open-in-editor') ? 'open' : null" | yes |
| t.03 | The library folder is made on the first open and reused after. | legal-template.open-in-editor.r.the-library-folder-is-made-once | fe:clavia/templates/api/word.ts "if (!settings().templateLibraryFolder) {" | yes |
| t.04 | The template's file is made once and each person joins its openedBy list. | legal-template.open-in-editor.r.a-templates-file-is-made-once | fe:clavia/templates/api/word.ts "x.editorFile ??= { provider: 'sharepoint', fileId: `sp-file-${x.id}`, openedBy: [], live: true }" | yes |
| t.05 | "opened in Word" is written once per person per session. | legal-template.open-in-editor | fe:clavia/templates/api/word.ts "if (!already) logActivity(id, 'opened-in-word')" | yes |
| t.06 | unproven: no SharePoint call is made; the Word for the web address is a placeholder that opens nothing. | legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection | fe:clavia/templates/api/word.ts "return { kind: 'word', url: `https://sharepoint.example/word/${encodeURIComponent(file.fileId)}`" | no |
| t.07 | In Word mode with SharePoint missing, the open falls back to downloadTemplate. | legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download | fe:clavia/templates/api/word.ts "if (settings().templateEditMode === 'word' && !settings().sharePointConnected) {" | yes |
| t.08 | A change while the session is open lands in the draft and the session stays (keepOpen), sent by the simulated Word dialog's Sync. | legal-template.open-in-editor.r.the-page-follows-word | fe:clavia/templates/page/word/WordSessionSim.tsx "const r = await reclaimIntoTheDraft(t.id, { paras: textToParas(text) }, { keepOpen })" | yes |
| t.09 | The press shows a toast that the template is open in Word; no new tab opens. | legal-template.open-in-editor | fe:clavia/templates/page/word/WordButton.tsx "toast(`“${name}” is open in Word`" | no |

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
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-template | settings | settings.templateLibraryFolder | a folder made but the file not made leaves a folder with no file (in memory only today) | legal-template.open-in-editor.r.the-library-folder-is-made-once | fe:clavia/templates/api/word.ts "if (!settings().templateLibraryFolder) {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.06 | legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection | the file is made through the company's one SharePoint connection and opens in Word in a new tab | no SharePoint call; a made-up folder id and a placeholder address | missing-in-book |
| d.02 | t.09 | legal-template.open-in-editor | it opens in Word in a new tab | a toast only; no tab opens | missing-in-book |

## 7. Already true?
Answer: part
- t.01 to t.05, t.07, t.08 hold on the in-memory store.
- t.06, t.09: no real Word session: owed with the backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The automation that makes the folder and the file through the one SharePoint connection (shared with Intake?) | yes | t.06 |
| o.02 | q.legal-template-open-in-editor-folder-made-then-file-fails: the folder is made and the file then fails | yes | t.03, t.04 |

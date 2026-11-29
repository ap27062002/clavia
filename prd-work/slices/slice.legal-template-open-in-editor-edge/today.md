---
slice: slice.legal-template-open-in-editor-edge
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

# Today: Open in Word: hidden from a Commenter, not on a read-only template, no Activity on the fallback, the tracked changes in the file

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend yet: there is no SharePoint behind Templates and no automation writes legal_template. `api/word.ts` keeps the library folder, the Word file and the session on the in-memory store, and a simulated Word dialog (`page/word/WordSessionSim.tsx`) stands in for the editor connector and the idle timer.

## 1. The ask
> The edge rows of legal-template.open-in-editor (level edge in gaps.json).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word | missing-action | legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word only downloads a .doc built in the browser, shown to eve … |
| missing-action:legal-template.open-in-editor.r.not-for-a-read-only-template | missing-action | legal-template.open-in-editor.r.not-for-a-read-only-template | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word only downloads a .doc built in the browser, shown to eve … |
| missing-action:legal-template.open-in-editor.r.the-fallback-writes-no-activity-line | missing-action | legal-template.open-in-editor.r.the-fallback-writes-no-activity-line | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word only downloads a .doc built in the browser, shown to eve … |
| missing-action:legal-template.open-in-editor.r.whose-marks-the-word-file-holds | missing-action | legal-template.open-in-editor.r.whose-marks-the-word-file-holds | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word only downloads a .doc built in the browser, shown to eve … |
| missing-action:legal-template.open-in-editor.r.accept-or-reject-in-word | missing-action | legal-template.open-in-editor.r.accept-or-reject-in-word | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word only downloads a .doc built in the browser, shown to eve … |

The gap rows were found before the build (they describe the code as it was then). Section 4 says what the code does now.

Seeds given to find_touched.py: n/a: not run; the rows below were read from the action pages by hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word | part-3-templates/legal-template/open-in-editor.md | reads | hidden, refused | t.01, t.02 |
| legal-template.open-in-editor.r.not-for-a-read-only-template | part-3-templates/legal-template/open-in-editor.md | reads | archived or older version | t.03 |
| legal-template.open-in-editor.r.the-fallback-writes-no-activity-line | part-3-templates/legal-template/open-in-editor.md | reads | no Activity on fallback | t.04 |
| legal-template.open-in-editor.r.whose-marks-the-word-file-holds | part-3-templates/legal-template/open-in-editor.md | reads | tracked changes in the file | t.05 |
| legal-template.open-in-editor.r.accept-or-reject-in-word | part-3-templates/legal-template/open-in-editor.md | reads | settled in Word | t.06 |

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
| t.01 | The header shows nothing (not a greyed button) to a person who may not open it in Word mode. | legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word | fe:clavia/templates/page/word/wordLines.ts "if (live) return can('open-in-editor') ? 'open' : null" | yes |
| t.02 | openInWord refuses through allow(); this is the browser check, there is no server. | legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word | fe:clavia/templates/api/word.ts "allow('open-in-editor', t)" | yes |
| t.03 | An Archived template or an older version on show is read only, so open-in-editor is false. | legal-template.open-in-editor.r.not-for-a-read-only-template | fe:clavia/templates/who.ts "export const isReadOnly = (t: Template, viewingOlder = false) => t.status === 'archived'" | yes |
| t.04 | The fallback returns before logActivity, so no "opened in Word" is written. | legal-template.open-in-editor.r.the-fallback-writes-no-activity-line | fe:clavia/templates/api/word.ts "if (settings().templateEditMode === 'word' && !settings().sharePointConnected) {" | yes |
| t.05 | The Word file is drawn from the draft's blocks only; waiting suggestions are not put in it as tracked changes. | legal-template.open-in-editor.r.whose-marks-the-word-file-holds | fe:clavia/templates/api/word.ts "return t.blocks.map((b) => ({ kind: 'h' in b ? 'heading' : 'body', text: drawText(textOf(b), t.fields, t.placeholderStyle) }))" | no |
| t.06 | Nothing reads an accept or a reject done in Word back; FromWord carries paragraphs, tracked changes still waiting and comments only. | legal-template.open-in-editor.r.accept-or-reject-in-word | fe:clavia/templates/page/word/types-word.ts "export interface FromWord {" | no |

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
| d.01 | t.05 | legal-template.open-in-editor.r.whose-marks-the-word-file-holds | the file holds every waiting suggestion as a tracked change under its author | the file holds the draft text only | missing-in-book |
| d.02 | t.06 | legal-template.open-in-editor.r.accept-or-reject-in-word | an accept or reject in Word settles the suggestion in Clavia at once | not built: nothing reads it back | missing-in-book |

## 7. Already true?
Answer: part
- t.01 to t.04 hold in the front end.
- t.05, t.06 are not built: they need a real Word file (owed with the backend).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | How the connector reports an accept or reject done in Word (Word change ids are kept on a suggestion as wordChangeId) | no | t.06 |

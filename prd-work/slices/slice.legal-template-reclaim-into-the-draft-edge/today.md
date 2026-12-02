---
slice: slice.legal-template-reclaim-into-the-draft-edge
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

# Today: Back from Word: names typed in brackets, Word comments, a file that cannot be read

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend yet: there is no SharePoint behind Templates and no automation writes legal_template. `api/word.ts` keeps the library folder, the Word file and the session on the in-memory store, and a simulated Word dialog (`page/word/WordSessionSim.tsx`) stands in for the editor connector and the idle timer.

## 1. The ask
> The edge rows of legal-template.reclaim-into-the-draft (level edge in gaps.json).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word | missing-action | legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word is a one-way download, so nothing ever reads a Word file … |
| missing-action:legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | missing-action | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word is a one-way download, so nothing ever reads a Word file … |

The gap rows were found before the build (they describe the code as it was then). Section 4 says what the code does now.

Seeds given to find_touched.py: n/a: not run; the rows below were read from the action pages by hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word | part-3-templates/legal-template/reclaim-into-the-draft.md | reads | names in brackets | t.01, t.02 |
| legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | part-3-templates/legal-template/reclaim-into-the-draft.md | reads | comments, unreadable file | t.03, t.04, t.05 |
| legal-template-field.r.every-bracket-style-makes-a-field | part-3-templates/legal-template-field/00-about.md | reads | every bracket style | t.01 |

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
| t.01 | A name typed in any bracket style places the field of that name, or makes a new one with an empty example. | legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word | fe:clavia/templates/api/word.ts "f = { key, name, example: '' }" | yes |
| t.02 | Bracketed words a paragraph already had as plain text are not read as names. | legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word | fe:clavia/templates/api/word.ts "if (keep.has(whole)) return whole" | not-in-book |
| t.03 | Each Word comment comes back as a thread tied to its paragraph and words, with its author. | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | fe:clavia/templates/api/word.ts "quote: idAt(c.para) ? { blockId: idAt(c.para)!, text: c.quote ?? '' } : undefined," | yes |
| t.04 | Each Word comment writes "commented" in Activity by its author. | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | fe:clavia/templates/api/word.ts "for (const c of threads) logActivity(id, 'commented', { who: c.authorId, at, threadId: c.id })" | not-in-book |
| t.05 | A file that cannot be read brings nothing in and leaves the session open. | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | fe:clavia/templates/api/word.ts "if (fromWord.unreadable) {" | yes |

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
| d.01 | t.02 | legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word | a name typed in any bracket style is a placeholder | bracketed text that was already in the paragraph as plain words stays plain | missing-in-book |
| d.02 | t.04 | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read | silent on Activity | a Word comment writes "commented" | missing-in-book |

## 7. Already true?
Answer: part
- t.01, t.03, t.05 hold on the in-memory store.
- t.02 and t.04 are choices the book does not make (decisions-review.md).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Does a Word comment write "commented" in Activity, as one added in Clavia does? (`// PM:` in word.ts) | no | t.04 |

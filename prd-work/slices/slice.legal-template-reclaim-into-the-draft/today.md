---
slice: slice.legal-template-reclaim-into-the-draft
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

# Today: Bring a closed Word session's changes into the draft

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend yet: there is no SharePoint behind Templates and no automation writes legal_template. `api/word.ts` keeps the library folder, the Word file and the session on the in-memory store, and a simulated Word dialog (`page/word/WordSessionSim.tsx`) stands in for the editor connector and the idle timer. No idle timer runs: a session closes only when the tester presses Close Word session in the simulated dialog.

## 1. The ask
> Bring a closed Word session's changes into the draft (legal-template.reclaim-into-the-draft).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.reclaim-into-the-draft | missing-action | legal-template.reclaim-into-the-draft | No backend automation writes legal_template (the saved automations only search it), and the Templates screens are a browser-only list from a seed, which the address /templates does not even open today (it is in HIDDEN_THIS_PHASE). Open in Word is a one-way download, so nothing ever reads a Word file … |

The gap rows were found before the build (they describe the code as it was then). Section 4 says what the code does now.

Seeds given to find_touched.py: n/a: not run; the rows below were read from the action pages by hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | part-3-templates/legal-template/reclaim-into-the-draft.md | reads | into the draft, no version | t.01, t.02, t.03 |
| legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions | part-3-templates/legal-template/reclaim-into-the-draft.md | reads | tracked changes as suggestions | t.04, t.05 |
| legal-template.r.every-change-goes-into-the-draft | part-3-templates/legal-template/00-about.md | reads | no version from Word | t.02 |
| legal-template.delete.r.what-a-delete-takes | part-3-templates/legal-template/delete.md | reads | gone template brings nothing back | t.06 |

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
| t.01 | The changed paragraphs replace the draft's blocks. | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | fe:clavia/templates/api/word.ts "x.blocks = structuredClone(blocks)" | yes |
| t.02 | No version is made: the session is stamped closed (openedBy emptied) and lastSynced set; versions are not touched. | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | fe:clavia/templates/api/word.ts "x.editorFile = { ...x.editorFile!, lastSynced: at, ...(closed ? { openedBy: [] } : {}) }" | yes |
| t.03 | Last updated takes the time of the last change in Word. | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | fe:clavia/templates/api/word.ts "store().update(id, { lastUpdated: fromWord.lastChangeAt ?? at })" | yes |
| t.04 | Each change Word tracked comes back as its author's waiting suggestion, not via Clavia. | legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions | fe:clavia/templates/api/word.ts "viaClavia: false," | yes |
| t.05 | Each tracked change writes "change-suggested" in Activity by its author. | legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions | fe:clavia/templates/api/word.ts "for (const s of tracked) logActivity(id, 'change-suggested', { who: s.authorId, at })" | yes |
| t.06 | A deleted template, or one with no Word file, brings nothing back. | legal-template.delete.r.what-a-delete-takes | fe:clavia/templates/api/word.ts "const t = store().templates.find((x) => x.id === id && !x.deleted)" | yes |
| t.07 | A waiting suggestion on words changed in Word stays, marked textChangedSince. | legal-template.reclaim-into-the-draft | fe:clavia/templates/api/word.ts "changedIds.has(x.change.blockId) ? { ...x, textChangedSince: true } : x" | yes |
| t.08 | unproven: no idle timer and no editor connector call reclaimIntoTheDraft; only the simulated dialog does. | legal-template.reclaim-into-the-draft | fe:clavia/templates/page/word/WordSessionSim.tsx "const r = await reclaimIntoTheDraft(t.id, { paras: textToParas(text) }, { keepOpen })" | no |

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
| d.01 | t.08 | legal-template.reclaim-into-the-draft | started by timer.editor-idle and actor.editor-connector | started by a tester in a simulated dialog | missing-in-book |

## 7. Already true?
Answer: part
- t.01 to t.07 hold on the in-memory store.
- t.08: the timer and the connector are owed with the backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The idle length and the connector event that close a session (the book points at Intake's: legal-document.reclaim-as-version.r.a-session-close-makes-no-version) | no | t.08 |

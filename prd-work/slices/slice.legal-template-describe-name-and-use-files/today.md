---
slice: slice.legal-template-describe-name-and-use-files
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-describe
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-describe
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Describe names the template and uses the files attached to it

## 1. The ask
Gap rows from `prd-work/gaps/gaps.json`:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.describe-name-and-use-files | missing-action | legal-template.describe-name-and-use-files | see section 4 |

Seeds given to find_touched.py: legal-template.describe-name-and-use-files. There is no backend yet: `api/chat.ts` is a canned, in-memory stand-in on the zustand store `data/templateStore.ts`. It reads the ask and file names with word lists, not a model, and the real Describe agent and its automation replace it function for function later.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.describe-name-and-use-files.r.the-name-from-the-description | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.01 |
| legal-template.describe-name-and-use-files.r.one-way-nda-names | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.03 |
| legal-template.describe-name-and-use-files.r.only-pdf-doc-docx | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.04 |
| legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.06 |
| legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.05 |
| legal-template.describe-name-and-use-files.r.a-template-file-keeps-its-blanks | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | n/a: no claim of its own |
| legal-template.describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.07 |
| legal-template.describe-name-and-use-files.r.several-files-follow-the-newest | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.08 |
| legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.09 |
| legal-template.describe-name-and-use-files.r.no-signature-check-in-describe | part-3-templates/legal-template/describe-name-and-use-files.md | reads | the slice builds it; the book row stays | t.10 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | the canned Describe flow |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | word readers, question sets, file reader |
| fe:clavia/templates/chat/CreateNewTemplatePage.tsx | n/a | n/a | yes | the Create New Template page and its + menu |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Describe tests named after proofs |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The name drops the asking words, cuts at for/to/about/with/between or punctuation, and falls back to the type name past five words. | legal-template.describe-name-and-use-files.r.the-name-from-the-description | fe:clavia/templates/api/chat.ts "if (!words.length \|\| words.length > 5)" | yes |
| t.02 | A taken name gets a number. | conv.template-drafting.r.a-taken-name-gets-a-number | fe:clavia/templates/api/chat.ts "A free name: "Mutual NDA", then "Mutual NDA (2)"" | yes |
| t.03 | Only we do names it One-way NDA; Only they do, One-way NDA (they disclose). | legal-template.describe-name-and-use-files.r.one-way-nda-names | fe:clavia/templates/api/chat.ts "if (d.direction === 'they') name = 'One-way NDA (they disclose)'" | yes |
| t.04 | A file that is not PDF, DOC or DOCX is refused with the book words, one or several. | legal-template.describe-name-and-use-files.r.only-pdf-doc-docx | fe:clavia/templates/api/chatLibrary.ts "files weren't PDF, DOC or DOCX" | yes |
| t.05 | The + menu offers the Repository and SharePoint only when it is connected; the other sources are not offered. | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection | fe:clavia/templates/chat/CreateNewTemplatePage.tsx "// PM: only the SharePoint connection is known to the app; OneDrive, Google Drive, iManage, Dropbox and Box wait for theirs" | yes |
| t.06 | A file is read from its name only (type, filled or blank, unreadable); the draft wording comes from the type library, not from the file. | legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from | fe:clavia/templates/api/chatLibrary.ts "const base = (file.label ?? file.name).replace(" | no |
| t.07 | A filled or signed file goes through the blanks card before drafting. | legal-template.describe-name-and-use-files.r.a-signed-contract-goes-through-the-blanks-card | fe:clavia/templates/api/chat.ts "if (d.followed?.shape === 'filled' && !d.blanksDone) {" | yes |
| t.08 | Of several files the newest is followed and named in the reply; files of different kinds ask Which file to follow. | legal-template.describe-name-and-use-files.r.several-files-follow-the-newest | fe:clavia/templates/api/chat.ts "These files differ. Which should I follow?" | yes |
| t.09 | An unreadable or locked file is left out and the reply says it could not be read. | legal-template.describe-name-and-use-files.r.an-unreadable-file-goes-on-from-the-words | fe:clavia/templates/api/chat.ts "const readable = files.filter((f) => f.out !== 'unreadable' && f.out !== 'password')" | yes |
| t.10 | The not-signed check runs only in Extract, never in Describe. | legal-template.describe-name-and-use-files.r.no-signature-check-in-describe | fe:clavia/templates/api/chatLibrary.ts "else if (mode === 'extract' && /unsigned\|not signed\|draft\|partly signed/i.test(words)) r.out = 'not-signed'" | yes |

Proof rows of these rules: proof.describe-files-only-send-is-off-then-the-file-is-the-ask (no test yet); proof.describe-a-spreadsheet-and-a-picture-are-refused (no test yet); proof.describe-the-plus-menu-offers-only-connected-sources (no test yet); proof.describe-a-signed-contract-goes-through-the-blanks-card (no test yet); proof.describe-an-unreadable-file-goes-on-from-the-words (no test yet); proof.describe-two-files-of-different-kinds-asks-which-to-follow (test in app); proof.describe-a-consulting-agreement-is-filed-under-other (test in app); proof.describe-a-name-a-published-template-has-gets-a-number (no test yet); proof.describe-two-people-describe-a-mutual-nda-at-once (no test yet); proof.describe-points-the-ask-already-answers-are-not-asked (no test yet); proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda (test in app); proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base (no test yet); proof.describe-a-69-character-name-typed-fast (no test yet); proof.describe-the-ask-box-with-long-file-names-at-two-widths (no test yet); proof.tpl-describe-a-fast-typed-ask-makes-one-draft-the-person-owns-shared-with-no-one (no test yet). `bunx vitest run src/clavia/templates/api/chat.test.ts src/clavia/templates/api/chatGaps.test.ts` was run on 2026-11-30 while writing this slice: 2 files, 46 tests passed.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the run state `Run.d` in api/chat.ts: it holds the basis pick id while the card is open | 0 |
| used-by | grep for the Describe functions in app/src/clavia | 0 |
| history | logActivity / makeDraft in api/chat.ts | 0 |
| timer | grep setTimeout / latency in api/chat.ts: only the canned latency | 0 |
| shared-code | chatLibrary.ts readers are shared with Upload, Extract and Edit with Chat | 0 |
| copy | grep for a second copy of the readers in app/src/clavia | 0 |

### Found
None: the run state is in memory and dies with the chat; nothing stored points at another record here.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.06 | legal-template.describe-name-and-use-files.r.files-are-the-wording-to-start-from | the files are the wording to start from; a template file keeps its wording and blanks | the wording comes from the canned type library (no file is opened) | wrong-fact |

## 7. Already true?
Answer: part
- the front end is built and its claims agree with the book except t.06 (section 6); there is no backend.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | the wording comes from the canned type library (no file is opened) where the book says the files are the wording to start from; a template file keeps its wording and blanks: owed to the backend or agent task (tasks.md) | no | t.06 |

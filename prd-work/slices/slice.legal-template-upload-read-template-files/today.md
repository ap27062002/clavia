---
slice: slice.legal-template-upload-read-template-files
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer-upload (Claude Opus 5.5)
made_at: 2026-11-30T01:20:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-upload
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Upload reads blank, filled-in, signed, scanned and marked-up files

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.upload-read-template-files | missing-action | legal-template.upload-read-template-files | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.upload-read-template-files.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.upload-read-template-files.r.file-blank-template-with-blanks | part-3-templates/legal-template/upload-read-template-files.md | reads | built on templates-fe from this rule | t.01, t.02, t.11 |
| legal-template.upload-read-template-files.r.file-template-with-no-blanks | part-3-templates/legal-template/upload-read-template-files.md | reads | built on templates-fe from this rule | t.03 |
| legal-template.upload-read-template-files.r.file-filled-in-or-signed | part-3-templates/legal-template/upload-read-template-files.md | reads | built on templates-fe from this rule | t.04 |
| legal-template.upload-read-template-files.r.file-pdf | part-3-templates/legal-template/upload-read-template-files.md | reads | built on templates-fe from this rule | t.05, t.06 |
| legal-template.upload-read-template-files.r.file-scan | part-3-templates/legal-template/upload-read-template-files.md | reads | built on templates-fe from this rule | t.07, t.08 |
| legal-template.upload-read-template-files.r.file-with-tracked-changes | part-3-templates/legal-template/upload-read-template-files.md | reads | built on templates-fe from this rule | t.09, t.10 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | readFile: the canned reading of a file from its name |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | buildGroups reply warnings, nextGroupStep blanks intro |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | blank, no-blanks or filled is guessed from the file name (canned) | legal-template.upload-read-template-files.r.file-blank-template-with-blanks | fe:clavia/templates/api/chatLibrary.ts "shape: filled ? 'filled' : /blank|template|\[|\{\{|_{3,}/i.test(words) ? 'blank' : 'no-blanks'" | no |
| t.02 | one blank template: "<Title> is a <type>. N blanks are already marked." | legal-template.upload-read-template-files.r.file-blank-template-with-blanks | fe:clavia/templates/api/chat.ts "blanks are already marked." | yes |
| t.03 | one template with no blanks: "Nothing is marked as a blank yet, and I'd turn M details into fields." | legal-template.upload-read-template-files.r.file-template-with-no-blanks | fe:clavia/templates/api/chat.ts "Nothing is marked as a blank yet, and I'd turn" | yes |
| t.04 | reply warning for a filled-in copy | legal-template.upload-read-template-files.r.file-filled-in-or-signed | fe:clavia/templates/api/chat.ts ": filled in. Its names, dates and amounts are suggested as fields." | yes |
| t.05 | a PDF is known by its extension | legal-template.upload-read-template-files.r.file-pdf | fe:clavia/templates/api/chatLibrary.ts "pdf: /\.pdf$/i.test(file.name)" | yes |
| t.06 | reply warning for a PDF | legal-template.upload-read-template-files.r.file-pdf | fe:clavia/templates/api/chat.ts ": a PDF. Check the formatting came across." | yes |
| t.07 | a scan is guessed from the file name | legal-template.upload-read-template-files.r.file-scan | fe:clavia/templates/api/chatLibrary.ts "scan: /scan/i.test(words)" | no |
| t.08 | reply warning for a scan | legal-template.upload-read-template-files.r.file-scan | fe:clavia/templates/api/chat.ts ": a scan, read with text recognition. Check the wording." | yes |
| t.09 | tracked changes are guessed from the file name | legal-template.upload-read-template-files.r.file-with-tracked-changes | fe:clavia/templates/api/chatLibrary.ts "tracked: /tracked|redline|marked[- ]?up|markup/i.test(words)" | no |
| t.10 | reply warning for tracked changes | legal-template.upload-read-template-files.r.file-with-tracked-changes | fe:clavia/templates/api/chat.ts ": it had tracked changes. I used the text with every change accepted." | yes |
| t.11 | the built wording comes from the made-up library for the contract type, not from the file (no file is really read) | legal-template.upload-read-template-files.r.file-blank-template-with-blanks | fe:clavia/templates/api/chat.ts "const c = compose(g.type, written)" | no |

Unit tests run on 2026-11-30 (`bunx vitest run src/clavia/templates/api/chat.test.ts -t Upload`: 8 passed).
Tests named after this slice's proofs: proof.upload-four-files-builds-and-replies.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for template ids kept inside other stored data in api/chat.ts (Run.made, chatId) | 0 |
| used-by | grep startUploading / takeANewVersionFromAFile callers in app/src | 0 |
| history | logActivity calls in api/chat.ts makeDraft / saveClaviaVersion | 0 |
| timer | grep setTimeout in api/chat.ts | 0 |
| shared-code | readFile, groupItems, buildGroups are shared with Extract | 0 |
| copy | n/a: Upload copies nothing from another template | 0 |

### Found
None: the in-memory api keeps no hidden id links for this slice; the shared Upload/Extract code is named in section 3.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-template.upload-read-template-files.r.file-blank-template-with-blanks | marked blanks in the file become placeholders | the kind of file is guessed from its name; no content is read | wrong-fact |
| d.02 | t.07 | legal-template.upload-read-template-files.r.file-scan | a scan is read with text recognition | no text recognition runs; the warning is said when the name says scan | wrong-fact |
| d.03 | t.09 | legal-template.upload-read-template-files.r.file-with-tracked-changes | every tracked change accepted, Word comments dropped | nothing is accepted; the warning is said when the name says tracked/redline | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10, t.11).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | the kind of file is guessed from its name; no content is read (book: marked blanks in the file become placeholders) | no | t.01 |
| o.03 | no text recognition runs; the warning is said when the name says scan (book: a scan is read with text recognition) | no | t.07 |
| o.04 | nothing is accepted; the warning is said when the name says tracked/redline (book: every tracked change accepted, Word comments dropped) | no | t.09 |

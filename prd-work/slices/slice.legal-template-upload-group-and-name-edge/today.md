---
slice: slice.legal-template-upload-group-and-name-edge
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

# Today: Upload's wording and how-to-go-on cards show the agreed choices (edge rules)

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | missing-action | legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |
| missing-action:legal-template.upload-group-and-name.r.the-wording-question-in-upload | missing-action | legal-template.upload-group-and-name.r.the-wording-question-in-upload | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.upload-group-and-name.r.the-how-to-go-on-card-words, legal-template.upload-group-and-name.r.the-wording-question-in-upload.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.upload-group-and-name.r.the-wording-question-in-upload | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.01, t.02, t.03 |
| legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | nextGroupStep steps 2 and 3, groupQuestionAnswer |
| fe:clavia/templates/chat/QuestionCard.tsx | n/a | n/a | yes | Something else on a non-fixed card |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | the wording question offers What most of them say (Recommended), The newest file, Market standard | legal-template.upload-group-and-name.r.the-wording-question-in-upload | fe:clavia/templates/api/chat.ts "options: [{ label: 'What most of them say', recommended: true }, { label: 'The newest file' }, { label: 'Market standard' }]" | no |
| t.02 | every question that is not fixed shows a Something else box | legal-template.upload-group-and-name.r.the-wording-question-in-upload | fe:clavia/templates/chat/QuestionCard.tsx "placeholder="Something else"" | yes |
| t.03 | a skipped wording question means what most of them say | legal-template.upload-group-and-name.r.the-wording-question-in-upload | fe:clavia/templates/api/chat.ts "g.wording = a ?? (flow === 'upload' ? 'What most of them say'" | no |
| t.04 | the how-to-go-on card words, with N fixed at 3 (canned) | legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | fe:clavia/templates/api/chat.ts "question: `I checked ${what} and found 3 changes to suggest. How should I go on?`" | yes |
| t.05 | the four how-to-go-on options; Apply my suggestions is Recommended | legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | fe:clavia/templates/api/chat.ts "{ label: 'Keep the file as it is, list my suggestions' }" | no |

Unit tests run on 2026-11-30 (`bunx vitest run src/clavia/templates/api/chat.test.ts -t Upload`: 8 passed).
Tests named after this slice's proofs: none named after this slice's proofs.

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
| d.01 | t.01 | legal-template.upload-group-and-name.r.the-wording-question-in-upload | each option shows its wording and basis, as Extract's card does | the options are bare labels; the basis is one canned line in the message above | wrong-fact |
| d.02 | t.03 | legal-template.upload-group-and-name.r.the-wording-question-in-upload | skipped means what most of them say, a tie the newest file | skipped is always what most of them say; a tie is never detected | wrong-fact |
| d.03 | t.05 | legal-template.upload-group-and-name.r.the-how-to-go-on-card-words | Clavia also proposes next steps of its own as more choices | only the four fixed options are offered; N is always 3 | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | the options are bare labels; the basis is one canned line in the message above (book: each option shows its wording and basis, as Extract's card does) | no | t.01 |
| o.03 | skipped is always what most of them say; a tie is never detected (book: skipped means what most of them say, a tie the newest file) | no | t.03 |
| o.04 | only the four fixed options are offered; N is always 3 (book: Clavia also proposes next steps of its own as more choices) | no | t.05 |

---
slice: slice.legal-template-upload-sort-out-other-files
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

# Today: Upload leaves out, joins or keeps apart files that are not a template

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.upload-sort-out-other-files | missing-action | legal-template.upload-sort-out-other-files | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.upload-sort-out-other-files.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.upload-sort-out-other-files.r.file-not-a-contract | part-3-templates/legal-template/upload-sort-out-other-files.md | reads | built on templates-fe from this rule | t.01, t.02, t.07, t.10 |
| legal-template.upload-sort-out-other-files.r.file-password-protected | part-3-templates/legal-template/upload-sort-out-other-files.md | reads | built on templates-fe from this rule | t.03, t.04 |
| legal-template.upload-sort-out-other-files.r.file-cannot-be-opened | part-3-templates/legal-template/upload-sort-out-other-files.md | reads | built on templates-fe from this rule | t.05, t.06 |
| legal-template.upload-sort-out-other-files.r.file-the-same-document-twice | part-3-templates/legal-template/upload-sort-out-other-files.md | reads | built on templates-fe from this rule | t.08 |
| legal-template.upload-sort-out-other-files.r.file-in-another-language | part-3-templates/legal-template/upload-sort-out-other-files.md | reads | built on templates-fe from this rule | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | readFile: left-out reasons from the name |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | LEFT_OUT_WORDS, BRING_BACK, sayLeftOut, groupItems, startUploading |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | a file that is not a contract is guessed from its name and left out | legal-template.upload-sort-out-other-files.r.file-not-a-contract | fe:clavia/templates/api/chatLibrary.ts "else if (/memo|policy|guide|notes|minutes|pricing|deck/i.test(words) && !amendment) r.out = 'not-a-contract'" | yes |
| t.02 | reply words for a file that is not a contract | legal-template.upload-sort-out-other-files.r.file-not-a-contract | fe:clavia/templates/api/chat.ts "was not used: it doesn't read like a contract template." | yes |
| t.03 | a password-protected file is guessed from its name and left out | legal-template.upload-sort-out-other-files.r.file-password-protected | fe:clavia/templates/api/chatLibrary.ts "if (/password|protected|locked|encrypted/i.test(words)) r.out = 'password'" | yes |
| t.04 | reply words for a password-protected file | legal-template.upload-sort-out-other-files.r.file-password-protected | fe:clavia/templates/api/chat.ts "was not used: it is password protected. Remove the password and add it again." | yes |
| t.05 | a file that cannot be opened is guessed from its name and left out | legal-template.upload-sort-out-other-files.r.file-cannot-be-opened | fe:clavia/templates/api/chatLibrary.ts "else if (/corrupt|broken|unreadable|damaged/i.test(words)) r.out = 'unreadable'" | yes |
| t.06 | reply words for a file that cannot be opened | legal-template.upload-sort-out-other-files.r.file-cannot-be-opened | fe:clavia/templates/api/chat.ts "could not be read." | yes |
| t.07 | no way back for not-a-contract, password or unreadable | legal-template.upload-sort-out-other-files.r.file-not-a-contract | fe:clavia/templates/api/chat.ts "const BRING_BACK: Partial<Record<NonNullable<ReadFile['out']>, LeftOutRow['bringBack']>> = { 'not-signed': 'Use it anyway', 'their-paper': 'Use it', amendment: 'Choose contract' }" | yes |
| t.08 | two files with the same cleaned title are one template, with "<B> is the same as <A>" on the grouping card | legal-template.upload-sort-out-other-files.r.file-the-same-document-twice | fe:clavia/templates/api/chat.ts "is the same as ${g.items[0]!.file.name}" | no |
| t.09 | a file in another language makes its own group | legal-template.upload-sort-out-other-files.r.file-in-another-language | fe:clavia/templates/api/chat.ts "g.language === i.language && g.jurisdiction === i.jurisdiction" | yes |
| t.10 | every file left out: nothing is made | legal-template.upload-sort-out-other-files.r.file-not-a-contract | fe:clavia/templates/api/chat.ts "'None of the files could be used:'" | yes |

Unit tests run on 2026-11-30 (`bunx vitest run src/clavia/templates/api/chat.test.ts -t Upload`: 8 passed).
Tests named after this slice's proofs: proof.upload-files-that-cannot-be-used-make-nothing, proof.upload-four-files-opens-a-chat-and-reads.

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
| d.01 | t.08 | legal-template.upload-sort-out-other-files.r.file-the-same-document-twice | two files holding the same document under different names make one template | only files whose cleaned names match are joined; the content is never compared | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | only files whose cleaned names match are joined; the content is never compared (book: two files holding the same document under different names make one template) | no | t.08 |

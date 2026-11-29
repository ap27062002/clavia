---
slice: slice.legal-template-upload-group-and-name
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

# Today: Upload groups files, names each template and follows the context note

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.upload-group-and-name | missing-action | legal-template.upload-group-and-name | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.upload-group-and-name.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.01 |
| legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.02, t.03 |
| legal-template.upload-group-and-name.r.how-upload-names-a-template | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.04, t.05 |
| legal-template.upload-group-and-name.r.the-order-after-build-these | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.06 |
| legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.07 |
| legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did | part-3-templates/legal-template/upload-group-and-name.md | reads | built on templates-fe from this rule | t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | groupItems, groupingCard, nextGroupStep, groupQuestionAnswer, buildGroups (note lines) |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | readFile title cleaning |
| fe:clavia/templates/chat/GroupingCard.tsx | n/a | n/a | yes | the grouping card |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Upload groups files only when they also have the same cleaned title; Extract groups by type, language and jurisdiction | legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups | fe:clavia/templates/api/chat.ts "(flow === 'extract' || g.items[0]!.title.toLowerCase() === i.title.toLowerCase())" | no |
| t.02 | a note needs research when its words match this list | legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on | fe:clavia/templates/api/chat.ts "const NEEDS_RESEARCH = /\b(make sure|check|comply|compliant|meets?|gdpr|up to date|current law)\b/i" | yes |
| t.03 | the how-to-go-on card words, with N fixed at 3 (canned) | legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on | fe:clavia/templates/api/chat.ts "question: `I checked ${what} and found 3 changes to suggest. How should I go on?`" | yes |
| t.04 | the name drops "our paper", "standard terms", "template", "final" and what follows | legal-template.upload-group-and-name.r.how-upload-names-a-template | fe:clavia/templates/api/chatLibrary.ts ".replace(/\s*[–-]\s*(our paper|standard terms|template|final|signed|executed)\b.*$/i, '')" | yes |
| t.05 | a name a Published template has gets a number | legal-template.upload-group-and-name.r.how-upload-names-a-template | fe:clavia/templates/api/chat.ts "for (let k = 2; !nameIsFree(next); k++) next = `${name} (${k})`" | yes |
| t.06 | per template: new-or-version, then wording, then how-to-go-on, then one blanks card with a group per template | legal-template.upload-group-and-name.r.the-order-after-build-these | fe:clavia/templates/api/chat.ts "// 4. the blanks card, one group per template (upload-group-and-name.r.the-order-after-build-these)" | yes |
| t.07 | "Keep governing law as a field" ticks governing law; no other note is acted on | legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be | fe:clavia/templates/api/chat.ts "if (/governing law as a field/i.test(r.note)) for (const x of rows) if (x.key === 'governing_law') x.ticked = true" | no |
| t.08 | the reply says what the note did, or that it could not apply it | legal-template.upload-group-and-name.r.the-reply-says-what-the-note-did | fe:clavia/templates/api/chat.ts "I couldn't apply "${r.note}" to the wording; I kept the files as they are." | yes |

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
| d.01 | t.01 | legal-template.upload-group-and-name.r.files-are-grouped-as-extract-groups | files of the same contract type, language, jurisdiction and side are offered as one template | Upload also needs the same cleaned title, and side is not read at all, so two differently named MSAs are two templates | wrong-fact |
| d.02 | t.07 | legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be | "Name them for EMEA" changes the names; "These are our supplier templates" sets the side | only "Keep governing law as a field" is acted on; the others fall to "I couldn't apply" | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | Upload also needs the same cleaned title, and side is not read at all, so two differently named MSAs are two templates (book: files of the same contract type, language, jurisdiction and side are offered as one template) | no | t.01 |
| o.03 | only "Keep governing law as a field" is acted on; the others fall to "I couldn't apply" (book: "Name them for EMEA" changes the names; "These are our supplier templates" sets the side) | no | t.07 |

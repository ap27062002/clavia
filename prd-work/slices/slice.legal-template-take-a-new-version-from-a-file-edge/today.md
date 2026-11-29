---
slice: slice.legal-template-take-a-new-version-from-a-file-edge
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

# Today: A new version from a file asks before it replaces changes not yet live (edge rules)

## 1. The ask
Gap rows from prd-work/gaps/gaps.json for this slice:

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes | missing-action | legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |
| missing-action:legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | missing-action | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |
| missing-action:legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | missing-action | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | no backend automation writes legal_template; the front end is built on templates-fe with an in-memory api |

Seeds: legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes, legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved, legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word.

What has no backend yet: everything this slice writes. `app/src/clavia/templates/api/chat.ts` is an in-memory
stand-in on the zustand store `data/templateStore.ts` (OWNERS.md: "There is no backend."). No automation writes
legal_template, no real file is opened, and the run's state is lost on a reload.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.01, t.02 |
| legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.03, t.04 |
| legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | part-3-templates/legal-template/take-a-new-version-from-a-file.md | reads | built on templates-fe from this rule | t.05, t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | groupQuestionAnswer (unpublished, gone), stopOrNew, takeVersionInto, takeANewVersionFromAFile |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | unpublished changes in the kept draft: asked first, naming who made them | legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes | fe:clavia/templates/api/chat.ts "if (hasUnpublishedChanges(kept)) {" | yes |
| t.02 | No keeps the changes and asks Make a new template · Stop here | legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes | fe:clavia/templates/api/chat.ts "return stopOrNew(r, g, 'I put nothing into the draft; the unpublished changes stay.')" | yes |
| t.03 | archived or deleted at the Existing answer: "<name> is no longer available." and asked again | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | fe:clavia/templates/api/chat.ts "if (!kept || kept.deleted || kept.status === 'archived') return stopOrNew(r, g, `${kept?.name ?? g.name} is no longer available.`)" | yes |
| t.04 | at the save, only a deleted template is refused (need); an archived one is not checked again | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | fe:clavia/templates/api/chat.ts "need(keptId)" | no |
| t.05 | Word mode does not stop the new version | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | fe:clavia/templates/api/chat.ts "// the right was checked on the card (mayChangeRole); Word mode does not stop it (take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word)" | yes |
| t.06 | the direct api reply says it is synced into the open Word file; the Word session is in-memory | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | fe:clavia/templates/api/chat.ts "` It is synced into the Word file ${nameList(t.editorFile.openedBy.map((u) => personName(store(), u)))} has open.`" | no |

Unit tests run on 2026-11-30 (`bunx vitest run src/clavia/templates/api/chat.test.ts -t Upload`: 8 passed).
Tests named after this slice's proofs: proof.upload-over-unpublished-changes-yes-replaces-them, proof.upload-over-unpublished-changes-no-keeps-them.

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
| d.01 | t.04 | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved | archived or deleted any time between the Existing answer and the save: "<name> is no longer available", asked again | checked at the Existing answer only; at the save need() refuses a deleted template with "This template was deleted." and lets an archived one take the version | wrong-fact |
| d.02 | t.06 | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | synced into the open Word file, keeping the Word user's words in a paragraph they are changing | the whole draft is replaced and the reply says it is synced; there is no real Word session and no paragraph is kept | wrong-fact |

## 7. Already true?
Answer: part
- The screens, cards and words are built on templates-fe against the in-memory api (t.01, t.02, t.03, t.04, t.05, t.06).
- Nothing is stored by a backend, and the rows in section 6 differ from the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The backend automation that replaces the in-memory api for this slice is not built. | yes (stored data shape) | t.01, t.02, t.03 |
| o.02 | checked at the Existing answer only; at the save need() refuses a deleted template with "This template was deleted." and lets an archived one take the version (book: archived or deleted any time between the Existing answer and the save: "<name> is no longer available", asked again) | no | t.04 |
| o.03 | the whole draft is replaced and the reply says it is synced; there is no real Word session and no paragraph is kept (book: synced into the open Word file, keeping the Word user's words in a paragraph they are changing) | no | t.06 |
